const waterfalls = [
  {
    name: "天使瀑布",
    latin: "Angel Falls",
    region: "南美洲",
    country: "委内瑞拉",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Angel_falls_in_Venezuela_001.JPG?width=900",
    source:
      "https://commons.wikimedia.org/wiki/File:Angel_falls_in_Venezuela_001.JPG",
    description:
      "从奥扬特普伊山顶倾泻而下，水流在抵达谷底前常被风吹散成雾。它以 979 米总落差闻名于世。",
    facts: ["落差 979 m", "圭亚那高原", "雨季更壮观"],
  },
  {
    name: "维多利亚瀑布",
    latin: "Victoria Falls",
    region: "非洲",
    country: "赞比亚 / 津巴布韦",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/VicFalls.jpg?width=900",
    source: "https://commons.wikimedia.org/wiki/File:VicFalls.jpg",
    description:
      "赞比西河在这里跌入狭长峡谷，当地名意为“雷鸣之烟”。水量充沛时，巨大的水雾从远方也清晰可见。",
    facts: ["宽度 1.7 km", "落差 108 m", "世界遗产"],
  },
  {
    name: "尼亚加拉瀑布",
    latin: "Niagara Falls",
    region: "北美洲",
    country: "加拿大 / 美国",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Niagara_Falls.JPG?width=900",
    source: "https://commons.wikimedia.org/wiki/File:Niagara_Falls.JPG",
    description:
      "由马蹄瀑布、美国瀑布和新娘面纱瀑布组成。它并非最高，却以巨大的流量与城市可达性成为最知名的瀑布之一。",
    facts: ["三座瀑布群", "落差 51 m", "全年可访问"],
  },
  {
    name: "塞里雅兰瀑布",
    latin: "Seljalandsfoss",
    region: "欧洲",
    country: "冰岛",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Seljalandsfoss_(1).jpg?width=900",
    source: "https://commons.wikimedia.org/wiki/File:Seljalandsfoss_(1).jpg",
    description:
      "南冰岛平原上的垂直水幕。步道可以绕到瀑布背后，从岩壁内侧看夕阳穿过水流，是它最特别的观赏方式。",
    facts: ["落差 60 m", "可绕行水幕后", "夏季日照长"],
  },
  {
    name: "黄果树瀑布",
    latin: "Huangguoshu Falls",
    region: "亚洲",
    country: "中国",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Huangguoshu_Fall_Classic_View.jpg?width=900",
    source:
      "https://commons.wikimedia.org/wiki/File:Huangguoshu_Fall_Classic_View.jpg",
    description:
      "贵州喀斯特地貌中的代表性瀑布。水帘洞横穿瀑布背后，让人可以从内部感受水声与飞沫。",
    facts: ["落差 77.8 m", "宽度 101 m", "喀斯特地貌"],
  },
  {
    name: "黄金瀑布",
    latin: "Gullfoss",
    region: "欧洲",
    country: "冰岛",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Gullfoss_Waterfall,_Iceland.jpg?width=900",
    source:
      "https://commons.wikimedia.org/wiki/File:Gullfoss_Waterfall,_Iceland.jpg",
    description:
      "赫维塔河以两级跌落进入狭窄峡谷，晴日里水雾常映出彩虹。它也是冰岛黄金圈路线的重要一站。",
    facts: ["两级跌落", "总落差 32 m", "黄金圈路线"],
  },
  {
    name: "优胜美地瀑布",
    latin: "Yosemite Falls",
    region: "北美洲",
    country: "美国",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Yosemite_Falls,_10-2014.jpg?width=900",
    source:
      "https://commons.wikimedia.org/wiki/File:Yosemite_Falls,_10-2014.jpg",
    description:
      "花岗岩峡谷中的三级瀑布，总高度 739 米。春季融雪带来最充沛的水量，夏末水流则可能明显减弱。",
    facts: ["总高 739 m", "三级瀑布", "春季水量最大"],
  },
  {
    name: "德天跨国瀑布",
    latin: "Detian Falls",
    region: "亚洲",
    country: "中国 / 越南",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Ban_Gioc_-_Detian_Falls2.jpg?width=900",
    source:
      "https://commons.wikimedia.org/wiki/File:Ban_Gioc_-_Detian_Falls2.jpg",
    description:
      "归春河流经中越边境，在层层喀斯特山峰前铺开多级水幕。稻田、竹林与瀑布共同组成温润的南方景致。",
    facts: ["跨国瀑布", "多级跌落", "喀斯特峰林"],
  },
];

const grid = document.querySelector("#waterfall-grid");
const filters = document.querySelectorAll(".filter");
const dialog = document.querySelector("#detail-dialog");
const closeDialog = document.querySelector(".dialog-close");

function renderWaterfalls(region = "全部") {
  const visibleWaterfalls =
    region === "全部"
      ? waterfalls
      : waterfalls.filter((waterfall) => waterfall.region === region);

  grid.innerHTML = visibleWaterfalls
    .map(
      (waterfall, index) => `
        <article class="waterfall-card" data-name="${waterfall.name}" tabindex="0" role="button" aria-label="查看${waterfall.name}详情">
          <div class="card-image">
            <img src="${waterfall.image}" alt="${waterfall.name}景观" loading="lazy" />
          </div>
          <div class="card-copy">
            <div class="card-meta">
              <span>${waterfall.region} · ${waterfall.country}</span>
              <span>${String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3>${waterfall.name}</h3>
            <p>${waterfall.latin}</p>
          </div>
        </article>
      `,
    )
    .join("");
}

function showDetails(name) {
  const waterfall = waterfalls.find((item) => item.name === name);
  if (!waterfall) return;

  document.querySelector("#dialog-image").src = waterfall.image;
  document.querySelector("#dialog-image").alt = `${waterfall.name}景观`;
  document.querySelector("#dialog-region").textContent =
    `${waterfall.region} · ${waterfall.country}`;
  document.querySelector("#dialog-name").textContent = waterfall.name;
  document.querySelector("#dialog-latin").textContent = waterfall.latin;
  document.querySelector("#dialog-description").textContent =
    waterfall.description;
  document.querySelector("#dialog-source").href = waterfall.source;
  document.querySelector("#dialog-facts").innerHTML = waterfall.facts
    .map((fact, index) => `<div><span>0${index + 1}</span><strong>${fact}</strong></div>`)
    .join("");

  dialog.showModal();
}

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");
    renderWaterfalls(filter.dataset.region);
  });
});

grid.addEventListener("click", (event) => {
  const card = event.target.closest(".waterfall-card");
  if (card) showDetails(card.dataset.name);
});

grid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".waterfall-card");
  if (card) showDetails(card.dataset.name);
});

closeDialog.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

renderWaterfalls();
