(() => {
    const stage = document.getElementById('stage');
    const target = document.getElementById('profile-page');
    const downloadBtn = document.getElementById('download-btn');

    const A4_WIDTH = 794;   // 210mm ≈ 794px @96dpi
    const A4_HEIGHT = 1123; // 297mm ≈ 1123px @96dpi

    /* ---------- 自适应缩放 ---------- */
    const fit = () => {
        const available = window.innerWidth - 80; // 左右各留 40px 边距
        const scale = Math.min(available / A4_WIDTH, 1);
        stage.style.setProperty('--scale', scale);
        // 因为 transform 不影响布局高度，需要手动撑开容器
        stage.style.height = (A4_HEIGHT * scale) + 'px';
        stage.style.marginTop = '40px';
    };

    new ResizeObserver(fit).observe(document.documentElement);
    window.addEventListener('resize', fit);
    fit();

    /* ---------- 下载为图片 ---------- */
    downloadBtn.addEventListener('click', async () => {
        try {
            downloadBtn.disabled = true;
            downloadBtn.textContent = '正在生成...';

            // 等图片加载完成
            const imgs = target.querySelectorAll('img');
            await Promise.all(
                Array.from(imgs).map(img => {
                    if (img.complete) return Promise.resolve();
                    return new Promise(resolve => {
                        img.onload = resolve;
                        img.onerror = resolve;
                    });
                })
            );

            // 截图前把缩放临时还原，保证输出是原始尺寸
            const prevScale = stage.style.getPropertyValue('--scale');
            stage.style.setProperty('--scale', 1);

            const canvas = await html2canvas(target, {
                scale: 2,
                useCORS: true,
                allowTaint: false,
                backgroundColor: '#ffffff',
                width: A4_WIDTH,
                height: A4_HEIGHT,
                windowWidth: A4_WIDTH,
                windowHeight: A4_HEIGHT
            });

            // 还原缩放
            stage.style.setProperty('--scale', prevScale);

            // 导出 PNG
            const link = document.createElement('a');
            link.download = 'speaker-profile-' + Date.now() + '.png';
            link.href = canvas.toDataURL('image/png');
            link.click();

            downloadBtn.textContent = '下载完成 ✓';
            setTimeout(() => {
                downloadBtn.textContent = '下载为图片';
                downloadBtn.disabled = false;
            }, 1500);

        } catch (err) {
            console.error(err);
            alert('生成图片失败：' + err.message);
            downloadBtn.textContent = '下载为图片';
            downloadBtn.disabled = false;
        }
    });
})();