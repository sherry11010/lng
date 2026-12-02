// ===================== 🔧 配置开关 =====================
const HOTEL_CONFIRMED = false;  // false=显示模块  true=隐藏模块
const ANNOUNCE_DATE = '2026-08-15T09:00:00';  // 酒店公布时间
// =====================================================

// 页面加载执行
document.addEventListener('DOMContentLoaded', function() {
    const module = document.getElementById('hotelComingSoon');

    if (!HOTEL_CONFIRMED) {
        module.classList.add('show');  // ✅ 显示模块
        startCountdown();
        initModal();
    }
});

// 倒计时
function startCountdown() {
    const targetDate = new Date(ANNOUNCE_DATE);
    function update() {
        const diff = targetDate - new Date();
        if (diff <= 0) {
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);
        document.getElementById('days').textContent = String(d).padStart(2, '0');
        document.getElementById('hours').textContent = String(h).padStart(2, '0');
        document.getElementById('minutes').textContent = String(m).padStart(2, '0');
        document.getElementById('seconds').textContent = String(s).padStart(2, '0');
    }
    update();
    setInterval(update, 1000);
}


