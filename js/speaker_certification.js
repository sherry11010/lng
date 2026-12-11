document.addEventListener('DOMContentLoaded', function () {
    // 1. 数据源
    const certificatesData = [
        { id: 1,  imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10280001.jpg", alt: "BBBSAF-2026-SPK-10280001" },
        { id: 2,  imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10280002.jpg", alt: "BBBSAF-2026-SPK-10280002" },
        { id: 3,  imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10280003.jpg", alt: "BBBSAF-2026-SPK-10280003" },
        { id: 4,  imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10280004.jpg", alt: "BBBSAF-2026-SPK-10280004" },
        { id: 5,  imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10280005.jpg", alt: "BBBSAF-2026-SPK-10280005" },
        { id: 6,  imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10280006.jpg", alt: "BBBSAF-2026-SPK-10280006" },
        { id: 7,  imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10280009.jpg", alt: "BBBSAF-2026-SPK-10280009" },
        { id: 8,  imageUrl: "./images/cer_photos/BBBSAF-2026-PNL-10280015.jpg", alt: "BBBSAF-2026-PNL-10280015" },
        { id: 9,  imageUrl: "./images/cer_photos/BBBSAF-2026-PNL-10280018.jpg", alt: "BBBSAF-2026-PNL-10280018" },
        { id: 10, imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10290001.jpg", alt: "BBBSAF-2026-SPK-10290001" },
        { id: 11, imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10290002.jpg", alt: "BBBSAF-2026-SPK-10290002" },
        { id: 12, imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10290003.jpg", alt: "BBBSAF-2026-SPK-10290003" },
        { id: 13, imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10290004.jpg", alt: "BBBSAF-2026-SPK-10290004" },
        { id: 14, imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10290005.jpg", alt: "BBBSAF-2026-SPK-10290005" },
        { id: 15, imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10290006.jpg", alt: "BBBSAF-2026-SPK-10290006" },
        { id: 16, imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10290007.jpg", alt: "BBBSAF-2026-SPK-10290007" },
        { id: 17, imageUrl: "./images/cer_photos/BBBSAF-2026-PNL-10280013.jpg", alt: "BBBSAF-2026-PNL-10280013" },
        { id: 18, imageUrl: "./images/cer_photos/BBBSAF-2026-PNL-10280014.jpg", alt: "BBBSAF-2026-PNL-10280014" },
        { id: 19, imageUrl: "./images/cer_photos/BBBSAF-2026-PNL-10280016.jpg", alt: "BBBSAF-2026-PNL-10280016" },
        { id: 20, imageUrl: "./images/cer_photos/BBBSAF-2026-PNL-10280017.jpg", alt: "BBBSAF-2026-PNL-10280017" },
        { id: 22, imageUrl: "./images/cer_photos/BBBSAF-2026-PN-10290011.jpg",  alt: "BBBSAF-2026-PN-10290011" },
        { id: 23, imageUrl: "./images/cer_photos/BBBSAF-2026-PN-10290012.jpg",  alt: "BBBSAF-2026-PN-10290012" },
        { id: 24, imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10280007.jpg", alt: "BBBSAF-2026-SPK-10280007" },
        { id: 25, imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10280008.jpg", alt: "BBBSAF-2026-SPK-10280008" },
        { id: 26, imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10280010.jpg", alt: "BBBSAF-2026-SPK-10280010" },
        { id: 27, imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10280011.jpg", alt: "BBBSAF-2026-SPK-10280011" },
        { id: 28, imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10280012.jpg", alt: "BBBSAF-2026-SPK-10280012" },
        { id: 29, imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10290008.jpg", alt: "BBBSAF-2026-SPK-10290008" },
        { id: 30, imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10290009.jpg", alt: "BBBSAF-2026-SPK-10290009" },
        { id: 31, imageUrl: "./images/cer_photos/BBBSAF-2026-SPK-10290010.jpg", alt: "BBBSAF-2026-SPK-10290010" }
    ];

    const section = document.querySelector('.speaker-cert-section');
    if (!section) return;

    const track = document.getElementById('carouselTrack');
    const indicatorsContainer = document.getElementById('indicators');
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');
    const carouselContainer = document.getElementById('certCarousel');

    let currentIndex = 0;
    let itemsPerScreen = 4;       // 电脑端一屏 4 张
    let totalPages = 0;
    let autoPlayInterval;
    const AUTO_PLAY_TIME = 4000; // 4 秒切一次

    // 2. 渲染卡片
    function renderCarousel() {
        track.innerHTML = '';
        certificatesData.forEach(cert => {
            const card = document.createElement('div');
            card.classList.add('cert-card');

            const img = document.createElement('img');
            img.src = cert.imageUrl;
            img.alt = cert.alt;
            // 点击查看大图
            img.addEventListener('click', () => window.open(cert.imageUrl, '_blank'));

            card.appendChild(img);
            track.appendChild(card);
        });

        updateLayout();
    }

    // 3. 布局与分页计算
    function updateLayout() {
        // 移动端（≤992px）2 张/页，电脑端 4 张/页
        itemsPerScreen = window.innerWidth <= 992 ? 2 : 4;
        totalPages = Math.ceil(certificatesData.length / itemsPerScreen);

        // 页码越界保护（窗口缩放后当前页可能超出总页数）
        if (currentIndex >= totalPages) currentIndex = totalPages - 1;
        if (currentIndex < 0) currentIndex = 0;

        indicatorsContainer.innerHTML = '';
        for (let i = 0; i < totalPages; i++) {
            const dot = document.createElement('div');
            dot.classList.add('indicator');
            if (i === currentIndex) dot.classList.add('active');
            dot.addEventListener('click', () => {
                goToSlide(i);
                resetAutoPlay();
            });
            indicatorsContainer.appendChild(dot);
        }

        goToSlide(currentIndex);
    }

    // 4. 滑动：每翻一页移动一屏（100%）
    function goToSlide(pageIndex) {
        if (totalPages === 0) return;
        if (pageIndex < 0) currentIndex = totalPages - 1;
        else if (pageIndex >= totalPages) currentIndex = 0;
        else currentIndex = pageIndex;

        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        const dots = indicatorsContainer.querySelectorAll('.indicator');
        dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
    }

    // 5. 按钮与自动播放
    btnPrev.addEventListener('click', () => { goToSlide(currentIndex - 1); resetAutoPlay(); });
    btnNext.addEventListener('click', () => { goToSlide(currentIndex + 1); resetAutoPlay(); });

    function startAutoPlay() {
        if (totalPages <= 1) return;
        autoPlayInterval = setInterval(() => goToSlide(currentIndex + 1), AUTO_PLAY_TIME);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    carouselContainer.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
    carouselContainer.addEventListener('mouseleave', startAutoPlay);

    // resize 监听只注册一次，避免反复绑定导致多份定时器
    window.addEventListener('resize', updateLayout);

    renderCarousel();
    startAutoPlay();
});
