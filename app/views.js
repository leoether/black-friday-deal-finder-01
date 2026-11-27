// Rendering for DealScope: pure functions from deal data to HTML strings.
// No network, no framework: the board is drawn from data.js alone.

export const VERDICTS = {
  "true-low": { label: "True low", hint: "Lowest or near-lowest price seen for this item" },
  "strong": { label: "Strong deal", hint: "A deep, genuine cut from the usual price" },
  "routine": { label: "Routine sale", hint: "A normal sale price, seen outside Black Friday too" },
  "inflated": { label: "Check the math", hint: "The usual price looks padded, so the cut reads bigger than it is" },
};

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function money(n) {
  return "$" + (Number.isInteger(n) ? String(n) : n.toFixed(2));
}

export function priceLabel(deal) {
  return money(deal.price) + (deal.per || "");
}

export function wasLabel(deal) {
  return money(deal.was) + (deal.per || "");
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  const day = d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" });
  return `Checked ${day}, ${time} UTC`;
}

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const v = VERDICTS[deal.verdict];
  return `<article class="card" data-id="${esc(deal.id)}">
    <div class="card-top">
      <span class="pct">-${pct}%</span>
      <span class="verdict verdict-${esc(deal.verdict)}" title="${esc(v.hint)}">${esc(v.label)}</span>
    </div>
    <h3 class="card-title"><a href="#/deal/${esc(deal.id)}">${esc(deal.title)}</a></h3>
    <p class="card-meta">${esc(deal.store)} &middot; ${esc(deal.category)} &middot; ${esc(deal.region)}</p>
    <p class="price-row"><span class="price">${priceLabel(deal)}</span> <span class="was">was ${wasLabel(deal)}</span> <span class="save">save ${money(deal.was - deal.price)}</span></p>
    <p class="card-note">${esc(deal.note)}</p>
    <p class="card-foot"><a class="store-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)}</a> <span class="checked">${checkedLabel(deal.checked)}</span></p>
  </article>`;
}

export function filterBar(state, categories, stores) {
  const catOpts = [`<option value="">All categories</option>`]
    .concat(categories.map((c) => `<option value="${esc(c)}"${state.category === c ? " selected" : ""}>${esc(c)}</option>`)).join("");
  const storeOpts = [`<option value="">All stores</option>`]
    .concat(stores.map((s) => `<option value="${esc(s)}"${state.store === s ? " selected" : ""}>${esc(s)}</option>`)).join("");
  const discOpts = [["", "Any discount"], ["30", "30% off or more"], ["50", "50% off or more"], ["70", "70% off or more"]]
    .map(([v, l]) => `<option value="${v}"${state.minDiscount === v ? " selected" : ""}>${l}</option>`).join("");
  const sortOpts = [["discount", "Biggest discount"], ["priceAsc", "Price: low to high"], ["priceDesc", "Price: high to low"], ["saving", "Biggest saving"], ["checked", "Most recently checked"]]
    .map(([v, l]) => `<option value="${v}"${state.sort === v ? " selected" : ""}>${l}</option>`).join("");
  return `<section class="filters" aria-label="Search and filters">
    <label class="search-box"><span class="visually-hidden">Search deals</span>
      <input id="f-search" type="search" placeholder="Search products, stores, categories..." value="${esc(state.query)}">
    </label>
    <div class="filter-row">
      <label>Category <select id="f-category">${catOpts}</select></label>
      <label>Store <select id="f-store">${storeOpts}</select></label>
      <label>Discount <select id="f-discount">${discOpts}</select></label>
      <label>Sort <select id="f-sort">${sortOpts}</select></label>
      <label class="verdict-toggle"><input id="f-verdict" type="checkbox"${state.onlyReal ? " checked" : ""}> Real deals only</label>
    </div>
  </section>`;
}

export function boardView(state, shown, total, categories, stores) {
  const cards = shown.map(dealCard).join("");
  const empty = shown.length === 0
    ? `<p class="empty">No deals match that search yet. Clear a filter or try a shorter word.</p>` : "";
  return `${filterBar(state, categories, stores)}
  <p class="result-count" role="status">Showing ${shown.length} of ${total} checked deals</p>
  <section class="grid">${cards}</section>${empty}`;
}

export function dealView(deal) {
  const pct = discountPct(deal);
  const v = VERDICTS[deal.verdict];
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
  <article class="detail">
    <div class="card-top">
      <span class="pct pct-big">-${pct}%</span>
      <span class="verdict verdict-${esc(deal.verdict)}" title="${esc(v.hint)}">${esc(v.label)}</span>
    </div>
    <h2>${esc(deal.title)}</h2>
    <p class="card-meta">${esc(deal.store)} &middot; ${esc(deal.category)} &middot; ${esc(deal.region)}</p>
    <p class="price-row price-big"><span class="price">${priceLabel(deal)}</span> <span class="was">was ${wasLabel(deal)}</span> <span class="save">you save ${money(deal.was - deal.price)}</span></p>
    <h3>Is it really a deal?</h3>
    <p>${esc(deal.note)}</p>
    <h3>Where and when this price was checked</h3>
    <p>${checkedLabel(deal.checked)}. Read from: ${esc(deal.source)}.</p>
    <p><a class="store-link store-link-big" href="${esc(deal.url)}" target="_blank" rel="noopener">Open this deal at ${esc(deal.store)}</a></p>
    <p class="fine">Prices were live when checked and can end or sell out during Black Friday weekend. Confirm the price on the store page before paying.</p>
  </article>`;
}

export function notFoundView() {
  return `<p class="back"><a href="#/">&larr; All deals</a></p><p class="empty">That deal is not on the board. It may have sold out and been removed.</p>`;
}
