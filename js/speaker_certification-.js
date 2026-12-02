document.addEventListener('DOMContentLoaded', function() {
    // 1. 数据源
    const speakerData = [
        {
            id: 1,
            imageUrl: "./speakers/1.png",
            alt: "BBBSAF-2026-SPK-10280001"
        },
        {
            id: 2,
            imageUrl: "./speakers/2.png",
            alt: "BBBSAF-2026-SPK-10280002"
        },
        {
            id: 3,
            imageUrl: "./speakers/3.png",
            alt: "BBBSAF-2026-SPK-10280003"
        },
        {
            id: 4,
            imageUrl: "./speakers/4.png",
            alt: "BBBSAF-2026-SPK-10280001"
        },
        {
            id: 5,
            imageUrl: "./speakers/5.png",
            alt: "BBBSAF-2026-SPK-10280002"
        },
        {
            id: 6,
            imageUrl: "./speakers/6.png",
            alt: "BBBSAF-2026-SPK-10280003"
        },
        {
            id: 7,
            imageUrl: "./speakers/7.png",
            alt: "BBBSAF-2026-SPK-10280001"
        },
        {
            id: 8,
            imageUrl: "./speakers/8.png",
            alt: "BBBSAF-2026-SPK-10280002"
        },
        {
            id: 9,
            imageUrl: "./speakers/9.png",
            alt: "BBBSAF-2026-SPK-10280003"
        },
        {
            id: 10,
            imageUrl: "./speakers/10.png",
            alt: "BBBSAF-2026-SPK-10280002"
        },
        {
            id: 11,
            imageUrl: "./speakers/11.png",
            alt: "BBBSAF-2026-SPK-10280003"
        },
        {
            id: 12,
            imageUrl: "./speakers/12.png",
            alt: "BBBSAF-2026-SPK-10280003"
        }
    ];

    const section = document.querySelector('.speaker-cert-section-');
    if (!section) return;

    const track = document.getElementById('carouselTrack-');
    const indicatorsContainer = document.getElementById('indicators-');
    const btnPrev = document.getElementById('btnPrev-');
    const btnNext = document.getElementById('btnNext-');
    const carouselContainer = document.getElementById('certCarousel-');

    let currentIndex = 0;
    let itemsPerScreen = 4;
    let totalPages = 0;
    let autoPlayInterval;
    const AUTO_PLAY_TIME = 4000;
    const GAP = 20;
    let isForward = true; // 新增：播放方向标记 true=正向，false=反向

    // 2. 渲染
    function renderCarousel() {
        track.innerHTML = '';
        speakerData.forEach(cert => {
            const card = document.createElement('div');
            card.classList.add('cert-card');
            const img = document.createElement('img');
            img.src = cert.imageUrl;
            img.alt = cert.alt;
            img.addEventListener('click', () => {
                window.open(cert.imageUrl, '_blank');
            });
            card.appendChild(img);
            track.appendChild(card);
        });
        updateLayout();
        window.addEventListener('resize', updateLayout);
    }

    // 3. 布局与分页计算
    function updateLayout() {
        if (window.innerWidth <= 640) {
            itemsPerScreen = 1;
        } else if (window.innerWidth <= 992) {
            itemsPerScreen = 2;
        } else {
            itemsPerScreen = 4;
        }

        totalPages = Math.ceil(speakerData.length / itemsPerScreen);
        // 只有1页直接停止自动播放
        if (totalPages <= 1) {
            clearInterval(autoPlayInterval);
            return;
        }

        const wrapWidth = carouselContainer.clientWidth;
        const cardWidth = (wrapWidth - (itemsPerScreen - 1) * GAP) / itemsPerScreen;
        const allCards = track.querySelectorAll('.cert-card');
        allCards.forEach(card => {
            card.style.width = cardWidth + 'px';
            card.style.flexShrink = '0';
        });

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

    // 4. 滑动
    function goToSlide(pageIndex) {
        if (totalPages === 0) return;
        // 手动跳转时，同步修正方向（可选，体验更顺）
        currentIndex = pageIndex;

        const wrapWidth = carouselContainer.clientWidth;
        const cardWidth = (wrapWidth - (itemsPerScreen - 1) * GAP) / itemsPerScreen;
        const offset = currentIndex * (cardWidth + GAP) * itemsPerScreen;
        track.style.transform = `translateX(-${offset}px)`;
        track.style.transition = 'transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)';

        const dots = indicatorsContainer.querySelectorAll('.indicator');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    // 自动播放：乒乓逻辑
    function autoPlayStep() {
        if (isForward) {
            currentIndex += 1;
            if (currentIndex >= totalPages - 1) {
                isForward = false; // 到最后一页，翻转方向，开始往回走
            }
        } else {
            currentIndex -= 1;
            if (currentIndex <= 0) {
                isForward = true; // 回到第一页，翻转方向，正向走
            }
        }
        goToSlide(currentIndex);
    }

    // 5. 按钮与自动播放
    btnPrev.addEventListener('click', () => {
        currentIndex -= 1;
        if (currentIndex < 0) currentIndex = totalPages - 1;
        goToSlide(currentIndex);
        resetAutoPlay();
    });
    btnNext.addEventListener('click', () => {
        currentIndex += 1;
        if (currentIndex >= totalPages) currentIndex = 0;
        goToSlide(currentIndex);
        resetAutoPlay();
    });

    function startAutoPlay() {
        if (totalPages <= 1) return;
        autoPlayInterval = setInterval(autoPlayStep, AUTO_PLAY_TIME);
    }
    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    carouselContainer.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
    carouselContainer.addEventListener('mouseleave', startAutoPlay);

    renderCarousel();
    startAutoPlay();
});
