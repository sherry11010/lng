// 纯数据数组
const data = {
    tab1: [
"LNG buyers, sellers and traders — PTT, EGAT, Gulf, global suppliers and portfolio players active in Southeast Asian contracting and resale.\n" +
"\n" +
"Energy regulators and policymakers — ERC, EPPO, DEDE, BOI and agencies shaping tariffs, third-party access and Category 9 rules.\n" +
"\n" +
"Power generators and industrial gas users — EGAT, IPPs and EEC data-center developers exposed to LNG cost pass-through and load growth.\n" +
"\n" +
"LNG terminal, storage and shipping operators — receiving-terminal owners, FSRU developers, tank and membrane-storage specialists, and marine logistics providers.\n" +
"\n" +
"EPC contractors and equipment suppliers — modular delivery, liquefaction, regasification, cold-energy and digital-optimization solution providers.\n" +
"\n" +
"Bio-LNG and biomethane producers — feedstock suppliers, upgrading and liquefaction project developers, certification bodies.\n" +
"\n" +
"LNG bunkering and marine fuel stakeholders — port authorities, bunker suppliers, shipowners and fuel-compliance specialists.\n" +
"\n" +
"Financial institutions, legal advisors and consultants — LNG hedging, contract structuring, force majeure and dispute-resolution practitioners.\n" +
"\n" +
"Technology and digital solution providers — cargo tracking, carbon accounting, MRV and digital-twin platforms for LNG operations.\n" +
"\n" +
"International LNG producers and exporters — US, Middle East, Canadian and Southeast Asian suppliers seeking Southeast Asian offtake and partnerships."
    ],
    tab2: [
"This exhibition welcomes organizations across the LNG value chain, including:\n" +
"\n" +
"LNG producers, suppliers and traders — international exporters, portfolio players and regional offtakers.\n" +
"\n" +
"EPC contractors and project developers — modular LNG delivery, liquefaction, regasification and terminal construction.\n" +
"\n" +
"Liquefaction and regasification technology providers — process licensors, heat exchangers, gasifiers and cold-energy solutions.\n" +
"\n" +
"Cryogenic insulation and storage tank specialists — vacuum-insulated piping, membrane tanks, 9%Ni steel storage and tank integrity services.\n" +
"\n" +
"FSRU, LNG shipping and marine logistics operators — vessel owners, conversion yards, reload and bunkering logistics providers.\n" +
"\n" +
"LNG bunkering equipment and service suppliers — bunker vessels, transfer systems, metering and safety equipment.\n" +
"\n" +
"Digital and technology solution providers — digital twins, AI-based optimization, cargo tracking, carbon accounting and MRV platforms.\n" +
"\n" +
"Bio-LNG and biomethane technology providers — biogas upgrading, liquefaction, desulfurization and certification services.\n" +
"\n" +
"Hydrogen co-firing and low-carbon solution providers — combustion equipment, NOx control and CCUS-related services.\n" +
"\n" +
"Legal, financial and consulting firms — LNG contract structuring, hedging, dispute resolution and market advisory.\n" +
"\n" +
"Regulatory and industry bodies — energy agencies, standards organizations and industry associations."
    ]
};

// 填充列表，只循环创建li、赋值文字，无模板、无长字符串拼接
function fillList(ulId, arr) {
    const ul = document.getElementById(ulId);
    ul.innerHTML = "";
    arr.forEach(text => {
        const li = document.createElement('li');
        li.className = 'attend-item';
        li.innerText = text;
        ul.appendChild(li);
    });
}

// 初始化填充
fillList('list1', data.tab1);
fillList('list2', data.tab2);

// 标签切换
const btns = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.tab-panel');
btns.forEach(btn => {
    btn.onclick = () => {
        const target = btn.dataset.tab;
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        panels.forEach(p => p.classList.remove('active'));
        document.getElementById(target).classList.add('active');
    }
});