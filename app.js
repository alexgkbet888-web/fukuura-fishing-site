const data = window.FUKUURA_SITE;
const pageId = document.body.dataset.page || "home";

function html(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function percentNumber(value) {
  const n = parseInt(String(value).replace("%", ""), 10);
  return Number.isFinite(n) ? n : 0;
}

function setHeader() {
  const brandTitle = document.querySelector("[data-brand-title]");
  const brandSub = document.querySelector("[data-brand-subtitle]");
  const nav = document.querySelector("[data-nav]");
  if (brandTitle) brandTitle.textContent = data.shared.title;
  if (brandSub) brandSub.textContent = data.shared.subtitle;
  if (!nav) return;
  nav.innerHTML = data.nav.map(item => (
    `<a class="${item.id === pageId ? "is-active" : ""}" href="${html(item.href)}">${html(item.label)}</a>`
  )).join("");
}

function renderWeightBoard(page) {
  return `
    <div class="weight-board">
      <h3>影响收获权重排序</h3>
      ${page.weights.map(([label, value]) => `
        <div class="weight-row">
          <span>${html(label)}</span>
          <strong style="--w:${percentNumber(value)}%"><span class="weight-value">${html(value)}</span></strong>
        </div>
      `).join("")}
    </div>
  `;
}

function renderNotes(notes = []) {
  if (!notes.length) return "";
  return `
    <div class="notice-grid info-grid">
      ${notes.map(([title, text]) => `
        <article class="notice">
          <h3>${html(title)}</h3>
          <p>${html(text)}</p>
        </article>
      `).join("")}
    </div>
  `;
}

function renderSources(ids = []) {
  const selected = ids.length
    ? data.sources.filter(source => ids.includes(source.id) || source.id === "local-handoff")
    : data.sources;
  if (!selected.length) return "";
  return `
    <section class="source-section" aria-label="资料依据">
      <div class="section-head slim-head">
        <p class="eyebrow">资料依据</p>
        <h2>规格和安全提示已按来源校正</h2>
        <p>${html(data.shared.publishNote)}</p>
      </div>
      <div class="source-grid">
        ${selected.map(source => `
          <a class="source-card" href="${html(source.url)}" target="${source.url.startsWith("http") ? "_blank" : "_self"}" rel="noreferrer">
            <strong>${html(source.title)}</strong>
            <span>${html(source.note)}</span>
          </a>
        `).join("")}
      </div>
    </section>
  `;
}

const verifiedFish = [
  ["黑鲷", "近岸/堤脚", "阿波、沉底", "南极虾、青虫、岩虫"],
  ["海鲈", "潮线/夜间", "阿波、路亚", "小虾、鱼肉条、米诺、VIB"],
  ["竹荚/小鲭", "表中层回游", "阿波、撒饵", "南极虾、鱼皮钩、小型亮片"],
  ["太刀鱼", "夜间中下层", "夜钓、路亚、天亚", "鱼肉条、鱿鱼条、夜光铁板"],
  ["根鱼", "堤脚/石缝", "近投沉底、SLJ", "岩虫、小虾、鱼肉条、VIB"],
  ["沙钻/虾虎", "沙泥底", "远投沉底、小物船钓", "青虫、岩虫、贝肉"]
];

const verifiedGear = [
  ["竿", "岸钓 8.6-10.6ft 或矶竿 1-2号；船钓 1.8-2.4m。"],
  ["轮", "岸路亚 3000-5000；远投/青物 5000 级；船钓按船宿。"],
  ["主线", "路亚 PE1.0-2.5；阿波尼龙 2-4号或 PE0.8-1.2。"],
  ["前导/子线", "路亚 20-35lb；沉底 12-40lb；阿波子线 1.2-3号。"],
  ["铅/咬铅", "沉底 3-40g；阿波用 G7-1号咬铅少量分散。"],
  ["安全", "救生衣、防滑鞋、头灯、鱼夹、剪线工具。"]
];

function renderTargetFishBoard(extraClass = "") {
  return `
    <div class="verified-board fish-board ${extraClass}">
      <div class="verified-board-head">
        <strong>常见目标鱼校正版</strong>
        <span>鱼层、钓法、饵料一眼看懂</span>
      </div>
      <div class="fish-grid">
        ${verifiedFish.map(([name, layer, method, bait]) => `
          <div class="fish-tile">
            <b>${html(name)}</b>
            <span>${html(layer)}</span>
            <em>${html(method)}</em>
            <small>${html(bait)}</small>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderGearBoard(extraClass = "") {
  return `
    <div class="verified-board gear-board ${extraClass}">
      <div class="verified-board-head">
        <strong>装备参数校正版</strong>
        <span>按钓法边界拆开，不混用</span>
      </div>
      <div class="gear-list">
        ${verifiedGear.map(([label, value]) => `<p><b>${html(label)}</b><span>${html(value)}</span></p>`).join("")}
      </div>
    </div>
  `;
}

function renderSpecs(specs = []) {
  if (!specs.length) return "";
  return `
    <dl class="spec-list">
      ${specs.map(([label, value]) => `<dt>${html(label)}</dt><dd>${html(value)}</dd>`).join("")}
    </dl>
  `;
}

function renderPriority(priority = []) {
  if (!priority.length) return "";
  return `
    <ol class="card-priority">
      ${priority.map(step => `<li>${html(step)}</li>`).join("")}
    </ol>
  `;
}

function renderRigDiagram(diagram) {
  if (!diagram?.steps?.length) return "";
  return `
    <div class="rig-diagram" data-kind="${html(diagram.kind || "general")}" role="img" aria-label="${html(diagram.title || "钓组细节图")}">
      <div class="rig-diagram-head">
        <strong>${html(diagram.title || "钓组细节图")}</strong>
        ${diagram.subtitle ? `<span>${html(diagram.subtitle)}</span>` : ""}
      </div>
      <div class="rig-track" style="--count:${diagram.steps.length}">
        ${diagram.steps.map((step, stepIndex) => `
          <div class="rig-node ${/咬铅|配重|潮受|水中/.test(step.label) ? "is-sinker" : ""}">
            <span class="rig-index">${String(stepIndex + 1).padStart(2, "0")}</span>
            <b>${html(step.label)}</b>
            <small>${html(step.detail)}</small>
          </div>
        `).join("")}
      </div>
      ${diagram.callouts?.length ? `
        <div class="rig-callouts">
          ${diagram.callouts.map(item => `<span>${html(item)}</span>`).join("")}
        </div>
      ` : ""}
    </div>
  `;
}

function renderTable(card, index) {
  if (!card.table) return "";
  const headers = card.tableHeaders || ["项目", "规格", "水层", "动作", "目标"];
  return `
    <div class="table-wrap detail-panel" id="detail-${pageId}-${index}" hidden>
      <table>
        <thead><tr>${headers.map(header => `<th>${html(header)}</th>`).join("")}</tr></thead>
        <tbody>
          ${card.table.map(row => `<tr>${row.map(cell => `<td>${html(cell)}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function cardSearchText(card) {
  return [
    card.title,
    card.tag,
    card.text,
    ...(card.filters || []),
    ...(card.priority || []),
    card.diagram?.title,
    card.diagram?.subtitle,
    ...(card.diagram?.steps || []).flatMap(step => [step.label, step.detail]),
    ...(card.diagram?.callouts || []),
    ...(card.specs || []).flat(),
    ...(card.tableHeaders || []),
    ...(card.table || []).flat()
  ].join(" ").toLowerCase();
}

function allMethodCards() {
  return Object.values(data.pages).flatMap(page => page.cards || []);
}

function findMethodCardForGallery(item) {
  const aliases = {
    "夜钓电子漂": "夜钓情况"
  };
  const alias = aliases[item.title];
  if (alias) {
    const matched = allMethodCards().find(card => card.title.includes(alias));
    if (matched) return matched;
  }
  const title = item.title.replace(/图|钓组|详解/g, "");
  return allMethodCards().find(card => {
    const cardTitle = card.title.replace(/图|钓组|详解/g, "");
    return cardTitle.includes(title) || title.includes(cardTitle);
  });
}

function renderGalleryArchiveCard(item) {
  const notes = {
    "阿波组合": "组合旧图只作资料存档；阿波实用线组请看 5 张校正版阿波结构图。",
    "阿波实战": "实战旧图只作资料存档；现场操作以校正版线组和权重顺序为准。",
    "订单参考 1": "订单截图只作购买核对，不作为公开钓组图。",
    "订单参考 2": "订单截图只作购买核对，不作为公开钓组图。"
  };
  return `
    <div class="archive-visual">
      <strong>${html(item.title)}</strong>
      <p>${html(notes[item.title] || "原始图片保留为参考，不作为校正版主图。")}</p>
      <button class="reference-poster" data-full="${html(item.image)}" type="button">
        <strong>打开原始参考图</strong>
        <span>校正版页面优先使用网页生成图形，避免旧图错位。</span>
      </button>
    </div>
  `;
}

function renderGalleryVisual(item) {
  const method = findMethodCardForGallery(item);
  if (method?.diagram) {
    return `
      ${renderRigDiagram(method.diagram)}
      <button class="reference-poster" data-full="${html(item.image)}" type="button">
        <strong>原始参考海报</strong>
        <span>点击放大对照；主图以校正版线组图为准。</span>
      </button>
    `;
  }
  if (item.title.includes("目标鱼")) return renderTargetFishBoard("gallery-board");
  if (item.title.includes("装备")) return renderGearBoard("gallery-board");
  return renderGalleryArchiveCard(item);
}

function renderCard(card, index) {
  const search = html(cardSearchText(card));
  const visual = card.diagram
    ? `
      <div class="method-visual">
        ${renderRigDiagram(card.diagram)}
        <button class="reference-poster" data-full="${html(card.image)}" type="button" aria-label="打开 ${html(card.title)} 原始参考海报">
          <strong>原始参考海报</strong>
          <span>如需对照旧图，点这里放大查看；页面主图以本矢量线组图为准。</span>
        </button>
      </div>
    `
    : `
      <div class="method-visual">
        ${renderGalleryArchiveCard({ title: card.title, image: card.image })}
      </div>
    `;
  return `
    <article class="method-card dynamic-card" data-filters="${html((card.filters || []).join(","))}" data-search="${search}">
      <div class="method-copy">
        <p class="method-tag">${html(card.tag)}</p>
        <h3>${html(card.title)}</h3>
        <p>${html(card.text)}</p>
        ${renderPriority(card.priority)}
        ${renderSpecs(card.specs)}
        <div class="method-actions">
          ${card.table ? `<button class="detail-toggle" type="button" data-detail="detail-${pageId}-${index}">展开参数表</button>` : ""}
          <button class="text-link image-open" type="button" data-full="${html(card.image)}">放大参考海报</button>
        </div>
        ${renderTable(card, index)}
      </div>
      ${visual}
    </article>
  `;
}

function renderHome() {
  const root = document.querySelector("[data-page-root]");
  if (!root) return;
  const home = data.home;
  root.innerHTML = `
    <section class="section intro-band">
      <div class="container intro-grid">
        <div class="intro-copy">
          <p class="eyebrow">${html(home.eyebrow)}</p>
          <h1>${home.titleLines.map(line => `<span>${html(line)}</span>`).join("")}</h1>
          <p class="lead">${html(home.lead)}</p>
          <div class="source-note"><strong>已校正重点：</strong>${html(data.shared.correction)}</div>
          ${renderTargetFishBoard("home-board")}
        </div>
        <div class="quick-panel">
          <h2>今天到岸边先看这 6 件事</h2>
          <ol class="priority-list">
            ${home.quick.map((item, index) => `
              <li><span>${index + 1}</span><strong>${html(item[0])}</strong><em>${html(item[1])}</em></li>
            `).join("")}
          </ol>
        </div>
      </div>
    </section>
    <section class="section compact-section">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">新手决策表</p>
          <h2>一句话选钓法</h2>
        </div>
        <div class="chooser-grid">
          ${home.choices.map(card => `
            <article class="choice-card">
              <span class="choice-index">${html(card.index)}</span>
              <h3>${html(card.title)}</h3>
              <p>${html(card.text)}</p>
              <a href="${html(card.href)}">${html(card.cta)}</a>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
    <section class="section alt-band">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">分类入口</p>
          <h2>按钓法分页面查看</h2>
        </div>
        <div class="category-grid">
          ${home.categories.map(([title, text, href]) => `
            <a class="category-card" href="${html(href)}">
              <strong>${html(title)}</strong>
              <span>${html(text)}</span>
            </a>
          `).join("")}
        </div>
        ${renderSources(home.sourceIds)}
      </div>
    </section>
  `;
}

function renderMethodPage(id) {
  const page = data.pages[id];
  const root = document.querySelector("[data-page-root]");
  if (!page || !root) return;
  root.innerHTML = `
    <section class="section">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">${html(page.eyebrow)}</p>
          <h1 class="page-title">${html(page.title)}</h1>
          <p>${html(page.intro)}</p>
        </div>
        ${renderWeightBoard(page)}
        ${renderNotes(page.notes)}
        <div class="dynamic-toolbar">
          <div class="search-box">
            <label for="page-search">搜索本页</label>
            <input id="page-search" type="search" placeholder="输入鱼名、钓组、饵、克重、环境...">
          </div>
          <div class="filter-row" role="list" aria-label="筛选">
            ${page.filters.map((filter, index) => `
              <button class="filter-chip ${index === 0 ? "is-active" : ""}" type="button" data-filter="${html(filter)}">${html(filter)}</button>
            `).join("")}
          </div>
        </div>
        <div class="method-grid" data-card-list>
          ${page.cards.map(renderCard).join("")}
        </div>
        <p class="empty-state" data-empty hidden>没有匹配结果。换一个关键词，或点“全部”。</p>
        ${renderSources(page.sourceIds)}
      </div>
    </section>
  `;
}

function renderGallery() {
  const root = document.querySelector("[data-page-root]");
  if (!root) return;
  const categories = ["全部", ...Array.from(new Set(data.gallery.map(item => item.category)))];
  root.innerHTML = `
    <section class="section">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">图片资料库</p>
          <h1 class="page-title">分类图库和订单资料</h1>
          <p>点击任意图片可以放大查看。这里保留数据包原图、参考图和补做图，方便手机现场查。 </p>
        </div>
        <div class="dynamic-toolbar">
          <div class="search-box">
            <label for="page-search">搜索图库</label>
            <input id="page-search" type="search" placeholder="输入阿波、路亚、沉底、订单...">
          </div>
          <div class="filter-row" role="list" aria-label="筛选图库">
            ${categories.map((filter, index) => `
              <button class="filter-chip ${index === 0 ? "is-active" : ""}" type="button" data-filter="${html(filter)}">${html(filter)}</button>
            `).join("")}
          </div>
        </div>
        <div class="gallery-grid verified-gallery" data-card-list>
          ${data.gallery.map(item => `
            <article class="gallery-card dynamic-card" data-filters="${html(item.category)}" data-search="${html(`${item.title} ${item.category}`)}">
              <div class="gallery-card-head">
                <span>${html(item.category)}</span>
                <strong>${html(item.title)}</strong>
              </div>
              ${renderGalleryVisual(item)}
            </article>
          `).join("")}
        </div>
        <p class="empty-state" data-empty hidden>没有匹配图片。</p>
        ${renderSources(["local-handoff"])}
      </div>
    </section>
  `;
}

function setupDynamicFiltering() {
  const input = document.querySelector("#page-search");
  const chips = Array.from(document.querySelectorAll(".filter-chip"));
  const cards = Array.from(document.querySelectorAll(".dynamic-card"));
  const empty = document.querySelector("[data-empty]");
  if (!cards.length) return;
  let active = "全部";
  const apply = () => {
    const query = (input?.value || "").trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const filters = (card.dataset.filters || "").split(",");
      const matchesFilter = active === "全部" || filters.includes(active);
      const matchesQuery = !query || (card.dataset.search || "").toLowerCase().includes(query);
      const show = matchesFilter && matchesQuery;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (empty) empty.hidden = visible !== 0;
  };
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      active = chip.dataset.filter || "全部";
      chips.forEach(c => c.classList.toggle("is-active", c === chip));
      apply();
    });
  });
  input?.addEventListener("input", apply);
}

function setupLightbox() {
  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = document.querySelector(".lightbox img");
  const closeButton = document.querySelector(".lightbox-close");
  const open = (src, alt) => {
    if (!lightbox || !lightboxImage || !src) return;
    lightboxImage.src = src;
    lightboxImage.alt = alt || "放大图片";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  };
  document.addEventListener("click", event => {
    const target = event.target.closest("[data-full]");
    if (!target) return;
    const img = target.querySelector("img");
    open(target.dataset.full, img?.alt || target.textContent?.trim());
  });
  const close = () => {
    if (!lightbox || !lightboxImage) return;
    lightbox.hidden = true;
    lightboxImage.src = "";
    document.body.style.overflow = "";
  };
  closeButton?.addEventListener("click", close);
  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) close();
  });
  window.addEventListener("keydown", event => {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) close();
  });
}

function setupNavToggle() {
  const navToggle = document.querySelector(".nav-toggle");
  const topNav = document.querySelector(".top-nav");
  navToggle?.addEventListener("click", () => {
    const open = topNav?.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(Boolean(open)));
  });
}

function setupDetails() {
  document.addEventListener("click", event => {
    const button = event.target.closest(".detail-toggle");
    if (!button) return;
    const id = button.dataset.detail;
    const panel = id ? document.getElementById(id) : null;
    if (!panel) return;
    panel.hidden = !panel.hidden;
    button.textContent = panel.hidden ? "展开参数表" : "收起参数表";
  });
}

setHeader();
if (pageId === "home") renderHome();
if (["awa", "bottom", "lure", "boat"].includes(pageId)) renderMethodPage(pageId);
if (pageId === "gallery") renderGallery();
setupNavToggle();
setupDynamicFiltering();
setupDetails();
setupLightbox();
