(()=>{
    const DATA_URL = "./data.json";
    const PAGE_SIZE = 4; // 每页9条 3*3
    const escapeHTML = (v="")=>String(v).replace(/[&<>"']/g,c=>({
        "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
    }[c]));

    const publishedItems = list=>list
        .filter(i=>i.status==="published")
        .sort((a,b)=>{
            // ⚠️ 重点：如果date是文本，不能再用日期比较排序！
            // 如果你不需要按时间排序，直接 return 0；
            // 如果还要排序，你需要json里另外一个时间字段用来排序
            return 0;
        });

    // 改动：直接返回原值，不再解析日期
    const formatDate = val=>{
        return val || "";
    };

    function renderCard(item){
        let imgHtml = "";
        if(item.image?.trim()){
            imgHtml = `<img class="news-card-img" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}" loading="lazy" onerror="this.remove()">`;
        }
        return `
    <article class="news-card">
      ${imgHtml}
      <div class="news-card-body">
        <div>
          <span class="news-card-category">${escapeHTML(item.category||"News")}</span>
          <span class="news-card-date">${escapeHTML(item.date)}</span>
        </div>
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.summary||"")}</p>
        <a class="learn-more" href="article.html?id=${item.id}">Learn More</a>
      </div>
    </article>`;
    }

    async function loadAllNews(){
        const res = await fetch(DATA_URL,{cache:"no-store"});
        if(!res.ok) throw new Error("load fail");
        return publishedItems(await res.json());
    }

    async function renderNews(){
        const grid = document.querySelector("[data-news-grid]");
        const paginationEl = document.querySelector("[data-news-pagination]");
        const search = document.querySelector("[data-news-search]");
        if(!grid || !paginationEl) return;

        let all = await loadAllNews();
        let page = 1;

        const draw = ()=>{
            const term = search ? search.value.trim().toLowerCase() : "";
            const filtered = all.filter(it=>{
                if(!term) return true;
                const text = [it.title,it.summary,it.category,it.source].join(" ").toLowerCase();
                return text.includes(term);
            });
            const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
            page = Math.min(page, totalPages);
            const start = (page-1)*PAGE_SIZE;
            const pageData = filtered.slice(start, start+PAGE_SIZE);

            grid.innerHTML = pageData.length
                ? pageData.map(renderCard).join("")
                : `<div class="empty-tip">No news found.</div>`;

            paginationEl.innerHTML = "";
            if(totalPages <= 1) return;

            const addBtn = (label, targetPage, disabled=false, current=false)=>{
                const b = document.createElement("button");
                b.textContent = label;
                b.disabled = disabled;
                if(current) b.setAttribute("aria-current","page");
                b.onclick = ()=>{
                    page = targetPage;
                    draw();
                    document.getElementById("newsSection").scrollIntoView({behavior:"smooth"});
                };
                paginationEl.appendChild(b);
            };
            addBtn("First", 1, page===1);
            addBtn("‹", page-1, page===1);
            const first = Math.max(1, Math.min(page - 2, totalPages - 4));
            const last = Math.min(totalPages, first + 4);
            for(let n=first;n<=last;n++) addBtn(n, n, false, n===page);
            addBtn("›", page+1, page===totalPages);
            addBtn("Last", totalPages, page===totalPages);
        };

        if(search) search.addEventListener("input", ()=>{page=1;draw();});
        draw();
    }

    document.addEventListener("DOMContentLoaded", renderNews);
})();
