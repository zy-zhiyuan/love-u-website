// ========================================
// 动画效果控制
// ========================================

// 创建背景粒子
function createParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    const particles = ['💕', '💖', '💗', '💝', '💘', '🌸', '✨', '💫'];
    const particleCount = 15;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(container, particles, i);
    }
}

function createParticle(container, particles, index) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.textContent = particles[Math.floor(Math.random() * particles.length)];
    
    // 随机位置和大小
    const left = Math.random() * 100;
    const size = 0.8 + Math.random() * 0.7;
    const duration = 15 + Math.random() * 10;
    const delay = index * (20 / particleCount);
    
    particle.style.left = `${left}%`;
    particle.style.fontSize = `${size}rem`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;
    
    container.appendChild(particle);
}

// 显示 Toast 提示
function showToast(message, icon = '✨') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    const toastIcon = toast.querySelector('.toast-icon');
    const toastMessage = toast.querySelector('.toast-message');
    
    if (toastIcon) toastIcon.textContent = icon;
    if (toastMessage) toastMessage.textContent = message;
    
    toast.style.display = 'flex';
    
    // 3秒后自动隐藏
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        toast.style.transition = 'all 0.3s ease';
        
        setTimeout(() => {
            toast.style.display = 'none';
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(-50%) translateY(0)';
            toast.style.transition = '';
        }, 300);
    }, 3000);
}

// 显示模态框
function showModal(content) {
    const overlay = document.getElementById('modal-overlay');
    const body = document.getElementById('modal-body');
    
    if (!overlay || !body) return;
    
    body.innerHTML = content;
    overlay.style.display = 'flex';
    
    // 禁止背景滚动
    document.body.style.overflow = 'hidden';
}

// 关闭模态框
function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    if (!overlay) return;
    
    overlay.style.display = 'none';
    document.body.style.overflow = '';
}

// 卡片翻转动画
function flipCard(element, callback) {
    element.style.transform = 'rotateY(90deg)';
    element.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
        if (callback) callback();
        element.style.transform = 'rotateY(0deg)';
    }, 300);
}

// 脉冲动画
function pulse(element) {
    element.style.animation = 'none';
    element.offsetHeight; // 触发重排
    element.style.animation = 'pulse 0.5s ease';
}

// 添加脉冲动画样式
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(pulseStyle);

// 数字增长动画
function animateNumber(element, target, duration = 1000) {
    const start = parseInt(element.textContent) || 0;
    const increment = (target - start) / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= target) || (increment < 0 && current <= target)) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// 爱心飘动效果
function createFloatingHeart(x, y) {
    const heart = document.createElement('div');
    heart.textContent = '💕';
    heart.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: 1.5rem;
        pointer-events: none;
        z-index: 9999;
        animation: float-heart 1s ease-out forwards;
    `;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 1000);
}

// 添加爱心飘动动画
const heartStyle = document.createElement('style');
heartStyle.textContent = `
    @keyframes float-heart {
        0% {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-50px) scale(1.5);
            opacity: 0;
        }
    }
`;
document.head.appendChild(heartStyle);

// 点击产生爱心
function addClickHeartEffect(element) {
    element.addEventListener('click', (e) => {
        const rect = element.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top;
        createFloatingHeart(x, y);
    });
}

// 打字机效果
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// 淡入显示
function fadeIn(element, duration = 500) {
    element.style.opacity = '0';
    element.style.display = 'block';
    element.style.transition = `opacity ${duration}ms ease`;
    
    setTimeout(() => {
        element.style.opacity = '1';
    }, 10);
}

// 滑入显示
function slideUp(element, duration = 500) {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.display = 'block';
    element.style.transition = `all ${duration}ms ease`;
    
    setTimeout(() => {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
    }, 10);
}

// 庆祝动画（彩纸效果）
function celebrate() {
    const colors = ['#FF6B9D', '#FFB6C1', '#FFD700', '#FF69B4', '#FFA07A'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        createConfetti(colors);
    }
}

function createConfetti(colors) {
    const confetti = document.createElement('div');
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    confetti.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        background: ${color};
        left: ${Math.random() * 100}%;
        top: -10px;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        animation: confetti-fall ${2 + Math.random() * 2}s linear forwards;
    `;
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
        confetti.remove();
    }, 4000);
}

// 添加彩纸动画
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confetti-fall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        createParticles,
        showToast,
        showModal,
        closeModal,
        flipCard,
        pulse,
        animateNumber,
        createFloatingHeart,
        addClickHeartEffect,
        typeWriter,
        fadeIn,
        slideUp,
        celebrate
    };
}
