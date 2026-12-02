// 纯数据源，所有配置集中在此
const sponsorPackageData = [
    {
        cardClass: "card-visionary",
        btnClass: "btn-visionary",
        title: "Presentation Sponsors",
        priceText: "",
        benefits: [
            "Prime Logo Positioning",
            "Keynote Speaking Slot",
            "Premium Exhibition Booth",
            "Limited Complimentary Passes",
            "Media Partnership & Online Marketing"
        ],
        link: "mailto:sherry.shi007@gmail.com"
    },
    {
        cardClass: "card-platinum",
        btnClass: "btn-platinum",
        title: "Booth Exhibitors",
        priceText: "",
        benefits: [
            "Premium Logo Placement",
            "Mini/Standard Exhibition Booths",
            "Limited Complimentary Passes",
            "Media Partnership & Online Marketing"
        ],
        link: "mailto:sherry.shi007@gmail.com"
    },
    {
        cardClass: "card-gold",
        btnClass: "btn-gold",
        title: "Delegate",
        priceText: "",
        benefits: [
            "Access to Conference Session",
            "Presentation Materials & Lunch Buffet",
            "Logo Placement in Conference Booklet.",
        ],
        link: "mailto:sherry.shi007@gmail.com"
    }
];

const packageWrap = document.getElementById('packageWrap');

// 单卡片构建函数：完全createElement逐层生成DOM
function createPackageCard(item) {
    // 外层卡片div
    const cardDiv = document.createElement('div');
    cardDiv.className = `package-card ${item.cardClass}`;

    // 标题h4
    const titleH4 = document.createElement('h4');
    titleH4.className = 'card-title';
    titleH4.textContent = item.title;
    cardDiv.appendChild(titleH4);

    // 价格块
    const priceDiv = document.createElement('div');
    priceDiv.className = 'card-price';
    priceDiv.textContent = item.priceText;
    cardDiv.appendChild(priceDiv);

    // 权益ul列表
    const ul = document.createElement('ul');
    ul.className = 'benefit-list';
    item.benefits.forEach(benefitText => {
        const li = document.createElement('li');
        li.textContent = benefitText;
        ul.appendChild(li);
    });
    cardDiv.appendChild(ul);

    // 按钮a链接
    const btnA = document.createElement('a');
    btnA.className = `enquire-btn ${item.btnClass}`;
    btnA.href = item.link;
    btnA.textContent = 'ENQUIRE NOW';
    cardDiv.appendChild(btnA);

    return cardDiv;
}

// 批量渲染全部套餐卡片
function renderAllPackages() {
    packageWrap.innerHTML = '';
    sponsorPackageData.forEach(dataItem => {
        const cardEl = createPackageCard(dataItem);
        packageWrap.appendChild(cardEl);
    });
}

// 页面加载自动渲染
renderAllPackages();