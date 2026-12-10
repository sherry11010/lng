// 纯数据数组
const data = {
    tab1: [
        "Government Regulators, Policymakers & Energy Ministries",
        "Gas Producers, E&P Operators & National Oil Companies",
        "LNG Terminal Operators, FSRU Owners & Regasification Facilities",
        "Gas Producers, E&P Operators & National Oil Companies",
        "LNG Traders, Marketers, Shippers & Commodity Trading Houses",
        "Gas Utilities, Power Generators & Industrial End-Users",
        "LNG Shipping Companies, Fleet Operators & Port Authorities",
        "Investors, Financiers, Banks & Infrastructure Funds",
        "EPC Contractors, Engineering Consultants & Project Developers",
        "Technology Providers, Equipment Manufacturers & Service Companies",
        "Researchers, Academics, Analysts & Industry Associations",
        "Procurement, Legal & Business Development Professionals",
        "CNG Operators, Compressed Gas Fleet & Refuelling Station Owners",
        "Biogas & Biomethane Producers & Organic Feedstock Owners",
        "Hydrogen Producers, Refiners, Fuel Cell & Mobility Stakeholders",
        "Municipal Gas Utilities, City Gas Distribution & Regulators",
        "Power Traders, Energy Analysts & Market Consultants",
        "Industrial Gas Buyers: Steel, Cement, Glass, Ceramics & Manufacturing"

   ],
    tab2: [
        "Liquefaction & Regasification Technology Providers",
        "Gas Compressors, Pumps, Blowers & Expanders",
        "Cryogenic Equipment, Storage Tanks & Gas Holders",
        "LNG Carriers, Bunkering Vessels & Marine Equipment",
        "Pipeline Systems, Valves, Fittings & Flow Control",
        "Gas Processing, Sweetening & Purification Systems",
        "Gas Analyzers, Metering & Monitoring Instrumentation",
        "EPC Contractors & Project Management Services",
        "Digitalisation, Automation & Control Systems",
        "Gas Turbines, Engines, CHP & Microturbine Systems",
        "CNG Compressors, Dispensers & Refuelling Station Systems",
        "Bio-LNG, Biomethane & Hydrogen Technologies"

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