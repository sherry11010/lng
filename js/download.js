(() => {
    const downloadBtn = document.getElementById('download-btn');
    const SPEAKERS = window.SPEAKERS || [];

    /* ---------- 等待图片加载 ---------- */
    function waitForImages(container) {
        const imgs = container.querySelectorAll('img');
        return Promise.all(
            Array.from(imgs).map(img => {
                if (img.complete) return Promise.resolve();
                return new Promise(resolve => {
                    img.onload = resolve;
                    img.onerror = resolve;
                });
            })
        );
    }

    /* ---------- 等一帧，确保样式生效 ---------- */
    function nextFrame() {
        return new Promise(r => requestAnimationFrame(() => r()));
    }

    /* ---------- 截图单个 profile ---------- */
    async function captureProfile(speaker) {
        const el = document.getElementById(`profile-${speaker.id}`);
        if (!el) throw new Error(`未找到 ${speaker.id}`);

        // 保存原样式
        const old = {
            transform: el.style.transform,
            transformOrigin: el.style.transformOrigin,
            marginBottom: el.style.marginBottom,
            boxShadow: el.style.boxShadow
        };

        // 关键：截图前禁用缩放和负 margin
        el.style.transform = 'none';
        el.style.transformOrigin = 'top left';
        el.style.marginBottom = '0';
        el.style.boxShadow = 'none';

        try {
            await waitForImages(el);
            await nextFrame();

            const w = el.offsetWidth;
            const h = el.offsetHeight;

            const canvas = await html2canvas(el, {
                scale: 2,
                useCORS: true,
                allowTaint: false,
                backgroundColor: '#ffffff',
                width: w,
                height: h,
                windowWidth: w,
                windowHeight: h,
                scrollX: 0,
                scrollY: 0
            });

            return canvas;
        } finally {
            // 恢复原样式
            el.style.transform = old.transform;
            el.style.transformOrigin = old.transformOrigin;
            el.style.marginBottom = old.marginBottom;
            el.style.boxShadow = old.boxShadow;
        }
    }

    /* ---------- 批量导出为 1 个 PDF ---------- */
    downloadBtn.addEventListener('click', async () => {
        try {
            downloadBtn.disabled = true;
            downloadBtn.textContent = '正在准备...';

            const { jsPDF } = window.jspdf;

            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4',
                compress: true
            });

            const PDF_WIDTH = 210;
            const PDF_HEIGHT = 297;

            for (let i = 0; i < SPEAKERS.length; i++) {
                const speaker = SPEAKERS[i];
                downloadBtn.textContent = `正在生成 ${i + 1}/${SPEAKERS.length}...`;

                const canvas = await captureProfile(speaker);
                const imgData = canvas.toDataURL('image/jpeg', 0.95);

                if (i > 0) pdf.addPage();

                // 按 canvas 实际比例铺满 A4，避免拉伸变形
                const canvasRatio = canvas.width / canvas.height;
                const pageRatio = PDF_WIDTH / PDF_HEIGHT;

                let imgW = PDF_WIDTH;
                let imgH = PDF_HEIGHT;
                let offsetX = 0;
                let offsetY = 0;

                if (canvasRatio > pageRatio) {
                    // 图更宽：以宽为准，上下留白
                    imgH = PDF_WIDTH / canvasRatio;
                    offsetY = (PDF_HEIGHT - imgH) / 2;
                } else {
                    // 图更高：以高为准，左右留白
                    imgW = PDF_HEIGHT * canvasRatio;
                    offsetX = (PDF_WIDTH - imgW) / 2;
                }

                pdf.addImage(
                    imgData,
                    'JPEG',
                    offsetX,
                    offsetY,
                    imgW,
                    imgH,
                    undefined,
                    'FAST'
                );

                await new Promise(r => setTimeout(r, 200));
            }

            pdf.save('speaker-profiles.pdf');

            downloadBtn.textContent = '导出完成 ✓';
            setTimeout(() => {
                downloadBtn.textContent = '批量导出为 PDF';
                downloadBtn.disabled = false;
            }, 1500);

        } catch (err) {
            console.error(err);
            alert('生成 PDF 失败：' + err.message);
            downloadBtn.textContent = '批量导出为 PDF';
            downloadBtn.disabled = false;
        }
    });
})();