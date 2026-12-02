
// 1、所有日程数据全部存在JS数组里
const agendaData =
    [
        {
            dayKey: 'day1',
            dayName: 'Day 1 - Biomass & Biochar',
            list: [
                {
                    avatar: '',
                    time: '09:00 - 09:20',
                    title: 'Building Sustainable Bioenergy Ecosystem: Co-firing implementation at Steam power Plant, Gas Powerplant, and DeDieselization in Indonesia',
                    // speaker: 'Mr. Hokkop Situngkir, Director of Biomass, PT PLN Energi Primer Indonesia',
                    tagText: '20mins',
                    tagClass: ''
                },
                {
                    avatar: '',
                    time: '09:20-09:40',
                    title: "Unlocking Southeast Asia's Biochar Potential: A Global Carbon Buyer's Perspective",
                    // speaker: 'Google',
                    tagText: '20mins',
                    // tagClass: 'green'
                },
                {
                    avatar: '',
                    time: '09:40-10:00',
                    title: "Pyrolysis & Gasification Technology Sharing: Turning Indonesia's Agricultural Residues into Power, Biochar, and Carbon Credits",
                    // speaker: 'Technical Experts',
                    tagText: '20mins',
                    tagClass: ''
                },
                {
                    avatar: '',
                    time: '10:00-10:20',
                    title: 'Harnessing Biogas and Biochar for Carbon Credit Opportunities in Indonesia',
                    // speaker: "Mr. Edwin Hartanto, Head of Carbon Trading Development and New Initiatives, Indonesia Carbon Exchange (IDXCarbon)",
                    tagText: '20mins',
                    tagClass: ''


                },
                {
                    type: 'coffee',          // 标记类型：分割线
                    text: 'Coffee Break & Networking (10:20-10:50)'  // 显示的文字
                }
                , {
                    avatar: '',
                    time: '10:50-11:10',
                    title: "Bamboo Gasification & Biochar: Clean Power Indonesia's Community-Led Circular Energy Model",
                    // speaker: "Clean Power Indonesia (CPI)",
                    tagText: '20mins',
                    tagClass: ''
                }
                , {
                    avatar: '',
                    time: '11:10-11:30',
                    title: "Circular Economy Model on Pulping Wastewater & Sludge Valorization: Lessons from OKI Pulp & Paper Mills",
                    // speaker: "OKI Pulp & Paper Mills",
                    tagText: '20mins',
                    tagClass: ''
                }

                , {
                    avatar: '',
                    time: '11:45-12:00',
                    title: "Localizing Global Decarbonization Through Bioenergy: Lessons from Heineken, a Multinational Beverage Company",
                    // speaker: "PT Multi Bintang Indonesia Tbk (Heineken Indonesia)",
                    tagText: '15mins',
                    tagClass: ''
                }

                , {
                    avatar: '',
                    time: '12:00-12:45',
                    title: "Panel Discussion on Unlocking Indonesia’s Agricultural Waste for Biochar, Carbon & Clean Energy",
                    // Moderator: "TBC",
                    tagText: '45mins',
                    tagClass: ''
                },

                {
                    type: 'coffee',          // 午休
                    text: 'Business Luncheon(12:30 -14:00)'  // 显示的文字
                }

                , {
                    avatar: '',
                    time: '14:00-14:20',
                    title: 'Sponsor Available',
                    // speaker: "Dr. Ichsan Maulana, Chairman of Indonesian Biomass Energy Cooperative, Vice Chairman of Indonesian Biomass Energy Society",
                    tagText: '20mins',
                    tagClass: ''
                }
                , {
                    avatar: '',
                    time: '14:20-14:40',
                    title: 'Technology Sharing on High Efficiency Pellet Plants',
                    speaker: '',
                    tagText: '20mins',
                    tagClass: ''
                }
                , {
                    avatar: '',
                    time: '14:40-15:00',
                    title: 'Japan End User’s Perspective on Fuel Procurement',
                    // speaker: 'RENOVA',
                    tagText: '20mins',
                    tagClass: ''
                },    {
                    type: 'coffee',          // 午休
                    text: 'Coffee Break & Networking(15:00-15:30)'  // 显示的文字
                }
                , {
                    avatar: '',
                    time: '15:30-15:50',
                    title: "Korea Buyer's Specifications and Quality Requirements",
                    // speaker: 'Fuel Development Team (Procurement Dept), Korea South-East Power Co., Ltd (KOEN)',
                    tagText: '20mins',
                    tagClass: ''
                }
                , {
                    avatar: '',
                    time: '15:50-16:10',
                    title: "From EFB to Pellets: Processing Indonesia's Palm Waste",
                    speaker: '',
                    tagText: '20mins',
                    tagClass: ''
                }
                , {
                    avatar: '',
                    time: '16:10-16:30',
                    title: "From PKS & EFB to Verified Carbon Value: Indonesia’s Biomass Exports, Certification (SURE/GGL), and Biochar Credit Pathways",
                    // speaker: 'G7',
                    tagText: '20mins',
                    tagClass: ''
                }
                , {
                    avatar: '',
                    time: '16:30-17:10',
                    title: "Panel Discussion on Scaling Up Indonesia’s Biomass Exports: Can Indonesia Become Asia’s Biopower Hub?",
                    // Moderator: 'TBC',
                    tagText: '40mins',
                    tagClass: ''
                },
                {
                    type: 'coffee',          // 午休
                    text: '17: 10 End of Day 1 Conference'  // 显示的文字
                }
            ]
        }

        ,



        {
            dayKey: 'day2',
            dayName: 'Day 2 - SAF',
            list: [
                {
                    avatar: '',
                    time: '09:00 - 09:20',
                    title: 'Indonesia’s SAF Roadmap',
                    // speaker: 'Mr. Edi Wibowo, Bioenergy Director, Ministry of Energy and Mineral Resources (KESDM)',
                    tagText: '20mins',
                    tagClass: ''
                },
                {
                    avatar: '',
                    time: '09:20-09:40',
                    title: "Beyond Returns: Danantara's Strategic Mandate in Securing Indonesia's Energy Independence Through SAF",
                    // speaker: 'Danantara',
                    tagText: '20mins',
                    tagClass: ''
                },
                {
                    avatar: '',
                    time: '09:40-10:30',
                    title: "Panel Discussion: Policy Pathways and Commercial Readiness for Indonesia's SAF Rollout",
                    Moderator: '',
                    tagText: '20mins',
                    tagClass: ''
                },
                {
                    type: 'coffee',          // 标记类型：分割线
                    text: 'Morning Networking & Visiting Exhibition(10:30-11:00)'  // 显示的文字
                },
                {
                    avatar: '',
                    time: '11:00-11:20',
                    title: "Unlocking Indonesia's Palm-Based Feedstock for SAF Production with HEFA techonology",
                    speaker: "",
                    tagText: '20mins',
                    tagClass: ''
                },
                {
                    avatar: '',
                    time: '11:20-11:40',
                    title: "Pelita Air's SAF Pilot Trip – From Launch to Lessons Learned",
                    // speaker: "Pelita Air",
                    tagText: '20mins',
                    tagClass: ''
                }
                , {
                    avatar: '',
                    time: '11:40-12:00',
                    title: "From Pilot to Scale - Production Roadmap",
                    // speaker: "Pertamina",
                    tagText: '20mins',
                    tagClass: ''
                }

                , {
                    avatar: '',
                    time: '12:00-12:20',
                    title: "Procurement Strategies: Opinions from Airline",
                    speaker: "",
                    tagText: '20mins',
                    tagClass: ''
                }
                ,

                {
                    type: 'coffee',          // 午休
                    text: ' Business Luncheon(12:20 - 13:30)'  // 显示的文字
                }

                , {
                    avatar: '',
                    time: '13:30-13:50',
                    title: "Financing SAF Projects in Indonesia",
                    // Speaker: "TBC",
                    tagText: '20mins',
                    tagClass: ''
                },
                {
                    avatar: '',
                    time: '13:50-14:10',
                    title: 'Indonesia’s Feedstock Landscape: UCO Logistics Challenges and Resilience in Archipelago Indonesia',
                    speaker: "",
                    tagText: '20mins',
                    tagClass: ''
                }
                , {
                    avatar: '',
                    time: '14:10-15:00',
                    title: 'Panel Discussion: From Feedstock to Flight: Technology Pathways and Project Development for Indonesian SAF',
                    Moderator: '',
                    tagText: '50mins',
                    tagClass: ''
                }
                ,
                {
                    type: 'coffee',          // 午休
                    text: ' Afternoon Networking & Exhibition Visiting(15:00-15:30)'  // 显示的文字
                }

                , {
                    avatar: '',
                    time: '15:30-15:50',
                    title: 'The Future of SAF – A Technology Deep Dive into AtJ, FT, and PtL',
                    speaker: '',
                    tagText: '20mins',
                    tagClass: ''
                },
                {
                    avatar: '',
                    time: '15:50-16:10',
                    title: "Assessing Indonesia’s Agricultural Biomass Feedstocks for SAF Production",
                    speaker: '',
                    tagText: '20mins',
                    tagClass: ''
                }
                , {
                    avatar: '',
                    time: '16:10-16:30',
                    title: "Sustainability & Certification",
                    speaker: '',
                    tagText: '20mins',
                    tagClass: ''
                }
                , {
                    avatar: '',
                    time: '16:30-16:50',
                    title: "Pathways for Development of SAF from POME",
                    speaker: '',
                    tagText: '20mins',
                    tagClass: ''
                },
                {
                    type: 'coffee',          // 午休
                    text: '16: 50 End of Day 2 Conference'  // 显示的文字
                }
            ]
        }

        ,







    ];



// 2、渲染标签
function renderTabs(){
    const tabWrap = document.getElementById('tabWrap');
    let tabHtml = '';
    agendaData.forEach((item,index)=>{
        tabHtml += `<div class="tab-item ${index===0?'active':''}" data-tab="${item.dayKey}">${item.dayName}</div>`;
    });
    tabWrap.innerHTML = tabHtml;
}

// 3、渲染日程内容区块
function renderContents(){
    const contentWrap = document.getElementById('contentWrap');
    let contentHtml = '';
    agendaData.forEach((dayItem,idx)=>{



        let listHtml = '';
        dayItem.list.forEach(row=>{

            // ===================== 判断是普通日程还是分割线 =====================
            if (row.type === 'coffee') {
                // ✅ Coffee Break 分割线
                listHtml += `
                    <li class="coffee-break-item">
                        <div class="coffee-break-line"></div>
                        <div class="coffee-break-text">${row.text}</div>
                        <div class="coffee-break-line"></div>
                    </li>
                    `;
            }else {
                // ✅ 普通日程项
                let roleLabel, roleValue;

                if (row.moderator && row.moderator.trim()) {
                    roleLabel = 'Moderator';
                    roleValue = row.moderator;
                } else if (row.brief && row.brief.trim()){
                    roleLabel = 'Brief';
                    roleValue = row.brief;

                } else {
                    roleLabel = 'Speaker';
                    roleValue = row.speaker || '';
                }

                let roleLabelSnippet = '';
                // 判断：去除首尾空格后非空才赋值HTML
                if (roleValue.trim() !== '') {
                    roleLabelSnippet = `
        <div class="roleLabel">
            <p>${roleLabel}: <span>${roleValue}</span></p> 
        </div>
    `;
                }
                // 判断头像是否为空，生成style样式
                const avatarHideStyle = row.avatar?.trim() === '' ? 'style="visibility: hidden;"' : '';


                listHtml += `
                    <li class="agenda-item">
                     <!-- 为空时自动带上 visibility:hidden 样式 -->
                        <div class="speaker-avatar" >
                            <img src="${row.avatar}" alt="Speaker" ${avatarHideStyle}>
                        </div>

                        <div class="agenda-time">${row.time}</div>
                        <div class="agenda-info">
                            <h4>${row.title}</h4> 
                             ${roleLabelSnippet}             
                        </div>
                        <div class="agenda-tag">
                            <span class="tag ${row.tagClass}">${row.tagText}</span>
                        </div>
                    </li>
                    `;


            }




        });
        contentHtml += `
            <div class="agenda-content ${idx===0?'active':''}" id="${dayItem.dayKey}">
                <ul class="agenda-list">
                    ${listHtml}
                </ul>
            </div>
        `;
    });
    contentWrap.innerHTML = contentHtml;
}

// 4、绑定切换事件
function bindTabSwitch(){
    const tabItems = document.querySelectorAll('.tab-item');
    const agendaContents = document.querySelectorAll('.agenda-content');
    tabItems.forEach(tab => {
        tab.addEventListener('click', function () {
            tabItems.forEach(item => item.classList.remove('active'));
            this.classList.add('active');
            const targetTab = this.getAttribute('data-tab');
            agendaContents.forEach(content => content.classList.remove('active'));
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// 初始化执行
renderTabs();
renderContents();
bindTabSwitch();

