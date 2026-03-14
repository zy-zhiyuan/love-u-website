# 💕 爱的解锁之旅

一个为老婆打造的创意趣味网站，通过每日互动任务表达爱意。

![Love Website](https://img.shields.io/badge/Love-Website-ff6b9d)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ 功能特色

### 🎯 每日任务系统
- **每日情话** - 根据时间段智能推荐早安/晚安/日常情话
- **爱情问答** - 关于你们的趣味问答，答对有奖励
- **甜蜜任务** - 实际互动任务（拥抱、发消息等）

### 💝 爱心值系统
- 完成任务获得爱心值
- 连续访问累积天数
- 解锁更多内容

### 🏆 成就系统
- 10+ 个成就等你解锁
- 连续访问、答题高手、任务达人等
- 每个成就都有独特图标

### 💌 情话库
- 8 大分类：早安、晚安、日常、想念、赞美、承诺、幽默、文艺
- 80+ 条精选情话
- 支持一键复制分享

## 🚀 快速开始

### 方式一：直接访问
网站已部署在 Vercel，直接访问即可：
```
https://love-u-website.vercel.app
```

### 方式二：本地运行
```bash
# 克隆仓库
git clone https://github.com/zy-zhiyuan/love-u-website.git

# 进入目录
cd love-u-website

# 用浏览器打开
open index.html
```

## 📁 项目结构

```
love-u-website/
├── index.html          # 主页面
├── vercel.json         # Vercel 配置
├── css/
│   ├── style.css       # 主样式
│   └── animations.css  # 动画样式
├── js/
│   ├── main.js         # 主逻辑
│   ├── quotes.js       # 情话数据
│   ├── games.js        # 游戏数据
│   └── animations.js   # 动画效果
└── README.md
```

## 🎨 技术栈

- **前端**: 纯 HTML5 + CSS3 + JavaScript
- **样式**: CSS 变量、Flexbox、Grid
- **动画**: CSS 动画 + JavaScript
- **存储**: LocalStorage
- **部署**: GitHub + Vercel

## 📝 自定义内容

### 添加新的情话
编辑 `js/quotes.js`，在对应分类数组中添加：

```javascript
morning: [
    "早安，我的太阳。",
    "醒来第一件事就是想你。",
    // 在这里添加新的
    "你的自定义早安情话"
]
```

### 添加新的问题
编辑 `js/games.js`，在 `quizQuestions` 数组中添加：

```javascript
{
    question: "你的问题？",
    options: ["选项1", "选项2", "选项3", "选项4"],
    correct: 0,  // 正确答案的索引
    reward: "答对了的奖励文案"
}
```

### 添加新的任务
编辑 `js/games.js`，在 `sweetMissions` 数组中添加：

```javascript
{
    text: "任务描述",
    duration: 5,  // 倒计时分钟数，0表示无倒计时
    reward: "完成奖励文案"
}
```

## 🌟 后续计划

- [ ] 背景音乐支持
- [ ] 照片上传功能
- [ ] "写给未来的信"功能
- [ ] 云端数据同步
- [ ] PWA 离线支持

## 💖 特别说明

这个网站是专门为我的老婆打造的日常小惊喜。每一天的访问、每一个完成的任务，都是爱的表达。

**数据存储在浏览器本地**，更换设备或清除浏览器数据会丢失进度。建议定期截图保存美好时刻！

## 📄 License

MIT License - 你可以自由使用和修改，但请保留原始作者信息。

---

Made with ❤️ for You
