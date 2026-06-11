// ==================== 回到顶部功能 ====================
const backToTopBtn = document.getElementById('back-to-top');

// 监听页面滚动
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

// 点击回到顶部
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== 网站运行时间计算 ====================
function calculateRunTime() {
    // 设置网站创建时间（请修改为你创建博客的日期）
    const createDate = new Date('2026-06-11');
    const nowDate = new Date();
    
    // 计算相差的毫秒数
    const diffMs = nowDate - createDate;
    // 转换为天数
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    // 更新页面显示
    document.getElementById('run-time').textContent = diffDays;
}

// 页面加载完成后执行
window.addEventListener('load', calculateRunTime);

// ==================== 首页时间显示（任务书要求，自己编写程序） ====================
function showDateTime() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    
    // 星期数组
    const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const weekDay = weekDays[now.getDay()];
    
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    // 拼接时间字符串
    const dateTimeStr = `${year}年${month}月${day}日 ${weekDay} ${hours}:${minutes}:${seconds}`;
    
    // 如果页面上有时间显示元素，则更新
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
        timeElement.textContent = dateTimeStr;
    }
}

// 每秒更新一次时间
setInterval(showDateTime, 1000);
// 页面加载时立即显示一次
showDateTime();

// ==================== 轮播图功能（任务书要求） ====================
const carouselItems = document.querySelectorAll('.carousel-item');
const indicators = document.querySelectorAll('.carousel-indicators span');
const prevBtn = document.querySelector('.carousel-prev');
const nextBtn = document.querySelector('.carousel-next');
let currentIndex = 0;

// 切换轮播图
function switchCarousel(index) {
    // 隐藏当前轮播图
    carouselItems[currentIndex].classList.remove('active');
    indicators[currentIndex].classList.remove('active');
    
    // 更新当前索引
    currentIndex = index;
    
    // 显示新的轮播图
    carouselItems[currentIndex].classList.add('active');
    indicators[currentIndex].classList.add('active');
}

// 下一张
function nextSlide() {
    let index = currentIndex + 1;
    if (index >= carouselItems.length) {
        index = 0;
    }
    switchCarousel(index);
}

// 上一张
function prevSlide() {
    let index = currentIndex - 1;
    if (index < 0) {
        index = carouselItems.length - 1;
    }
    switchCarousel(index);
}

// 点击指示器切换
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        switchCarousel(index);
    });
});

// 点击箭头切换
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

// 自动轮播
setInterval(nextSlide, 5000);