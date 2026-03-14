// ========================================
// 情话数据库
// ========================================

const loveQuotes = {
    // 早安系列
    morning: [
        "早安，我的太阳。今天也要元气满满哦！",
        "醒来第一件事就是想你，早安呀～",
        "今天的阳光因为你而更加灿烂，早安！",
        "早安，愿你今天比昨天更快乐一点点。",
        "新的一天开始了，有你在的每一天都是美好的。",
        "早安，记得吃早餐哦，不然我会心疼的。",
        "醒来觉得甚是爱你，早安。",
        "早安，今天也要好好照顾自己。",
        "每一个清晨，都是想你的开始。",
        "早安，我的世界里因为你而精彩。"
    ],
    
    // 晚安系列
    night: [
        "晚安，愿你有个好梦，梦里有我。",
        "今天的最后一句情话：我爱你，晚安。",
        "晚安，明天见，我的最爱。",
        "愿你睡个好觉，醒来又是美好的一天。晚安。",
        "晚安，记得盖好被子，别着凉了。",
        "睡前想你一遍，梦里见你一面。晚安。",
        "晚安，我的星星，愿你闪闪发光。",
        "今天的疲惫都交给我，你只管安心入睡。晚安。",
        "晚安，愿你梦里有甜甜的糖果和满满的爱。",
        "最后一个念头是你，最后一个祝福给你。晚安。"
    ],
    
    // 日常系列
    daily: [
        "今天也想见到你，哪怕只是远远的一眼。",
        "你在的时候，连空气都是甜的。",
        "想你的第N天，依然心动。",
        "你是我平淡生活里的惊喜。",
        "有你在，平凡的日子也变得不平凡。",
        "今天也要记得多喝水，照顾好自己。",
        "你笑起来的样子，是我见过最美的风景。",
        "想和你一起虚度时光，比如低头看鱼。",
        "你是我最想留住的幸运。",
        "今天也要开心哦，因为你开心我就开心。"
    ],
    
    // 想念系列
    miss: [
        "突然很想你，你现在在做什么呢？",
        "距离再远，也挡不住我想你的心。",
        "想你的心情，就像春天的野草，疯长。",
        "你现在在哪里？我的心已经飞到你身边了。",
        "想念是一种会呼吸的痛，但我愿意痛着。",
        "想你的每一秒，都是甜蜜的煎熬。",
        "如果思念有声音，你一定震耳欲聋。",
        "想你的时候，风都是温柔的。",
        "不管多远，我的心永远和你在一起。",
        "想你的感觉，就像喝了一杯温热的蜂蜜水。"
    ],
    
    // 赞美系列
    praise: [
        "你今天真好看，我是说，你每天都很好看。",
        "你的存在，就是这个世界给我的最好礼物。",
        "你笑起来的时候，整个世界都亮了。",
        "你是我见过最温柔的人。",
        "你的善良，是这个世界上最珍贵的宝藏。",
        "你的眼睛里有星辰大海，而我沉溺其中。",
        "你的声音，是我听过最动听的旋律。",
        "你认真做事的样子，真的很迷人。",
        "你的每一个小习惯，我都觉得可爱。",
        "你是独一无二的存在，无可替代。"
    ],
    
    // 承诺系列
    promise: [
        "我会一直在你身边，无论风雨。",
        "未来的路，我们一起走。",
        "我想和你一起慢慢变老。",
        "无论发生什么，我都不会放开你的手。",
        "你是我这辈子最想珍惜的人。",
        "我想给你最好的，因为你值得。",
        "有你的未来，才是我想要的未来。",
        "我会努力成为更好的人，为了我们。",
        "这辈子，下辈子，都要和你在一起。",
        "我的爱不是一时兴起，而是奉陪到底。"
    ],
    
    // 幽默系列
    funny: [
        "你知道我的缺点是什么吗？是缺点你。",
        "最近有点忙，忙着喜欢你。",
        "我觉得你接近我就是害我，害我这么喜欢你。",
        "你今天怪怪的...怪好看的。",
        "我怀疑你的本质是一本书，不然为什么让我越看越想睡。",
        "你是不是近视？不然怎么看不出我喜欢你。",
        "我觉得地球好危险，还好我遇到了你这个火星人。",
        "你知道你和星星的区别吗？星星在天上，你在我心里。",
        "我觉得你长得像我妈的儿媳妇/女婿。",
        "我掐指一算，你命里缺我。"
    ],
    
    // 文艺系列
    literary: [
        "春水初生，春林初盛，春风十里，不如你。",
        "世间万物皆苦，你明目张胆的偏爱就是救赎。",
        "我行过许多地方的桥，看过许多次数的云，喝过许多种类的酒，却只爱过一个正当最好年龄的人。",
        "醒来觉得甚是爱你。",
        "你是年少的欢喜，倒过来念也是。",
        "愿有岁月可回首，且以深情共白头。",
        "既见君子，云胡不喜。",
        "山有木兮木有枝，心悦君兮君不知。",
        "玲珑骰子安红豆，入骨相思知不知。",
        "愿我如星君如月，夜夜流光相皎洁。"
    ]
};

// 获取随机情话
function getRandomQuote(category = null) {
    if (category && loveQuotes[category]) {
        const quotes = loveQuotes[category];
        return quotes[Math.floor(Math.random() * quotes.length)];
    }
    
    // 随机选择一个分类
    const categories = Object.keys(loveQuotes);
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const quotes = loveQuotes[randomCategory];
    return quotes[Math.floor(Math.random() * quotes.length)];
}

// 获取多个不重复的情话
function getUniqueQuotes(count, category = null) {
    const quotes = category ? loveQuotes[category] : Object.values(loveQuotes).flat();
    const shuffled = [...quotes].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(count, shuffled.length));
}

// 根据时间获取合适的情话
function getQuoteByTime() {
    const hour = new Date().getHours();
    
    if (hour >= 5 && hour < 12) {
        return getRandomQuote('morning');
    } else if (hour >= 12 && hour < 18) {
        return getRandomQuote('daily');
    } else if (hour >= 18 && hour < 22) {
        return getRandomQuote('miss');
    } else {
        return getRandomQuote('night');
    }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { loveQuotes, getRandomQuote, getUniqueQuotes, getQuoteByTime };
}
