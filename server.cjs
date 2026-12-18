
/**
 * server.cjs —— 生产版后端（同时托管前端 dist + AI 接口）
 *
 * 相比原来的 server.js 改了五处：
 *   1. 改为 .cjs 扩展名，CommonJS 与 package.json 的 "type":"module" 共存，不再报 require is not defined
 *   2. 密钥与模型 ID 从环境变量读，不再写死在代码里
 *   3. 增加 express.static 托管 dist + history 路由回退，一个域名同时跑前端和后端
 *   4. 上游返回非 200 时把状态码和错误正文带出来，不再一律回「服务异常」
 *   5. SSE 解析改为按缓冲区分行，修复跨 chunk 被截断导致的静默失败
 *
 * 启动：
 *   本地     node server.cjs                    （先确保 yarn build 出 dist）
 *   生产     PORT 由平台注入，无需手填
 *
 * 必需环境变量：
 *   ARK_API_KEY   火山方舟 API Key（必填）
 *   ARK_MODEL_ID  推理接入点 ID 或模型 ID（默认 doubao-1-5-lite-32k-char）
 */
 
const path = require('path')
const express = require('express')
const cors = require('cors')
 
const app = express()
app.use(cors())
app.use(express.json({ limit: '1mb' }))
 
/* ================= 配置 ================= */
const API_KEY = process.env.ARK_API_KEY || ''
const MODEL_ID = process.env.ARK_MODEL_ID || 'doubao-1-5-lite-32k-char'
const ARK_URL =
  process.env.ARK_URL || 'https://ark.cn-beijing.volces.com/api/v3/chat/completions'
 
/* ================= 健康检查 ================= */
// 部署后先打开 https://你的域名/api/health，能返回 JSON 就说明后端活着
app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    hasKey: Boolean(API_KEY),
    keyPreview: API_KEY ? `${API_KEY.slice(0, 4)}***` : '(未配置)',
    model: MODEL_ID,
    node: process.version,
    time: new Date().toISOString()
  })
})
 
/* ================= AI 流式接口 ================= */
app.post('/api/stream', async (req, res) => {
  const { message } = req.body || {}
 
  if (!API_KEY) {
    res.status(500).type('text/plain; charset=utf-8')
    return res.send('[配置缺失] 服务端没有拿到 ARK_API_KEY，请在部署平台的环境变量里配置后重启服务。')
  }
  if (!message || !String(message).trim()) {
    res.status(400).type('text/plain; charset=utf-8')
    return res.send('[请求无效] message 不能为空。')
  }
 
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.setHeader('Cache-Control', 'no-cache, no-transform')
  res.setHeader('X-Accel-Buffering', 'no') // 关掉 nginx 缓冲，保证流式输出
 
  try {
    const resp = await fetch(ARK_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: MODEL_ID,
        stream: true,
        messages: [
          {
            role: 'system',
            content:
              '你是智能美食助手，专门回答菜谱、食材搭配、宴席菜单、菜品做法。回答通俗易懂，控制在 300 字以内。'
          },
          { role: 'user', content: String(message) }
        ]
      })
    })
 
    // 上游报错时要能看到真实原因，不能吞掉
    if (!resp.ok) {
      const errText = await resp.text()
      throw new Error(`上游 ${resp.status} ${resp.statusText}｜${errText.slice(0, 300)}`)
    }
    if (!resp.body) throw new Error('上游没有返回可读流')
 
    const reader = resp.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''
 
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
 
      // 累积到缓冲区再按行切，避免一行被 chunk 截断导致 JSON.parse 失败
      buffer += decoder.decode(value, { stream: true })
      const parts = buffer.split('\n')
      buffer = parts.pop() || ''
 
      for (const raw of parts) {
        const line = raw.trim()
        if (!line.startsWith('data:')) continue
        const payload = line.slice(5).trim()
        if (!payload || payload === '[DONE]') continue
        try {
          const json = JSON.parse(payload)
          const text = json.choices?.[0]?.delta?.content || ''
          if (text) res.write(text)
        } catch {
          /* 单行解析失败不中断整个流 */
        }
      }
    }
 
    res.end()
  } catch (err) {
    console.error('[AI 请求失败]', err)
    if (!res.headersSent) res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    if (!res.writableEnded) {
      res.write(`[服务异常] ${err.message}`)
      res.end()
    }
  }
})
 
/* ================= 托管前端 ================= */
const distDir = path.join(__dirname, 'dist')
 
// redirect: false 是必须的：dist/food/ 是图片目录，与前端路由 /food 同名。
// 默认配置下 express.static 会把 /food 301 重定向到 /food/，导致页面路由多跳一次。
app.use(express.static(distDir, { redirect: false }))
 
// history 模式路由回退：非 /api 的请求一律交给前端路由处理
app.use((req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: `接口不存在: ${req.method} ${req.path}` })
  }
  // 用 root 选项而不是拼绝对路径，避免不同平台下的路径解析差异
  res.sendFile('index.html', { root: distDir }, (err) => {
    if (err) {
      console.error('[静态兜底失败]', err.message, 'distDir =', distDir)
      res.status(500).type('text/plain; charset=utf-8').send(
        `dist/index.html 读取失败：${err.message}\n` +
          `查找目录：${distDir}\n` +
          '请先在项目根目录执行 yarn build 生成 dist。'
      )
    }
  })
})
 
/* ================= 启动 ================= */
const port = process.env.PORT || 3000
app.listen(port, () => {
  console.log(`服务运行在 http://localhost:${port}`)
  console.log(`密钥状态：${API_KEY ? '已配置' : '未配置（AI 接口会返回配置缺失提示）'}`)
  console.log(`模型：${MODEL_ID}`)
})