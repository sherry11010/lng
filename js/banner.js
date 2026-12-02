const slideConfig = {
    bgImgs: [
        "../pics/banner_1.png",
        "../pics/banner_2.png",
        "../pics/banner_3.png"
    ],
    thumbImgs: [
        "../pics/banner_1.png",
        "../pics/banner_2.png",
        "../pics/banner_3.png"
    ],
    autoPlayTime: 1500,
    currentIndex: 0
};

// 直接获取hero容器，不再获取#bgImg
const heroWrap = document.getElementById('heroWrap');
const thumbGroupDom = document.getElementById('thumbGroup');
const dotWrapDom = document.getElementById('dotWrap');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let timer = null;

// 渲染缩略图+圆点
function renderThumbsAndDots() {
    const total = slideConfig.bgImgs.length;
    thumbGroupDom.innerHTML = '';
    dotWrapDom.innerHTML = '';

    for(let i = 0; i < total; i++) {
        const thumbItem = document.createElement('div');
        thumbItem.className = `thumb-item ${i === slideConfig.currentIndex ? 'active' : ''}`;
        thumbItem.dataset.index = i;
        thumbItem.innerHTML = `<img src="${slideConfig.thumbImgs[i]}" alt="缩略图">`;
        thumbGroupDom.appendChild(thumbItem);

        const dot = document.createElement('span');
        dot.className = `dot ${i === slideConfig.currentIndex ? 'active' : ''}`;
        dot.dataset.index = i;
        dotWrapDom.appendChild(dot);
    }
}

// 更新视图：直接修改hero的背景图
function updateView() {
    const idx = slideConfig.currentIndex;
    heroWrap.style.backgroundImage = `url(${slideConfig.bgImgs[idx]})`;

    document.querySelectorAll('.thumb-item').forEach(item => {
        item.classList.toggle('active', Number(item.dataset.index) === idx);
    });
    document.querySelectorAll('.dot').forEach(dot => {
        dot.classList.toggle('active', Number(dot.dataset.index) === idx);
    });
}

// 上一张/下一张
function nextSlide() {
    slideConfig.currentIndex = (slideConfig.currentIndex + 1) % slideConfig.bgImgs.length;
    updateView();
}
function prevSlide() {
    slideConfig.currentIndex = (slideConfig.currentIndex - 1 + slideConfig.bgImgs.length) % slideConfig.bgImgs.length;
    updateView();
}

// 自动轮播启停
function startAutoPlay() {
    clearInterval(timer);
    timer = setInterval(nextSlide, slideConfig.autoPlayTime);
}
function stopAutoPlay() {
    clearInterval(timer);
}

// 绑定全部交互事件
function bindEvents() {
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    // hover缩略图切换hero背景，重置轮播计时
    thumbGroupDom.addEventListener('mouseover', e => {
        const item = e.target.closest('.thumb-item');
        if (!item) return;
        slideConfig.currentIndex = Number(item.dataset.index);
        updateView();
        startAutoPlay();
    });

    dotWrapDom.addEventListener('click', e => {
        const dot = e.target.closest('.dot');
        if (!dot) return;
        slideConfig.currentIndex = Number(dot.dataset.index);
        updateView();
        startAutoPlay();
    });

    // 移入暂停、移出继续自动轮播
    heroWrap.addEventListener('mouseenter', stopAutoPlay);
    heroWrap.addEventListener('mouseleave', startAutoPlay);
}

// 初始化执行
(function init() {
    renderThumbsAndDots();
    updateView();
    bindEvents();
    startAutoPlay();
})();