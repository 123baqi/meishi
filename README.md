# CSGO 战术共创平台（Vue3 项目雏形）

## 一、技术栈
- 前端框架：Vue 3（`<script setup>` 组合式 API）
- 路由：Vue Router 4（Hash 模式）
- 状态管理：Pinia
- 构建工具：Vite 5
- 样式：原生 CSS + 全局样式重置

## 二、目录结构
```
chapter08-csgo/
├─ public/                  # 静态资源（图片、视频、地图）
│  └─ assets/
│     ├─ map/               # 地图截图
│     ├─ weapon/             # 武器图片
│     └─ video/             # 道具教学视频
├─ src/
│  ├─ api/                  # 后续存放接口请求（OPC智能体/后端接口）
│  ├─ assets/
│  │  └─ css/global.scss    # 全局样式
│  ├─ components/           # 公共复用组件
│  │  ├─ GameCard.vue       # 通用卡片
│  │  ├─ TabSwitch.vue      # 标签切换
│  │  ├─ VideoPlayer.vue    # 视频播放器（带封面，解决切换不刷新）
│  │  └─ AiChatBox.vue      # AI对话面板
│  ├─ views/                # 路由页面
│  │  ├─ Home.vue           # 首页：功能入口 + 地图推荐
│  │  ├─ MapTactics.vue     # 地图战术：点位/道具视频 Tab 切换
│  │  ├─ WeaponLib.vue      # 武器库：分类筛选 + 武器列表
│  │  ├─ AiReview.vue       # AI复盘：数据概览 + 优化建议
│  │  └─ About.vue          # 作品介绍：简介/创新点/技术栈
│  ├─ router/index.js       # 路由配置
│  ├─ store/useGameStore.js # Pinia 全局状态
│  ├─ App.vue               # 根组件：顶部导航 + 路由出口
│  └─ main.js               # 入口文件
├─ index.html
├─ package.json
└─ vite.config.js
```

## 三、本地启动步骤
1. 确保本地已安装 Node.js 18+
2. 进入项目目录：
```bash
cd chapter08-csgo
```
3. 安装依赖（二选一）：
```bash
# npm
npm install

# 或 yarn
yarn
```
4. 启动开发服务：
```bash
# npm
npm run dev

# 或 yarn
yarn dev
```
5. 浏览器打开终端提示的地址（默认 `http://localhost:5173`）

## 四、后续可扩展功能
1. 接入真实 OPC 智能体接口，替换 AiChatBox 内的模拟回复
2. 在 `public/assets` 放入真实地图截图、武器图片、教学视频
3. 新增对局Demo上传解析、战绩图表可视化（可引入 ECharts）
4. 补充用户登录、收藏战术、评论交流模块
5. 响应式适配手机端，补充移动端 Tab 导航

## 五、对应比赛评分项覆盖
- **美观度**：深色电竞黑橙配色，卡片化布局，统一间距与圆角风格
- **创新性**：AI 结合游戏教学场景，战术生成 + 复盘分析双模块
- **可用性**：导航清晰，Tab 切换、筛选、对话交互流程完整
- **落地性**：面向 CSGO 玩家教学场景，功能定位明确，可直接迭代为真实工具
