import "./style.css";

const DRINKS = [
  {
    name: "暮色招牌厚奶",
    category: "milk-tea",
    categoryLabel: "厚奶茶",
    symbol: "厚",
    desc: "阿薩姆紅茶搭配雙倍小農鮮乳，茶韻與奶香完美平衡。",
    price: "中 $55 / 大 $65",
    recommend: "推薦：微糖／少冰",
    gradient: "linear-gradient(135deg, #b8916b, #6f4a2e)",
  },
  {
    name: "琥珀鐵觀音拿鐵",
    category: "milk-tea",
    categoryLabel: "厚奶茶",
    symbol: "琥",
    desc: "中焙火鐵觀音帶出堅果焙香，入喉溫潤滑順。",
    price: "中 $60 / 大 $70",
    recommend: "推薦：微糖／去冰",
    gradient: "linear-gradient(135deg, #c6a27e, #5e3c24)",
  },
  {
    name: "焙火烏龍鮮奶茶",
    category: "milk-tea",
    categoryLabel: "厚奶茶",
    symbol: "烏",
    desc: "炭焙烏龍的厚實茶感，搭配鮮乳呈現大人系奶茶。",
    price: "中 $60 / 大 $70",
    recommend: "推薦：無糖／少冰",
    gradient: "linear-gradient(135deg, #9c7a58, #4b3222)",
  },
  {
    name: "手炒黑糖珍珠厚奶",
    category: "brown-sugar",
    categoryLabel: "黑糖",
    symbol: "珍",
    desc: "每日慢炒黑糖裹滿Q彈珍珠，經典必點招牌。",
    price: "中 $65 / 大 $75",
    recommend: "推薦：半糖／少冰",
    gradient: "linear-gradient(135deg, #6b3e26, #2c1e18)",
  },
  {
    name: "黑糖焙茶歐蕾",
    category: "brown-sugar",
    categoryLabel: "黑糖",
    symbol: "焙",
    desc: "深焙茶香與焦糖黑糖融合，尾韻帶淡雅木質香氣。",
    price: "中 $65 / 大 $75",
    recommend: "推薦：微糖／去冰",
    gradient: "linear-gradient(135deg, #7f4f2f, #2e1d16)",
  },
  {
    name: "黑糖薑香暖奶",
    category: "brown-sugar",
    categoryLabel: "黑糖",
    symbol: "暖",
    desc: "老薑慢熬出溫和辛香，佐以黑糖鮮乳，微涼夜晚首選。",
    price: "中 $65 / 大 $75",
    recommend: "推薦：半糖／熱飲",
    gradient: "linear-gradient(135deg, #8e5a36, #3a2419)",
  },
  {
    name: "暮韻紅玉紅茶",
    category: "tea",
    categoryLabel: "原茶",
    symbol: "紅",
    desc: "台茶 18 號散發天然肉桂與薄荷清香，甘醇不澀。",
    price: "中 $40 / 大 $50",
    recommend: "推薦：無糖／微冰",
    gradient: "linear-gradient(135deg, #9b4f32, #4d2217)",
  },
  {
    name: "炭焙凍頂烏龍",
    category: "tea",
    categoryLabel: "原茶",
    symbol: "炭",
    desc: "古法炭焙工藝，茶湯金黃透亮，回甘持久。",
    price: "中 $40 / 大 $50",
    recommend: "推薦：無糖／去冰",
    gradient: "linear-gradient(135deg, #a8834d, #4f3a1f)",
  },
];

const menuGrid = document.getElementById("menuGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

function renderDrinks(category = "all") {
  const list =
    category === "all"
      ? DRINKS
      : DRINKS.filter((drink) => drink.category === category);

  menuGrid.innerHTML = list
    .map(
      (drink) => `
      <article class="drink-card">
        <div class="drink-visual" style="background: ${drink.gradient}">
          <span class="drink-visual-dot" aria-hidden="true">${drink.symbol}</span>
        </div>
        <div class="drink-body">
          <div class="drink-top">
            <h3>${drink.name}</h3>
            <span class="drink-cat">${drink.categoryLabel}</span>
          </div>
          <p class="drink-desc">${drink.desc}</p>
          <div class="drink-meta">
            <span class="drink-price">${drink.price}</span>
            <span class="drink-rec">${drink.recommend}</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderDrinks(btn.dataset.category);
  });
});

menuToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

renderDrinks("all");

const claimBtn = document.getElementById("claimBtn");
const codeBox = document.getElementById("codeBox");
const copyCodeBtn = document.getElementById("copyCodeBtn");
const discountCode = document.getElementById("discountCode");
const copyStatus = document.getElementById("copyStatus");

claimBtn?.addEventListener("click", () => {
  claimBtn.hidden = true;
  codeBox.hidden = false;
});

copyCodeBtn?.addEventListener("click", async () => {
  const code = discountCode?.textContent?.trim() ?? "";
  try {
    await navigator.clipboard.writeText(code);
    copyStatus.textContent = "已複製折扣碼：" + code;
  } catch {
    copyStatus.textContent = "請手動選取並複製：" + code;
  }
});
