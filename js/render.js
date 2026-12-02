(() => {
    const stage = document.getElementById('stage');
    const SPEAKERS = window.SPEAKERS || [];

    /* ---------- 渲染单个 profile 的 HTML ---------- */
    function buildProfileHTML(speaker) {
        const bioHTML = speaker.bio
            .map(p => `<p>${p}</p>`)
            .join('');

        return `
            <div class="page" id="profile-${speaker.id}" data-speaker-id="${speaker.id}">
                <div class="header-band">
<!--                    <div class="ministry-label">  </div>-->
<!--                    <div class="ministry-name">   </div>-->

               <div class="ministry-label">${speaker.ministryLabel || ''}</div>
                <div class="ministry-name">${speaker.ministryName || ''}</div>
                </div>

                <div class="content">
                    <div class="profile-row">
                        <div class="photo-frame">
                            <img src="${speaker.photo}" alt="${speaker.name.replace(/<br>/g, ' ')}" crossorigin="anonymous">
                        </div>
                        <div class="identity-block">
                            <div class="speaker-name">${speaker.name}</div>
                            <div class="speaker-title">${speaker.title}</div>
                            <div class="speaker-org">${speaker.org}</div>
                        </div>
                    </div>

                    <div class="gold-divider"></div>

                    <div class="bio-section">
                        ${bioHTML}
                    </div>
                </div>

                <div class="footer-band"></div>
            </div>
        `;
    }

    /* ---------- 渲染所有 speaker ---------- */
    stage.innerHTML = SPEAKERS.map(buildProfileHTML).join('');

    /* ---------- 自适应缩放 ---------- */
    const A4_WIDTH = 794;
    const A4_HEIGHT = 1123;

    function fit() {
        const available = window.innerWidth - 80;
        const scale = Math.min(available / A4_WIDTH, 1);
        document.documentElement.style.setProperty('--scale', scale);
    }

    new ResizeObserver(fit).observe(document.documentElement);
    window.addEventListener('resize', fit);
    fit();

    // 暴露给下载脚本
    window.__A4__ = { A4_WIDTH, A4_HEIGHT };
})();