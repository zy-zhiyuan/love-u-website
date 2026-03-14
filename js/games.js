// ========================================
// 游戏和问答数据
// ========================================

// 爱情问答题库
const quizQuestions = [
    {
        question: "我们第一次约会是在哪里？",
        options: ["电影院", "咖啡厅", "公园", "餐厅"],
        correct: 1,
        reward: "答对了！那是我们故事开始的地方。"
    },
    {
        question: "她最喜欢的颜色是？",
        options: ["粉色", "蓝色", "紫色", "白色"],
        correct: 0,
        reward: "没错！就像她一样温柔可爱。"
    },
    {
        question: "她最爱吃的水果是？",
        options: ["苹果", "草莓", "葡萄", "芒果"],
        correct: 1,
        reward: "草莓！甜甜的，就像她一样。"
    },
    {
        question: "她生气的时候最喜欢做什么？",
        options: ["购物", "吃甜食", "听音乐", "睡觉"],
        correct: 1,
        reward: "吃甜食能让心情变好哦～"
    },
    {
        question: "她最害怕的东西是？",
        options: ["蜘蛛", "黑暗", " heights", "鬼"],
        correct: 0,
        reward: "没错！这时候你要保护她哦。"
    },
    {
        question: "她最喜欢的季节是？",
        options: ["春天", "夏天", "秋天", "冬天"],
        correct: 0,
        reward: "春天，万物复苏，充满希望。"
    },
    {
        question: "她最喜欢的电影类型是？",
        options: ["爱情片", "喜剧片", "悬疑片", "动画片"],
        correct: 1,
        reward: "喜剧片，她喜欢开心的笑。"
    },
    {
        question: "她最想去旅行的国家是？",
        options: ["日本", "法国", "意大利", "新西兰"],
        correct: 0,
        reward: "日本！一起计划一次浪漫之旅吧。"
    },
    {
        question: "她最喜欢的花是？",
        options: ["玫瑰", "百合", "向日葵", "樱花"],
        correct: 3,
        reward: "樱花！美丽而短暂，值得珍惜。"
    },
    {
        question: "她最擅长的才艺是？",
        options: ["唱歌", "跳舞", "画画", "烹饪"],
        correct: 3,
        reward: "她的厨艺让你每天都幸福满满！"
    }
];

// 甜蜜任务库
const sweetMissions = [
    {
        text: "现在去给她一个拥抱，告诉她你有多爱她。",
        duration: 0,
        reward: "拥抱是最好的语言！"
    },
    {
        text: "给她发一条语音消息，说一句'我爱你'。",
        duration: 0,
        reward: "你的声音是她最喜欢的音乐。"
    },
    {
        text: "为她倒一杯温水，提醒她多喝水。",
        duration: 0,
        reward: "关心她的健康，就是最深的爱。"
    },
    {
        text: "给她按摩肩膀5分钟，帮她放松一下。",
        duration: 5,
        reward: "你的按摩技术越来越好了！"
    },
    {
        text: "陪她一起看一集她喜欢的电视剧。",
        duration: 45,
        reward: "陪伴是最长情的告白。"
    },
    {
        text: "为她准备一份小零食，给她一个惊喜。",
        duration: 0,
        reward: "美食和爱，都不能辜负。"
    },
    {
        text: "给她写一张小纸条，写上你的心里话。",
        duration: 0,
        reward: "手写的温度，永远最动人。"
    },
    {
        text: "陪她散步15分钟，聊聊今天的趣事。",
        duration: 15,
        reward: "散步是最浪漫的约会方式。"
    },
    {
        text: "为她唱一首歌，哪怕你五音不全。",
        duration: 3,
        reward: "走调的歌声，走心的爱意。"
    },
    {
        text: "给她拍一张美美的照片，告诉她她有多美。",
        duration: 0,
        reward: "你眼中的她，永远是最美的。"
    }
];

// 成就系统
const achievements = [
    {
        id: "first_visit",
        name: "初次相遇",
        description: "第一次访问网站",
        icon: "🌟",
        condition: (stats) => stats.visitDays >= 1
    },
    {
        id: "week_warrior",
        name: "一周之约",
        description: "连续访问7天",
        icon: "📅",
        condition: (stats) => stats.visitDays >= 7
    },
    {
        id: "month_master",
        name: "月度达人",
        description: "连续访问30天",
        icon: "🏆",
        condition: (stats) => stats.visitDays >= 30
    },
    {
        id: "quote_collector",
        name: "情话收藏家",
        description: "解锁10条情话",
        icon: "💌",
        condition: (stats) => stats.unlockedQuotes >= 10
    },
    {
        id: "quiz_master",
        name: "答题高手",
        description: "答对5道问题",
        icon: "🎯",
        condition: (stats) => stats.correctAnswers >= 5
    },
    {
        id: "mission_accomplished",
        name: "任务达人",
        description: "完成3个甜蜜任务",
        icon: "✨",
        condition: (stats) => stats.completedMissions >= 3
    },
    {
        id: "love_points_50",
        name: "爱心满满",
        description: "获得50点爱心值",
        icon: "💝",
        condition: (stats) => stats.lovePoints >= 50
    },
    {
        id: "love_points_100",
        name: "爱意爆棚",
        description: "获得100点爱心值",
        icon: "💖",
        condition: (stats) => stats.lovePoints >= 100
    },
    {
        id: "early_bird",
        name: "早起鸟儿",
        description: "在早上8点前访问",
        icon: "🐦",
        condition: (stats) => {
            const hour = new Date().getHours();
            return hour < 8;
        }
    },
    {
        id: "night_owl",
        name: "夜猫子",
        description: "在晚上11点后访问",
        icon: "🦉",
        condition: (stats) => {
            const hour = new Date().getHours();
            return hour >= 23;
        }
    }
];

// 获取随机问题
function getRandomQuestion() {
    return quizQuestions[Math.floor(Math.random() * quizQuestions.length)];
}

// 获取随机任务
function getRandomMission() {
    return sweetMissions[Math.floor(Math.random() * sweetMissions.length)];
}

// 检查成就
function checkAchievements(stats) {
    const unlocked = [];
    const alreadyUnlocked = stats.achievements || [];
    
    achievements.forEach(achievement => {
        if (!alreadyUnlocked.includes(achievement.id) && achievement.condition(stats)) {
            unlocked.push(achievement);
        }
    });
    
    return unlocked;
}

// 获取所有成就
function getAllAchievements() {
    return achievements;
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        quizQuestions,
        sweetMissions,
        achievements,
        getRandomQuestion,
        getRandomMission,
        checkAchievements,
        getAllAchievements
    };
}
