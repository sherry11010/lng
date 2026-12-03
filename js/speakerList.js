let speakerListData =[];

/* =========================================================
 * 渲染卡片：每 5 个一行
 * 无论有没有 img / bio，View Profile 按钮都渲染
 * ========================================================= */
function renderSpeakers() {
    const wrap = document.getElementById('speakersWrap');
    if (!wrap) return;

    let html = '';

    for (let i = 0; i < speakerListData.length; i += 5) {
        const batch = speakerListData.slice(i, i + 5);
        html += `<div class="speakers-grid">`;

        batch.forEach((item, idx) => {
            const globalIdx = i + idx;   // 用索引，弹窗靠索引取数据

            html += `
                <div class="speaker-card">
                    <div class="speaker-photo">
                        ${item.img ? `<img src="${item.img}" alt="${escapeHtml(item.name || '')}" class="photo-img">` : ''}
                        <span class="view-profile">
                            <button class="view-profile-btn" type="button" data-index="${globalIdx}">
                                View Profile
                            </button>
                        </span>
                    </div>
                    <h3>${escapeHtml(item.name || '')}</h3>
                    <p>${escapeHtml(item.position || '').replace(/\n/g, '<br>')}</p>
                    <p class="speaker-org">${escapeHtml(item.company || '')}</p>
                </div>
            `;
        });

        html += `</div>`;
    }

    wrap.innerHTML = html;
    bindModalEvent();
}


/* =========================================================
 * 弹窗绑定：点击 View Profile → 显示对应嘉宾信息
 * ========================================================= */
function bindModalEvent() {
    const modal    = document.getElementById('profileModal');
    const closeBtn = document.querySelector('.modal-close');
    const btns     = document.querySelectorAll('.view-profile-btn');

    if (!modal) return;

    btns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();

            const item = speakerListData[Number(this.dataset.index)];
            if (!item) return;

            // 图片
            const modalImg = document.getElementById('modalImg');
            if (item.img) {
                modalImg.src = item.img;
                modalImg.alt = item.name || '';
                modalImg.style.display = '';
            } else {
                modalImg.removeAttribute('src');
                modalImg.style.display = 'none';   // 没图也不留破图
            }

            // 文字信息
            document.getElementById('modalName').innerText     = item.name     || '';
            document.getElementById('modalPosition').innerText = item.position || '';
            document.getElementById('modalCompany').innerText  = item.company  || '';

            // bio：兼容 数组 / 字符串 / 空
            const bioBox     = document.getElementById('modalBio');
            const paragraphs = normalizeBio(item.bio);

            if (paragraphs.length === 0) {
                bioBox.innerHTML = '<p class="empty-bio">No bio available.</p>';
            } else {
                bioBox.innerHTML = paragraphs
                    .map(p => `<p>${escapeHtml(p)}</p>`)
                    .join('');
            }

            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';   // 打开弹窗锁滚动
        });
    });

    // 关闭
    const closeModal = () => {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // ESC 关闭
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
}


/* =========================================================
 * 工具：把 bio 规整成段落数组
 *   - 数组：直接使用（去掉空项）
 *   - 字符串：按空行拆段；段内单换行 → 空格
 *   - 空 / undefined：返回 []
 * ========================================================= */
function normalizeBio(bio) {
    if (!bio) return [];

    if (Array.isArray(bio)) {
        return bio
            .map(p => String(p).trim())
            .filter(Boolean);
    }

    if (typeof bio === 'string') {
        return bio
            .split(/\n\s*\n/)
            .map(p => p.replace(/\s+/g, ' ').trim())
            .filter(Boolean);
    }

    return [];
}


/* =========================================================
 * 工具：HTML 转义（防止 bio / name 里含 < > & 破坏结构或 XSS）
 * ========================================================= */
function escapeHtml(str) {
    return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}


/* =========================================================
 * 启动
 * ========================================================= */
document.addEventListener('DOMContentLoaded', renderSpeakers);