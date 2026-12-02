// ==========================================
// 数据区 (修改这里)
// ==========================================
const agendaData = {
    day1: {
        title: "Day 1",
        sections: [
            {
                sectionName: "Day 1 · Afternoon",
                items: [
                    {
                        time: "16:50 - 17:40", duration: "(50 mins)",
                        tag: "[Panel Discussion]",
                        title: "Positioning for 2030 – Building Indonesia’s SAF Ecosystem",
                        questions: [
                            "What must happen for SAF to move from niche to mainstream in Indonesia?",
                            "How can Indonesia create investable demand that gives capital the confidence to commit?",
                            "Can policy, capital and commercial markets align in Indonesia?"
                        ],
                        speakers: [
                            { name: "Ms. Dian Marliana", role: "Director", org: "Unilever Oleochemical Indonesia", img: "" },
                            { name: "Mr. John Doe", role: "CEO", org: "BioEnergy Corp", img: "" },
                            { name: "Mr. Rendra Rizki", role: "Business Development Specialist", org: "PT Pertamina (Persero)", img: "", isModerator: true }
                        ]
                    }
                ]
            }
        ]
    },
    day2: {
        title: "Day 2",
        sections: [
            {
                sectionName: "Day 2 · Morning",
                items: [
                    {
                        time: "09:00 - 10:00", duration: "(60 mins)",
                        tag: "[Keynote]",
                        title: "The Future of Sustainable Aviation Fuel",
                        questions: [
                            "Where is the smart capital going in 2027?",
                            "What are the biggest bottlenecks for scaling SAF production?"
                        ],
                        speakers: [
                            { name: "Jane Doe", role: "Head of ESG", org: "Global Bank", img: "" }
                        ]
                    },
                    {
                        time: "10:00 - 10:30", duration: "(30 mins)",
                        tag: "",
                        title: "Morning Coffee & Networking Break",
                        questions: [],
                        speakers: []
                    }
                ]
            }
        ]
    }
};

// ==========================================
// 渲染引擎 (无需修改)
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    const rootEl = document.getElementById('agenda-section');
    if (!rootEl) return; // 如果页面上没有这个 section，直接跳过

    const tabsContainer = rootEl.querySelector('#agenda-tabs');
    const panelsContainer = rootEl.querySelector('#agenda-panels');
    const tplSection = rootEl.querySelector('#tpl-section');
    const tplCard = rootEl.querySelector('#tpl-card');
    const tplSpeaker = rootEl.querySelector('#tpl-speaker');

    let isFirst = true;

    // 1. 渲染页面结构
    Object.keys(agendaData).forEach(dayKey => {
        const dayData = agendaData[dayKey];

        // 生成 Tab 按钮
        const tabBtn = document.createElement('button');
        tabBtn.className = `tab-btn ${isFirst ? 'active' : ''}`;
        tabBtn.dataset.day = dayKey;
        tabBtn.textContent = dayData.title;
        tabsContainer.appendChild(tabBtn);

        // 生成 Panel 容器
        const panelDiv = document.createElement('div');
        panelDiv.id = `agenda-panel-${dayKey}`;
        panelDiv.className = `day-panel ${isFirst ? 'active' : ''}`;

        dayData.sections.forEach(sec => {
            // 插入章节标题
            const secClone = tplSection.content.cloneNode(true);
            secClone.querySelector('.section-title').textContent = sec.sectionName;
            panelDiv.appendChild(secClone);

            // 插入卡片
            sec.items.forEach(item => {
                const cardClone = tplCard.content.cloneNode(true);

                cardClone.querySelector('.time-val').textContent = item.time;
                cardClone.querySelector('.duration-val').textContent = item.duration || '';

                const titleEl = cardClone.querySelector('.title');
                if (item.tag) {
                    const tagSpan = document.createElement('span');
                    tagSpan.className = 'title-tag';
                    tagSpan.textContent = item.tag + ' ';
                    titleEl.appendChild(tagSpan);
                }
                titleEl.appendChild(document.createTextNode(item.title));

                const qList = cardClone.querySelector('.q-list');
                if (item.questions && item.questions.length > 0) {
                    item.questions.forEach(q => {
                        const li = document.createElement('li');
                        li.textContent = q;
                        qList.appendChild(li);
                    });
                } else {
                    qList.style.display = 'none';
                }

                const speakerContainer = cardClone.querySelector('.speaker-container');
                if (item.speakers && item.speakers.length > 0) {

                    // 核心逻辑：将主持人排到最后
                    const sortedSpeakers = [...item.speakers].sort((a, b) => {
                        return (a.isModerator === true ? 1 : 0) - (b.isModerator === true ? 1 : 0);
                    });

                    sortedSpeakers.forEach(spk => {
                        const spkClone = tplSpeaker.content.cloneNode(true);
                        const speakerDiv = spkClone.querySelector('.speaker');

                        spkClone.querySelector('.spk-name').textContent = spk.name;
                        spkClone.querySelector('.spk-role').textContent = spk.role || '';
                        spkClone.querySelector('.spk-org').textContent = spk.org || '';

                        if (spk.isModerator) {
                            speakerDiv.classList.add('is-moderator');
                            spkClone.querySelector('.mod-badge').style.display = 'inline-block';
                        }

                        if (spk.img) {
                            spkClone.querySelector('.avatar-text').style.display = 'none';
                            const imgEl = spkClone.querySelector('.avatar-img');
                            imgEl.style.display = 'block';
                            imgEl.src = spk.img;
                        }
                        speakerContainer.appendChild(spkClone);
                    });
                } else {
                    speakerContainer.style.display = 'none';
                }

                panelDiv.appendChild(cardClone);
            });
        });

        panelsContainer.appendChild(panelDiv);
        isFirst = false;
    });

    // 2. 绑定 Tab 切换事件
    const tabBtns = rootEl.querySelectorAll('.tab-btn');
    const panels = rootEl.querySelectorAll('.day-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const targetPanel = rootEl.querySelector(`#agenda-panel-${btn.dataset.day}`);
            if (targetPanel) targetPanel.classList.add('active');
        });
    });
});