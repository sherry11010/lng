// ====================== 只在这里修改会场所有内容 ======================
const venueData =
    {
    mainTitle: "Event Venue",
    // subTitle: "MCEC, Melbourne Convention and Exhibition Centre",
    // hallName: "Melbourne Convention and Exhibition Centre",
    address: "",
    descTexts: [
"The ASEAN LNG & GAS Transition Summit 2027 - Thailand Focus (#ALGTS 2027) conference will take place in Thailand on April 27–28, 2027. ","The event venue is to be confirmed, and the official hotel address, together with further logistical details, will be announced at a later date.\n" +
"\n" ,
"We look forward to welcoming you to Thailand and will share updated venue information in due course. Please check back on this page for the latest announcements."    ],
    trafficTitle: "",
        // "How To Get Here",
    trafficList: [
        // "Tram: 96 / 109 / 12 to Stop D16 Convention Centre Place",
        // "Train: Flinders Street Station, 10 mins walk via Southbank Promenade",
        // "Airport: Melbourne Tullamarine Airport, 25 mins by taxi / SkyBus shuttle",
        // "Parking: Secure underground parking available on-site"
    ],
    btnText: "Visit Official Venue Site",
    // 酒店的地址
    btnLink: "https://maps.app.goo.gl/QG7khsiDNyNXNvbr7",
    // 替换你从谷歌复制的embed iframe src
    mapSrc:
"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248057.20375490346!2d100.46830114731672!3d13.724878466953744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x311d6032280d61f3%3A0x10100b25de24820!2sBangkok%2C%20Thailand!5e0!3m2!1sen!2shk!4v1796928607600!5m2!1sen!2shk\" width=\"600\" height=\"450\" style=\"border:0;\" allowfullscreen=\"\" loading=\"lazy\" referrerpolicy=\"strict-origin-when-cross-origin\"\n"};



// 填充顶部标题
document.querySelector(".venue-main-title").textContent = venueData.mainTitle;
document.querySelector(".venue-section-sub").textContent = venueData.subTitle;

// 会场名称+地址
document.querySelector(".venue-info h3").textContent = venueData.hallName;
document.querySelector(".venue-address-text").textContent = venueData.address;

// 填充描述段落（createElement 纯DOM，无字符串拼接）
const descWrap = document.querySelector(".venue-desc");
venueData.descTexts.forEach(text => {
    const p = document.createElement("p");
    p.textContent = text;
    descWrap.appendChild(p);
});

// 交通标题+列表
document.querySelector(".venue-traffic h4").textContent = venueData.trafficTitle;
const trafficUl = document.querySelector(".venue-traffic ul");
venueData.trafficList.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    trafficUl.appendChild(li);
});

// 按钮
const btn = document.querySelector(".venue-btn");
btn.textContent = venueData.btnText;
btn.href = venueData.btnLink;

// 地图iframe地址
document.getElementById("mapIframe").src = venueData.mapSrc;