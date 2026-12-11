// ===================== 配置区：只在这里改logo地址、alt文字 =====================
const logoList = [

    {src: "../logos/4.png", alt: ""},
    {src: "../logos/2.png", alt: ""},
    {src: "../logos/3.png", alt: ""},
    {src: "../logos/4.png", alt: ""},
    {src: "../logos/5.png", alt: ""},
    {src: "../logos/6.png", alt: ""},
    {src: "../logos/7.png", alt: ""},
    {src: "../logos/8.png", alt: ""},
    {src: "../logos/9.png", alt: ""},
    {src: "../logos/10.png", alt: ""},
    {src: "../logos/11.png", alt: ""},
    {src: "../logos/12.png", alt: ""},
    {src: "../logos/13.png", alt: ""},
    {src: "../logos/14.png", alt: ""},
    {src: "../logos/15.png", alt: ""},
    {src: "../logos/16.png", alt: ""},
    {src: "../logos/17.png", alt: ""},
    {src: "../logos/18.png", alt: ""},
    {src: "../logos/19.png", alt: ""},
    {src: "../logos/20.png", alt: ""},
    {src: "../logos/21.png", alt: ""},
    {src: "../logos/22.png", alt: ""},
    {src: "../logos/23.png", alt: ""},
    {src: "../logos/24.png", alt: ""},
    {src: "../logos/25.png", alt: ""},
    {src: "../logos/26.png", alt: ""},
    {src: "../logos/27.png", alt: ""},
    {src: "../logos/28.png", alt: ""}









];

const trackDom = document.getElementById("partnerTrack");
let offsetX = 0;
const speed = 0.8; // 滚动速度，数值越大越快

// 1、动态渲染一轮logo
function renderLogos(arr) {
    arr.forEach(item => {
        const div = document.createElement("div");
        div.className = "partner-logo";
        div.innerHTML = `<img src="${item.src}" alt="${item.alt}">`;
        trackDom.appendChild(div);
    });
}

// 2、无缝复制一份logo实现无限衔接
function cloneTrack() {
    const clone = trackDom.innerHTML;
    trackDom.innerHTML += clone;
}

// 3、滚动动画
function loopScroll() {
    offsetX -= speed;
    // 滚动超出一倍宽度，重置位置实现无缝
    const trackWidth = trackDom.scrollWidth / 2;
    if (Math.abs(offsetX) >= trackWidth) {
        offsetX = 0;
    }
    trackDom.style.transform = `translateX(${offsetX}px)`;
    requestAnimationFrame(loopScroll);
}

// 初始化执行
(function init() {
    renderLogos(logoList);
    cloneTrack();
    loopScroll();
})();