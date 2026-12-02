// 汉堡菜单切换
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const mainHeader = document.getElementById('mainHeader');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('show');
    })
}

// 滚动吸顶切换样式
if (mainHeader) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            mainHeader.classList.add('fixed-header');
        } else {
            mainHeader.classList.remove('fixed-header');
        }
    })
}

// 点击锚点自动关闭移动端菜单
const allLinks = document.querySelectorAll('.nav-menu a');
allLinks.forEach(link => {
    link.addEventListener('click', () => {
        if(navMenu) navMenu.classList.remove('show');
    })
})
