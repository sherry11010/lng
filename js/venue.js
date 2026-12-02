// ====================== 只在这里修改会场所有内容 ======================
const venueData =
    {
    mainTitle: "Novotel Jakarta Pulo Mas",
    // subTitle: "MCEC, Melbourne Convention and Exhibition Centre",
    // hallName: "Melbourne Convention and Exhibition Centre",
    address: "Address: Jl. Pulomas Selatan No.31, RT.15/RW.7, Kayu Putih, Kec. Pulo Gadung, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13210, Indonesia",
    descTexts: [
"BBB&SAF Indonesia 2026 will be hosted at Novotel Jakarta Pulo Mas, a premier venue strategically located in the heart of Jakarta's business district, offering convenient access for both domestic and international delegates. The summit will take place over two full days, 28-29 October 2026, featuring a dynamic agenda packed with keynote presentations, panel discussions, case study deep-dives, and dedicated networking sessions."
    ],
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
    btnLink: "https://all.accor.com/hotel/C252/index.en.shtml#section-location",
    // 替换你从谷歌复制的embed iframe src
    mapSrc:
"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.582209295953!2d106.87316697565409!3d-6.186624960616779!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f4f03c7685d9%3A0xf865dcec74f88063!2sJl.%20Pulomas%20Selatan%20No.31%2C%20RT.15%2FRW.7%2C%20Kayu%20Putih%2C%20Kec.%20Pulo%20Gadung%2C%20Kota%20Jakarta%20Timur%2C%20Daerah%20Khusus%20Ibukota%20Jakarta%2013210%2C%20Indonesia!5e0!3m2!1sen!2s!4v1782831279449!5m2!1sen!2s\" width=\"600\" height=\"450\" style=\"border:0;\" allowfullscreen=\"\" loading=\"lazy\" referrerpolicy=\"strict-origin-when-cross-origin\n"
};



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