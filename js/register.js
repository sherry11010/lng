// 注册套餐数据源，新增套餐只需要往数组push对象即可
const registrationPackages = [
    {
        topBorderColor: '#5a28c9',
        title: "Premium Delegate",
        price: "$899",
        benefits: [
            "Full summit session access",
            "Speaker panel live Q&A entry",
            "All networking receptions",
            "Printed summit handbook",
            "Digital presentation library download",
            "1 complimentary workshop pass"
        ],
        btnBgColor: '#5a28c9'
    },
    {
        topBorderColor: '#002070',
        title: "Standard Delegate",
        price: "$599",
        benefits: [
            "All main conference sessions",
            "Networking coffee breaks",
            "Digital event materials",
            "Delegate directory access",
            "Exhibition area full access"
        ],
        btnBgColor: '#002070'
    },
    {
        topBorderColor: '#f8cd00',
        title: "Early Bird",
        price: "$399",
        benefits: [
            "Core conference sessions",
            "Exhibition hall entry",
            "Digital delegate badge",
            "Opening reception access"
        ],
        btnBgColor: '#002070'
    },
    {
        topBorderColor: '#b8b8b8',
        title: "Student Pass",
        price: "$199",
        benefits: [
            "Main stage session viewing",
            "Exhibition only access",
            "Digital event agenda",
            "Limited networking slots"
        ],
        btnBgColor: '#002070'
    }
];

// 渲染函数
function renderPackages() {
    const container = document.getElementById('packageContainer');
    container.innerHTML = '';

    registrationPackages.forEach(pkg => {
        // 创建卡片DOM
        const card = document.createElement('div');
        card.className = 'package-card';
        card.style.borderTopColor = pkg.topBorderColor;

        // 拼接内部HTML
        card.innerHTML = `
            <h3 class="package-title">${pkg.title}</h3>
            <div class="package-price">${pkg.price}</div>
            <ul class="benefit-list">
                ${pkg.benefits.map(item => `<li>${item}</li>`).join('')}
            </ul>
            <button class="btn-enquire" style="background-color: ${pkg.btnBgColor}">REGISTER NOW</button>
        `;

        // 按钮点击事件
        const btn = card.querySelector('.btn-enquire');
        btn.addEventListener('click', () => {
            alert(`You selected: ${pkg.title} Package`);
            // 这里可以替换成跳转表单、弹窗逻辑
            // window.location.href = "/register-form?pkg="+pkg.title;
        });

        container.appendChild(card);
    });
}

// 页面加载执行渲染
document.addEventListener('DOMContentLoaded', renderPackages);