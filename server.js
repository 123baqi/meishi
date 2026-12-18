const express = require('express')
const cors = require('cors')
const jwt = require('jsonwebtoken')
const app = express()

app.use(cors())
app.use(express.json())

const SECRET_KEY = "food-project-secret-2026"

// 演示用户
const userList = [
  { id: 1, username: "user", password: "123456", role: "user" },
  { id: 2, username: "admin", password: "admin123", role: "admin" }
]

// 登录接口
app.post("/api/login", (req, res) => {
  const { username, password } = req.body
  const user = userList.find(u => u.username === username && u.password === password)
  if (!user) {
    return res.json({ code: 400, msg: "账号或密码错误" })
  }
  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    SECRET_KEY,
    { expiresIn: "2h" }
  )
  return res.json({ code: 200, msg: "登录成功", token, role: user.role })
})

// 模拟流式聊天接口，不需要调用任何大模型
app.post("/api/stream", async (req, res) => {
  const { message } = req.body
  if (!message) {
    return res.status(400).send("缺少消息内容")
  }

  res.setHeader("Content‑Type", "text/plain; charset=utf‑8")
  res.setHeader("Cache‑Control", "no‑cache")
  res.setHeader("Connection", "keep‑alive")

  // 模拟AI回答文本
  const mockAnswer = `🍳收到你的提问：${message}
这里是模拟美食助手返回结果：
1. 食材准备：食材A 200g，食材B少许
2. 步骤：大火翻炒3分钟，小火焖8分钟
3. 小贴士：出锅前加盐调味。`

  // 逐字模拟流式输出
  for (const char of mockAnswer) {
    res.write(char)
    await new Promise(r => setTimeout(r,30))
  }
  res.end()
})

const PORT = 3000
app.listen(PORT, () => {
  console.log(`✅模拟后端服务运行在 http://localhost:${PORT}`)
})
