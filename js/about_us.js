// ========== 配置区：文字、图片全部在这里修改 ==========
const aboutConfig = {
    // 左侧大标题
    // titleText: `APAC'S LEADING<br>EVENT FOR<br>ADVANCING<br>SUSTAINABLE<br>AVIATION FUELS (SAF)`,
    // 左侧替换图片地址
    leftImgSrc: "../pics/about_us.jpg",
    leftImgAlt: "LNG summit introduction"
};

// 获取DOM元素
// const titleWrap = document.getElementById('aboutTitleBox');
const leftImg = document.getElementById('aboutLeftImg');

// JS动态渲染标题和图片
// titleWrap.innerHTML = `<h2>${aboutConfig.titleText}</h2>`;
leftImg.src = aboutConfig.leftImgSrc;
leftImg.alt = aboutConfig.leftImgAlt;