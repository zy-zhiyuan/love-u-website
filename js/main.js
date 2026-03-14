// ========================================
// 主逻辑控制
// ========================================

// 数据存储键名
const STORAGE_KEY = 'love_website_data';

// 默认数据
const defaultData = {
    lovePoints: 0,
    visitDays: 1,
    unlockedCount: 0,
    lastVisit: new Date().toDateString(),
    todayTasks: {
        quote: false,
        quiz: false,
        mission: false
    },
    stats: {
        totalQuotes: 0,
        correctAnswers: 0,
        completedMissions: 0,
        achievements: []
    }
};

// 获取存储的数据
function getData() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (data) {
            return JSON.parse(data);
        }
    } catch (e) {
        console.error('读取数据失败:', e);
    }
    return { ...defaultData };
}

// 保存数据
function saveData(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
        console.error('保存数据失败:', e);
    }
}

// 初始化
function init() {
    let data = getData();
    const today = new Date().toDateString();
    
    // 检查是否是新的一天
    if (data.lastVisit !== today) {
        data.lastVisit = today;
        data.visitDays++;
        // 重置今日任务
        data.todayTasks = {
            quote: false,
            quiz: false,
            mission: false
        };
    }
    
    saveData(data);
    updateUI(data);
    createParticles();
    setupEventListeners();
    
    // 设置每日问候语
    setDailyGreeting();
}

// 设置每日问候语
function setDailyGreeting() {
    const hour = new Date().getHours();
    const greetingElement = document.getElementById('daily-greeting');
    
    let greeting = '';
    if (hour >= 5 && hour < 12) {
        greeting = '早安！新的一天，新的爱你。';
    } else if (hour >= 12 && hour < 18) {
        greeting = '下午好！想你的午后时光。';
    } else if (hour >= 18 && hour < 22) {
        greeting = '晚上好！今天过得怎么样？';
    } else {
        greeting = '夜深了，愿你有个好梦。';
    }
    
    if (greetingElement) {
        greetingElement.textContent = greeting;
    }
}

// 更新UI
function updateUI(data) {
    // 更新统计数据
    const lovePointsEl = document.getElementById('love-points');
    const visitDaysEl = document.getElementById('visit-days');
    const unlockedCountEl = document.getElementById('unlocked-count');
    const taskProgressText = document.getElementById('task-progress-text');
    
    if (lovePointsEl) lovePointsEl.textContent = data.lovePoints;
    if (visitDaysEl) visitDaysEl.textContent = data.visitDays;
    if (unlockedCountEl) unlockedCountEl.textContent = data.unlockedCount;
    
    // 更新任务进度
    const completedTasks = Object.values(data.todayTasks).filter(v => v).length;
    if (taskProgressText) taskProgressText.textContent = `${completedTasks}/3`;
    
    // 更新任务卡片状态
    updateTaskCards(data.todayTasks);
}

// 更新任务卡片状态
function updateTaskCards(tasks) {
    const taskCards = document.querySelectorAll('.task-card');
    
    taskCards.forEach((card, index) => {
        const taskType = ['quote', 'quiz', 'mission'][index];
        const statusEl = card.querySelector('.task-status');
        
        if (tasks[taskType]) {
            card.classList.add('completed');
            statusEl.setAttribute('data-status', 'completed');
            statusEl.innerHTML = '<span class="status-icon">✅</span><span class="status-text">已完成</span>';
        } else {
            card.classList.remove('completed');
            statusEl.setAttribute('data-status', 'unlocked');
            statusEl.innerHTML = '<span class="status-icon">🔓</span><span class="status-text">点击开始</span>';
        }
    });
}

// 设置事件监听
function setupEventListeners() {
    // 开始按钮
    const startBtn = document.getElementById('start-btn');
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            slideUp(document.getElementById('task-section'));
            document.getElementById('welcome-section').style.display = 'none';
            document.getElementById('feature-nav').style.display = 'grid';
        });
    }
    
    // 任务卡片点击
    const taskCards = document.querySelectorAll('.task-card');
    taskCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            const taskType = ['quote', 'quiz', 'mission'][index];
            handleTaskClick(taskType);
        });
    });
    
    // 模态框关闭
    const modalClose = document.getElementById('modal-close');
    const modalOverlay = document.getElementById('modal-overlay');
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }
    
    // 复制情话按钮
    const copyQuoteBtn = document.getElementById('copy-quote');
    if (copyQuoteBtn) {
        copyQuoteBtn.addEventListener('click', copyCurrentQuote);
    }
    
    // 新情话按钮
    const newQuoteBtn = document.getElementById('new-quote');
    if (newQuoteBtn) {
        newQuoteBtn.addEventListener('click', showNewQuote);
    }
    
    // 功能导航
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const feature = item.getAttribute('data-feature');
            handleNavClick(feature);
        });
    });
}

// 处理任务点击
function handleTaskClick(taskType) {
    const data = getData();
    
    if (data.todayTasks[taskType]) {
        showToast('今天已经完成这个任务啦，明天再来吧！', '💝');
        return;
    }
    
    switch (taskType) {
        case 'quote':
            showQuoteTask();
            break;
        case 'quiz':
            showQuizTask();
            break;
        case 'mission':
            showMissionTask();
            break;
    }
}

// 显示情话任务
function showQuoteTask() {
    const quoteSection = document.getElementById('quote-section');
    const quoteText = document.getElementById('quote-text');
    
    // 获取根据时间的情话
    const quote = getQuoteByTime();
    quoteText.textContent = quote;
    
    slideUp(quoteSection);
    
    // 标记任务完成
    completeTask('quote', 10);
}

// 显示问答任务
function showQuizTask() {
    const quizSection = document.getElementById('quiz-section');
    const questionEl = document.getElementById('quiz-question');
    const optionsEl = document.getElementById('quiz-options');
    const resultEl = document.getElementById('quiz-result');
    
    // 获取随机问题
    const question = getRandomQuestion();
    
    questionEl.textContent = question.question;
    resultEl.style.display = 'none';
    
    // 生成选项
    optionsEl.innerHTML = '';
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = option;
        btn.addEventListener('click', () => {
            handleQuizAnswer(index, question.correct, question.reward);
        });
        optionsEl.appendChild(btn);
    });
    
    slideUp(quizSection);
}

// 处理问答答案
function handleQuizAnswer(selected, correct, reward) {
    const options = document.querySelectorAll('.quiz-option');
    const resultEl = document.getElementById('quiz-result');
    const resultText = resultEl.querySelector('.result-text');
    
    options.forEach((btn, index) => {
        btn.disabled = true;
        if (index === correct) {
            btn.classList.add('correct');
        } else if (index === selected && index !== correct) {
            btn.classList.add('wrong');
        }
    });
    
    const isCorrect = selected === correct;
    resultEl.style.display = 'block';
    resultText.textContent = isCorrect ? reward : '答错了，但爱意不打折！';
    
    if (isCorrect) {
        celebrate();
        completeTask('quiz', 15);
    } else {
        completeTask('quiz', 5);
    }
}

// 显示任务
function showMissionTask() {
    const missionSection = document.getElementById('mission-section');
    const missionText = document.getElementById('mission-text');
    const acceptBtn = document.getElementById('accept-mission');
    const completeBtn = document.getElementById('complete-mission');
    const timerEl = document.getElementById('mission-timer');
    
    // 获取随机任务
    const mission = getRandomMission();
    missionText.textContent = mission.text;
    
    // 重置按钮状态
    acceptBtn.style.display = 'inline-flex';
    completeBtn.style.display = 'none';
    timerEl.style.display = 'none';
    
    // 移除旧的事件监听器
    const newAcceptBtn = acceptBtn.cloneNode(true);
    const newCompleteBtn = completeBtn.cloneNode(true);
    acceptBtn.parentNode.replaceChild(newAcceptBtn, acceptBtn);
    completeBtn.parentNode.replaceChild(newCompleteBtn, completeBtn);
    
    // 添加新的事件监听器
    newAcceptBtn.addEventListener('click', () => {
        newAcceptBtn.style.display = 'none';
        newCompleteBtn.style.display = 'inline-flex';
        
        if (mission.duration > 0) {
            timerEl.style.display = 'block';
            startMissionTimer(mission.duration);
        }
    });
    
    newCompleteBtn.addEventListener('click', () => {
        celebrate();
        showToast(mission.reward, '💝');
        completeTask('mission', 20);
    });
    
    slideUp(missionSection);
}

// 任务倒计时
function startMissionTimer(minutes) {
    const timerValue = document.getElementById('timer-value');
    let seconds = minutes * 60;
    
    const timer = setInterval(() => {
        seconds--;
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        timerValue.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        
        if (seconds <= 0) {
            clearInterval(timer);
            timerValue.textContent = '时间到！';
        }
    }, 1000);
}

// 完成任务
function completeTask(taskType, points) {
    const data = getData();
    
    if (!data.todayTasks[taskType]) {
        data.todayTasks[taskType] = true;
        data.lovePoints += points;
        data.unlockedCount++;
        
        // 更新统计
        if (taskType === 'quiz') {
            data.stats.correctAnswers++;
        } else if (taskType === 'mission') {
            data.stats.completedMissions++;
        } else if (taskType === 'quote') {
            data.stats.totalQuotes++;
        }
        
        saveData(data);
        updateUI(data);
        
        // 显示奖励
        showToast(`获得 ${points} 点爱心值！`, '💖');
        
        // 检查成就
        checkAndShowAchievements(data);
    }
}

// 检查并显示成就
function checkAndShowAchievements(data) {
    const newAchievements = checkAchievements({
        visitDays: data.visitDays,
        lovePoints: data.lovePoints,
        unlockedQuotes: data.stats.totalQuotes,
        correctAnswers: data.stats.correctAnswers,
        completedMissions: data.stats.completedMissions,
        achievements: data.stats.achievements
    });
    
    if (newAchievements.length > 0) {
        newAchievements.forEach((achievement, index) => {
            setTimeout(() => {
                showToast(`解锁成就：${achievement.name}！`, achievement.icon);
                data.stats.achievements.push(achievement.id);
            }, index * 1500);
        });
        
        saveData(data);
    }
}

// 复制当前情话
function copyCurrentQuote() {
    const quoteText = document.getElementById('quote-text');
    if (quoteText) {
        navigator.clipboard.writeText(quoteText.textContent).then(() => {
            showToast('情话已复制，快去发给她吧！', '📋');
        }).catch(() => {
            showToast('复制失败，请手动复制', '❌');
        });
    }
}

// 显示新情话
function showNewQuote() {
    const quoteText = document.getElementById('quote-text');
    if (quoteText) {
        const newQuote = getRandomQuote();
        quoteText.style.opacity = '0';
        
        setTimeout(() => {
            quoteText.textContent = newQuote;
            quoteText.style.opacity = '1';
            quoteText.style.transition = 'opacity 0.3s ease';
        }, 300);
    }
}

// 处理导航点击
function handleNavClick(feature) {
    switch (feature) {
        case 'quotes':
            showAllQuotes();
            break;
        case 'memories':
            showToast('回忆廊功能开发中...', '📸');
            break;
        case 'achievements':
            showAchievements();
            break;
        case 'settings':
            showSettings();
            break;
    }
}

// 显示所有情话
function showAllQuotes() {
    const categories = {
        morning: '早安',
        night: '晚安',
        daily: '日常',
        miss: '想念',
        praise: '赞美',
        promise: '承诺',
        funny: '幽默',
        literary: '文艺'
    };
    
    let content = '<h2>💌 情话库</h2>';
    
    Object.entries(loveQuotes).forEach(([key, quotes]) => {
        content += `<h3>${categories[key] || key}</h3>`;
        content += '<div class="quotes-list">';
        quotes.forEach(quote => {
            content += `<div class="quote-item">${quote}</div>`;
        });
        content += '</div>';
    });
    
    showModal(content);
}

// 显示成就
function showAchievements() {
    const data = getData();
    const allAchievements = getAllAchievements();
    
    let content = '<h2>🏆 成就系统</h2>';
    content += '<div class="achievements-list">';
    
    allAchievements.forEach(achievement => {
        const unlocked = data.stats.achievements.includes(achievement.id);
        const className = unlocked ? 'achievement unlocked' : 'achievement locked';
        content += `
            <div class="${className}">
                <span class="achievement-icon">${achievement.icon}</span>
                <div class="achievement-info">
                    <h4>${achievement.name}</h4>
                    <p>${achievement.description}</p>
                </div>
                ${unlocked ? '<span class="achievement-status">✅</span>' : '<span class="achievement-status">🔒</span>'}
            </div>
        `;
    });
    
    content += '</div>';
    showModal(content);
}

// 显示设置
function showSettings() {
    let content = `
        <h2>⚙️ 设置</h2>
        <div class="settings-list">
            <div class="setting-item">
                <span>累计访问天数</span>
                <span>${getData().visitDays} 天</span>
            </div>
            <div class="setting-item">
                <span>总爱心值</span>
                <span>${getData().lovePoints} 点</span>
            </div>
            <div class="setting-item">
                <span>解锁成就</span>
                <span>${getData().stats.achievements.length} 个</span>
            </div>
            <button class="btn-secondary" onclick="resetData()" style="margin-top: 20px; width: 100%;">
                🔄 重置所有数据
            </button>
        </div>
    `;
    showModal(content);
}

// 重置数据
function resetData() {
    if (confirm('确定要重置所有数据吗？这将清除所有进度。')) {
        localStorage.removeItem(STORAGE_KEY);
        location.reload();
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);
