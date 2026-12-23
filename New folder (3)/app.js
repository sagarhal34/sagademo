/**
 * =====================================================================
 *  SAGAR FAMILY RESTAURANT — CLIENT-SIDE APP LOGIC
 * =====================================================================
 *  All restaurant details, menu items, prices & images are loaded from
 *  `config.js`. You generally don't need to edit this file.
 * =====================================================================
 */

(function () {
  "use strict";

  const CFG = window.RESTAURANT_CONFIG || RESTAURANT_CONFIG;
  const CART_STORAGE_KEY = "sagar_family_restaurant_cart_v2";
  const CUSTOMER_STORAGE_KEY = "sagar_family_restaurant_customer_v1";

  // ── State ──────────────────────────────────────────────────────────
  const state = {
    activeCategory: "all",
    chefOnly: false,
    spicyOnly: false,
    searchQuery: "",
    orderType: "dine-in", // "dine-in" | "delivery"
    cart: loadCart(),
    tableFromUrl: readTableParam(),
    toastTimer: null
  };

  // ── DOM References ─────────────────────────────────────────────────
  const el = {
    heroImage: document.getElementById("heroImage"),
    cuisineBadge: document.getElementById("cuisineBadge"),
    restaurantName: document.getElementById("restaurantName"),
    restaurantTagline: document.getElementById("restaurantTagline"),
    hoursText: document.getElementById("hoursText"),
    openStatusPill: document.getElementById("openStatusPill"),
    openStatusText: document.getElementById("openStatusText"),
    phoneLink: document.getElementById("phoneLink"),
    phoneText: document.getElementById("phoneText"),
    emailLink: document.getElementById("emailLink"),
    emailText: document.getElementById("emailText"),

    searchInput: document.getElementById("searchInput"),
    searchClearBtn: document.getElementById("searchClearBtn"),
    chefOnlyToggle: document.getElementById("chefOnlyToggle"),
    spicyOnlyToggle: document.getElementById("spicyOnlyToggle"),
    categoryTabs: document.getElementById("categoryTabs"),
    activeCategoryTitle: document.getElementById("activeCategoryTitle"),
    dishCountText: document.getElementById("dishCountText"),
    tableIndicator: document.getElementById("tableIndicator"),
    tableIndicatorNum: document.getElementById("tableIndicatorNum"),
    menuGrid: document.getElementById("menuGrid"),
    emptyState: document.getElementById("emptyState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),

    footerRestaurantName: document.getElementById("footerRestaurantName"),
    footerAddress: document.getElementById("footerAddress"),
    footerDays: document.getElementById("footerDays"),
    footerHours: document.getElementById("footerHours"),
    footerPhone: document.getElementById("footerPhone"),
    footerEmail: document.getElementById("footerEmail"),
    footerNotes: document.getElementById("footerNotes"),

    cartBarWrap: document.getElementById("cartBarWrap"),
    openCartBtn: document.getElementById("openCartBtn"),
    cartBarCount: document.getElementById("cartBarCount"),
    cartBarItemsLabel: document.getElementById("cartBarItemsLabel"),
    cartBarTotal: document.getElementById("cartBarTotal"),

    cartModal: document.getElementById("cartModal"),
    closeCartModalBtn: document.getElementById("closeCartModalBtn"),
    cartItemsList: document.getElementById("cartItemsList"),
    clearCartBtn: document.getElementById("clearCartBtn"),
    orderTypeBtns: document.querySelectorAll(".order-type-btn"),
    customerName: document.getElementById("customerName"),
    customerLocation: document.getElementById("customerLocation"),
    locationLabel: document.getElementById("locationLabel"),
    cookingNotes: document.getElementById("cookingNotes"),
    nameError: document.getElementById("nameError"),
    locationError: document.getElementById("locationError"),
    billSubtotal: document.getElementById("billSubtotal"),
    billPackagingRow: document.getElementById("billPackagingRow"),
    billPackaging: document.getElementById("billPackaging"),
    billGstRow: document.getElementById("billGstRow"),
    billGstLabel: document.getElementById("billGstLabel"),
    billGst: document.getElementById("billGst"),
    billGrandTotal: document.getElementById("billGrandTotal"),
    sendWhatsAppBtn: document.getElementById("sendWhatsAppBtn"),
    sendWhatsAppTotal: document.getElementById("sendWhatsAppTotal"),

    openQrModalBtn: document.getElementById("openQrModalBtn"),
    qrModal: document.getElementById("qrModal"),
    closeQrModalBtn: document.getElementById("closeQrModalBtn"),
    qrPosterCanvas: document.getElementById("qrPosterCanvas"),
    qrErrorMsg: document.getElementById("qrErrorMsg"),
    qrTableInput: document.getElementById("qrTableInput"),
    qrUrlInput: document.getElementById("qrUrlInput"),
    qrTipCode: document.getElementById("qrTipCode"),
    copyQrLinkBtn: document.getElementById("copyQrLinkBtn"),
    downloadQrBtn: document.getElementById("downloadQrBtn"),

    toast: document.getElementById("toast")
  };

  // ── Initialization ─────────────────────────────────────────────────
  function init() {
    pruneInvalidCartItems();
    applyRestaurantInfo();
    restoreCustomerDraft();
    renderCategoryTabs();
    renderMenu();
    updateCartBar();
    bindEvents();
  }

  function applyRestaurantInfo() {
    document.title = `${CFG.name} — Digital Menu & WhatsApp Ordering`;
    el.heroImage.src = CFG.heroImage;
    el.heroImage.alt = `${CFG.name} pure vegetarian dishes`;
    el.cuisineBadge.textContent = CFG.cuisineBadge;
    el.restaurantName.textContent = CFG.name;
    el.restaurantTagline.textContent = CFG.tagline;
    el.hoursText.textContent = CFG.hoursText;

    el.phoneLink.href = `tel:${CFG.phoneHref}`;
    el.phoneText.textContent = CFG.phoneDisplay;
    el.emailLink.href = `mailto:${CFG.email}`;
    el.emailText.textContent = CFG.email;

    el.footerRestaurantName.textContent = CFG.name;
    el.footerAddress.textContent = CFG.address || "";
    el.footerDays.textContent = CFG.daysOpen || "Open Daily";
    el.footerHours.textContent = CFG.hoursText;
    el.footerPhone.href = `tel:${CFG.phoneHref}`;
    el.footerPhone.textContent = CFG.phoneDisplay;
    el.footerEmail.href = `mailto:${CFG.email}`;
    el.footerEmail.textContent = CFG.email;

    if (el.footerNotes && Array.isArray(CFG.footerNotes)) {
      el.footerNotes.innerHTML = CFG.footerNotes
        .map((note) => `<span>&bull; ${escapeHtml(note)}</span>`)
        .join("");
    }

    updateOpenStatus();

    if (state.tableFromUrl) {
      el.tableIndicatorNum.textContent = state.tableFromUrl;
      el.tableIndicator.hidden = false;
      el.customerLocation.value = `Table ${state.tableFromUrl}`;
      state.orderType = "dine-in";
      syncOrderTypeUI();
    }
  }

  function updateOpenStatus() {
    if (typeof CFG.openHour24 !== "number" || typeof CFG.closeHour24 !== "number") {
      el.openStatusText.textContent = CFG.daysOpen || "Open Daily";
      return;
    }
    const now = new Date();
    const hourFloat = now.getHours() + now.getMinutes() / 60;
    const isOpen =
      CFG.closeHour24 >= CFG.openHour24
        ? hourFloat >= CFG.openHour24 && hourFloat < CFG.closeHour24
        : hourFloat >= CFG.openHour24 || hourFloat < CFG.closeHour24;

    el.openStatusPill.classList.toggle("is-closed", !isOpen);
    el.openStatusText.textContent = isOpen ? "Open Now" : `Closed • Opens ${formatHour(CFG.openHour24)}`;
  }

  function formatHour(hour24) {
    const h = Math.floor(hour24) % 24;
    const suffix = h >= 12 ? "PM" : "AM";
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:00 ${suffix}`;
  }

  // ── Category Tabs & Menu Rendering ─────────────────────────────────
  function renderCategoryTabs() {
    el.categoryTabs.innerHTML = CFG.categories
      .map(
        (cat) => `
        <button
          type="button"
          role="tab"
          aria-selected="${state.activeCategory === cat.id}"
          class="category-tab ${state.activeCategory === cat.id ? "is-active" : ""}"
          data-category="${escapeAttr(cat.id)}"
        >
          ${escapeHtml(cat.label)}
        </button>`
      )
      .join("");
  }

  function getFilteredItems() {
    const q = state.searchQuery.trim().toLowerCase();
    return CFG.menuItems.filter((item) => {
      if (state.activeCategory !== "all" && item.category !== state.activeCategory) {
        return false;
      }
      if (state.chefOnly && !item.chefRecommended) {
        return false;
      }
      if (state.spicyOnly && !item.spicy) {
        return false;
      }
      if (q) {
        const hay = `${item.name} ${item.description || ""} ${item.category}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }

  function renderMenu() {
    const items = getFilteredItems();
    const activeCatObj = CFG.categories.find((c) => c.id === state.activeCategory);
    el.activeCategoryTitle.textContent = activeCatObj ? activeCatObj.label : "Menu";
    el.dishCountText.textContent = `${items.length} ${items.length === 1 ? "dish" : "dishes"} available`;

    if (items.length === 0) {
      el.menuGrid.innerHTML = "";
      el.emptyState.hidden = false;
      return;
    }

    el.emptyState.hidden = true;

    const categoryOrder =
      state.activeCategory === "all"
        ? CFG.categories.filter((c) => c.id !== "all")
        : [activeCatObj].filter(Boolean);

    const sectionsHtml = categoryOrder
      .map((cat) => {
        const catItems = items.filter((item) => item.category === cat.id);
        if (catItems.length === 0) return "";
        const note = CFG.categoryNotes && CFG.categoryNotes[cat.id];
        const noteHtml = note ? `<p class="menu-section__note">${escapeHtml(note)}</p>` : "";
        return `
          <section class="menu-section" aria-label="${escapeAttr(cat.label)}">
            ${
              state.activeCategory === "all"
                ? `<div class="menu-section__header">
                     <h3 class="menu-section__title">${escapeHtml(cat.label)}</h3>
                     <span class="menu-section__count">${catItems.length} ${catItems.length === 1 ? "item" : "items"}</span>
                   </div>`
                : ""
            }
            ${noteHtml}
            <div class="menu-grid">
              ${catItems.map(renderDishCard).join("")}
            </div>
          </section>
        `;
      })
      .join("");

    el.menuGrid.innerHTML = sectionsHtml;
  }

  function buildItemTagsHtml(item) {
    const tags = [];
    if (item.chefRecommended) {
      tags.push(`<span class="item-tag item-tag--chef">Chef's Pick</span>`);
    }
    if (item.spicy) {
      const label = item.spicyLevel === 2 ? "Extra Spicy" : "Spicy";
      tags.push(`<span class="item-tag item-tag--spicy">${label}</span>`);
    }
    if (item.timeTaking) {
      tags.push(`<span class="item-tag item-tag--time">Takes Time</span>`);
    }
    return tags.length ? `<div class="dish-card__tags">${tags.join("")}</div>` : "";
  }

  function renderDishCard(item) {
    const qty = state.cart[item.id] || 0;
    const hasImage = Boolean(item.image);
    const dietClass = item.isVeg !== false ? "diet-mark--veg" : "diet-mark--non-veg";
    const dietLabel = item.isVeg !== false ? "Vegetarian" : "Non-vegetarian";
    const descHtml = item.description
      ? `<p class="dish-card__desc">${escapeHtml(item.description)}</p>`
      : "";
    const tagsHtml = buildItemTagsHtml(item);
    const priceLabel = isMrpItem(item) ? "MRP" : formatPrice(item.price);

    const mediaHtml = hasImage
      ? `
        <div class="dish-card__media">
          <img
            class="dish-card__img"
            src="${escapeAttr(item.image)}"
            alt="${escapeAttr(item.name)}"
            loading="lazy"
            onerror="this.onerror=null;this.src='${buildFallbackSvg(item.name)}';"
          />
          ${item.chefRecommended ? `<span class="dish-card__badge">Chef's Pick</span>` : ""}
        </div>
      `
      : "";

    const actionHtml = buildActionHtml(item, qty);

    return `
      <article class="dish-card ${hasImage ? "dish-card--photo" : "dish-card--text"}" data-card-id="${escapeAttr(item.id)}">
        ${mediaHtml}
        <div class="dish-card__body">
          <div>
            <div class="dish-card__top">
              <span class="diet-mark ${dietClass}" title="${dietLabel}" aria-label="${dietLabel}"></span>
              <h3 class="dish-card__title">${escapeHtml(item.name)}</h3>
            </div>
            ${tagsHtml}
            ${descHtml}
          </div>
          <div class="dish-card__footer">
            <span class="dish-card__price">${priceLabel}</span>
            <div class="dish-card__action">${actionHtml}</div>
          </div>
        </div>
      </article>
    `;
  }

  function buildActionHtml(item, qty) {
    return qty > 0
      ? `
        <div class="qty-stepper" data-item-id="${escapeAttr(item.id)}" aria-label="Quantity for ${escapeAttr(item.name)}">
          <button type="button" class="qty-stepper__btn" data-action="dec" aria-label="Decrease quantity">&minus;</button>
          <span class="qty-stepper__value">${qty}</span>
          <button type="button" class="qty-stepper__btn" data-action="inc" aria-label="Increase quantity">+</button>
        </div>
      `
      : `
        <button type="button" class="add-btn" data-action="add" data-item-id="${escapeAttr(item.id)}">
          Add to Order
        </button>
      `;
  }

  function syncCardControl(itemId) {
    const card = el.menuGrid.querySelector(`[data-card-id="${CSS.escape(itemId)}"]`);
    if (!card) return;
    const slot = card.querySelector(".dish-card__action");
    const item = findItem(itemId);
    if (!slot || !item) return;
    slot.innerHTML = buildActionHtml(item, state.cart[itemId] || 0);
  }

  // ── Cart Logic ─────────────────────────────────────────────────────
  function setQuantity(itemId, nextQty) {
    const item = findItem(itemId);
    if (!item) return;

    if (nextQty <= 0) {
      delete state.cart[itemId];
    } else {
      state.cart[itemId] = Math.min(99, nextQty);
    }

    saveCart();
    syncCardControl(itemId);
    updateCartBar();

    if (!el.cartModal.hidden) {
      renderCartModalItems();
      if (getCartEntries().length === 0) {
        closeModal(el.cartModal);
      }
    }
  }

  function isMrpItem(item) {
    return typeof item.price === "string" && item.price.toUpperCase() === "MRP";
  }

  function getCartEntries() {
    return Object.entries(state.cart)
      .map(([id, qty]) => {
        const item = findItem(id);
        if (!item || qty <= 0) return null;
        const mrp = isMrpItem(item);
        return { item, qty, isMrp: mrp, lineTotal: mrp ? 0 : Number(item.price) * qty };
      })
      .filter(Boolean);
  }

  function calculateTotals() {
    const entries = getCartEntries();
    const totalItems = entries.reduce((sum, e) => sum + e.qty, 0);
    const hasMrp = entries.some((e) => e.isMrp);
    const subtotal = entries.reduce((sum, e) => sum + e.lineTotal, 0);
    const packaging =
      state.orderType === "delivery" && totalItems > 0 ? Number(CFG.packagingCharge || 0) : 0;
    const gstPercent = Number(CFG.gstPercent || 0);
    const gstAmount = gstPercent > 0 ? Math.round(((subtotal + packaging) * gstPercent) / 100) : 0;
    const grandTotal = subtotal + packaging + gstAmount;
    const totalLabel = hasMrp ? `${formatPrice(grandTotal)} + MRP` : formatPrice(grandTotal);
    return { entries, totalItems, hasMrp, subtotal, packaging, gstPercent, gstAmount, grandTotal, totalLabel };
  }

  function updateCartBar() {
    const { totalItems, totalLabel } = calculateTotals();
    if (totalItems === 0) {
      el.cartBarWrap.hidden = true;
      return;
    }
    el.cartBarWrap.hidden = false;
    el.cartBarCount.textContent = String(totalItems);
    el.cartBarItemsLabel.textContent = `${totalItems} ${totalItems === 1 ? "item" : "items"} selected`;
    el.cartBarTotal.textContent = totalLabel;
  }

  function renderCartModalItems() {
    const { entries, hasMrp, subtotal, packaging, gstPercent, gstAmount, totalLabel } = calculateTotals();

    el.cartItemsList.innerHTML = entries
      .map(
        ({ item, qty, isMrp, lineTotal }) => `
        <li class="cart-item">
          <div class="cart-item__info">
            <div class="cart-item__name-row">
              <span class="diet-mark diet-mark--veg" aria-hidden="true"></span>
              <span class="cart-item__name">${escapeHtml(item.name)}</span>
            </div>
            <div class="cart-item__unit">${isMrp ? "Actual MRP" : `${formatPrice(item.price)} each`}</div>
          </div>
          <div class="cart-item__right">
            <div class="qty-stepper qty-stepper--sm" data-item-id="${escapeAttr(item.id)}">
              <button type="button" class="qty-stepper__btn" data-action="dec" aria-label="Decrease ${escapeAttr(item.name)}">&minus;</button>
              <span class="qty-stepper__value">${qty}</span>
              <button type="button" class="qty-stepper__btn" data-action="inc" aria-label="Increase ${escapeAttr(item.name)}">+</button>
            </div>
            <span class="cart-item__subtotal">${isMrp ? "MRP" : formatPrice(lineTotal)}</span>
          </div>
        </li>`
      )
      .join("");

    el.billSubtotal.textContent = hasMrp ? `${formatPrice(subtotal)} + MRP` : formatPrice(subtotal);

    el.billPackagingRow.hidden = packaging <= 0;
    el.billPackaging.textContent = formatPrice(packaging);

    el.billGstRow.hidden = gstPercent <= 0;
    el.billGstLabel.textContent = `GST (${gstPercent}%)`;
    el.billGst.textContent = formatPrice(gstAmount);

    el.billGrandTotal.textContent = totalLabel;
    if (el.sendWhatsAppTotal) {
      el.sendWhatsAppTotal.textContent = totalLabel;
    }
  }

  function syncOrderTypeUI() {
    el.orderTypeBtns.forEach((btn) => {
      const isMatch = btn.dataset.orderType === state.orderType;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    if (state.orderType === "dine-in") {
      el.locationLabel.innerHTML = 'Table Number <span class="req">*</span>';
      el.customerLocation.placeholder = "e.g., Table 4";
    } else {
      el.locationLabel.innerHTML = 'Delivery Address / Pickup <span class="req">*</span>';
      el.customerLocation.placeholder = "e.g., Sevoke Rd (or Takeaway)";
    }

    updateCartBar();
    if (!el.cartModal.hidden) {
      renderCartModalItems();
    }
  }

  // ── WhatsApp Order Formatting & Redirect ───────────────────────────
  function handleSendWhatsApp() {
    const totals = calculateTotals();
    if (totals.entries.length === 0) {
      showToast("Add at least one dish to order.");
      return;
    }

    const name = el.customerName.value.trim();
    const location = el.customerLocation.value.trim();
    const notes = el.cookingNotes.value.trim();

    clearFieldErrors();
    let valid = true;
    if (!name) {
      setFieldError(el.customerName, el.nameError, "Please enter your name.");
      valid = false;
    }
    if (!location) {
      setFieldError(
        el.customerLocation,
        el.locationError,
        state.orderType === "dine-in"
          ? "Please enter your table number."
          : "Please enter your delivery address or 'Takeaway'."
      );
      valid = false;
    }
    if (!valid) return;

    saveCustomerDraft({
      name,
      location: state.orderType === "dine-in" ? location : "",
      orderType: state.orderType
    });

    const message = buildWhatsAppMessage({ name, location, notes, totals });
    const phoneDigits = String(CFG.whatsappNumber || CFG.phoneHref).replace(/\D/g, "");
    const whatsappUrl = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    showToast("Opening WhatsApp with your order...");
  }

  function buildWhatsAppMessage({ name, location, notes, totals }) {
    const orderTypeLabel = state.orderType === "dine-in" ? "Dine-In" : "Delivery / Takeaway";
    const locationTitle = state.orderType === "dine-in" ? "Table No" : "Address";
    const itemLines = totals.entries.map(({ item, qty, isMrp, lineTotal }, idx) =>
      isMrp
        ? `${idx + 1}. ${item.name}\n   ${qty} x MRP`
        : `${idx + 1}. ${item.name}\n   ${qty} x ${formatPrice(item.price)} = ${formatPrice(lineTotal)}`
    );

    const lines = [
      `*New Order — ${CFG.name}*`,
      `────────────────────`,
      `*Customer:* ${name}`,
      `*Order Type:* ${orderTypeLabel}`,
      `*${locationTitle}:* ${location}`,
      ``,
      `*Order Items:*`,
      ...itemLines,
      `────────────────────`,
      `Subtotal: ${totals.hasMrp ? `${formatPrice(totals.subtotal)} + MRP` : formatPrice(totals.subtotal)}`
    ];

    if (totals.packaging > 0) {
      lines.push(`Packaging: ${formatPrice(totals.packaging)}`);
    }
    if (totals.gstPercent > 0) {
      lines.push(`GST (${totals.gstPercent}%): ${formatPrice(totals.gstAmount)}`);
    }

    lines.push(`*Grand Total: ${totals.totalLabel}*`);

    if (notes) {
      lines.push(``, `*Cooking Instructions:* ${notes}`);
    }

    lines.push(``, `Thank you! Please confirm my order.`);
    return lines.join("\n");
  }

  // ── Built-in Printable Table QR Code Generator ─────────────────────
  function getQrTargetUrl() {
    const rawBase = (el.qrUrlInput.value || getDefaultBaseUrl()).trim();
    const tableNum = el.qrTableInput.value.trim();
    try {
      const url = new URL(rawBase);
      if (tableNum) {
        url.searchParams.set("table", tableNum);
      } else {
        url.searchParams.delete("table");
      }
      return url.toString();
    } catch {
      return rawBase;
    }
  }

  function getDefaultBaseUrl() {
    if (window.location.protocol === "file:") {
      return "https://your-restaurant-menu.netlify.app";
    }
    const url = new URL(window.location.href);
    url.searchParams.delete("table");
    url.hash = "";
    return url.toString();
  }

  function renderQrPoster() {
    const canvas = el.qrPosterCanvas;
    const ctx = canvas.getContext("2d");
    const targetUrl = getQrTargetUrl();
    const tableNum = el.qrTableInput.value.trim();

    if (el.qrTipCode) {
      el.qrTipCode.textContent = `?table=${tableNum || "5"}`;
    }

    if (typeof window.qrcode !== "function") {
      canvas.hidden = true;
      el.qrErrorMsg.hidden = false;
      el.downloadQrBtn.disabled = true;
      return;
    }

    canvas.hidden = false;
    el.qrErrorMsg.hidden = true;
    el.downloadQrBtn.disabled = false;

    const qr = window.qrcode(0, "M");
    qr.addData(targetUrl);
    qr.make();

    const W = canvas.width;
    const H = canvas.height;

    ctx.fillStyle = "#faf7f2";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#c84b24";
    ctx.fillRect(0, 0, W, 16);

    ctx.fillStyle = "#1f1a17";
    ctx.font = "700 36px Georgia, serif";
    ctx.textAlign = "center";
    wrapCanvasText(ctx, CFG.name, W / 2, 74, W - 70, 42);

    ctx.fillStyle = "#655b53";
    ctx.font = "600 18px sans-serif";
    ctx.fillText("100% PURE VEGETARIAN • SCAN TO ORDER", W / 2, 134);

    if (tableNum) {
      const badgeW = 190;
      const badgeH = 44;
      const badgeX = (W - badgeW) / 2;
      const badgeY = 154;
      drawRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 22, "#fdf0eb", "#c84b24");
      ctx.fillStyle = "#c84b24";
      ctx.font = "800 22px sans-serif";
      ctx.fillText(`TABLE ${tableNum.toUpperCase()}`, W / 2, badgeY + 29);
    }

    const boxSize = 408;
    const boxX = (W - boxSize) / 2;
    const boxY = tableNum ? 222 : 186;
    drawRoundRect(ctx, boxX, boxY, boxSize, boxSize, 24, "#ffffff", "#e6dfd4");

    const count = qr.getModuleCount();
    const quiet = 26;
    const drawSize = boxSize - quiet * 2;
    const cell = drawSize / count;

    ctx.fillStyle = "#1f1a17";
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) {
          ctx.fillRect(
            Math.round(boxX + quiet + c * cell),
            Math.round(boxY + quiet + r * cell),
            Math.ceil(cell),
            Math.ceil(cell)
          );
        }
      }
    }

    ctx.fillStyle = "#1f1a17";
    ctx.font = "700 22px sans-serif";
    ctx.fillText("Order directly on WhatsApp", W / 2, boxY + boxSize + 52);

    ctx.fillStyle = "#655b53";
    ctx.font = "500 17px sans-serif";
    ctx.fillText(`${CFG.phoneDisplay}  •  Last Order 10:45 PM`, W / 2, boxY + boxSize + 84);
  }

  function downloadQrPoster() {
    renderQrPoster();
    const tableNum = el.qrTableInput.value.trim().replace(/[^a-zA-Z0-9-_]/g, "");
    const fileName = tableNum ? `table-${tableNum}-qr-menu.png` : "restaurant-qr-menu.png";
    const link = document.createElement("a");
    link.download = fileName;
    link.href = el.qrPosterCanvas.toDataURL("image/png");
    link.click();
    showToast(`Downloaded ${fileName}`);
  }

  // ── Modal Helpers ──────────────────────────────────────────────────
  function openModal(modal) {
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeModal(modal) {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    if (el.cartModal.hidden && el.qrModal.hidden) {
      document.body.classList.remove("modal-open");
    }
  }

  // ── Event Wiring ───────────────────────────────────────────────────
  function bindEvents() {
    el.categoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".category-tab");
      if (!btn) return;
      state.activeCategory = btn.dataset.category;
      renderCategoryTabs();
      renderMenu();
      window.scrollTo({ top: Math.min(window.scrollY, 220), behavior: "smooth" });
    });

    el.searchInput.addEventListener("input", () => {
      state.searchQuery = el.searchInput.value;
      el.searchClearBtn.hidden = !state.searchQuery;
      renderMenu();
    });

    el.searchClearBtn.addEventListener("click", () => {
      state.searchQuery = "";
      el.searchInput.value = "";
      el.searchClearBtn.hidden = true;
      el.searchInput.focus();
      renderMenu();
    });

    el.chefOnlyToggle.addEventListener("click", () => {
      state.chefOnly = !state.chefOnly;
      el.chefOnlyToggle.classList.toggle("is-active", state.chefOnly);
      el.chefOnlyToggle.setAttribute("aria-pressed", String(state.chefOnly));
      renderMenu();
    });

    el.spicyOnlyToggle.addEventListener("click", () => {
      state.spicyOnly = !state.spicyOnly;
      el.spicyOnlyToggle.classList.toggle("is-active", state.spicyOnly);
      el.spicyOnlyToggle.classList.toggle("is-spicy", true);
      el.spicyOnlyToggle.setAttribute("aria-pressed", String(state.spicyOnly));
      renderMenu();
    });

    el.resetFiltersBtn.addEventListener("click", () => {
      state.activeCategory = "all";
      state.chefOnly = false;
      state.spicyOnly = false;
      state.searchQuery = "";
      el.searchInput.value = "";
      el.searchClearBtn.hidden = true;
      el.chefOnlyToggle.classList.remove("is-active");
      el.chefOnlyToggle.setAttribute("aria-pressed", "false");
      el.spicyOnlyToggle.classList.remove("is-active");
      el.spicyOnlyToggle.setAttribute("aria-pressed", "false");
      renderCategoryTabs();
      renderMenu();
    });

    el.menuGrid.addEventListener("click", (e) => {
      const actionBtn = e.target.closest("[data-action]");
      if (!actionBtn) return;
      const action = actionBtn.dataset.action;
      const itemId =
        actionBtn.dataset.itemId || actionBtn.closest("[data-item-id]")?.dataset.itemId;
      if (!itemId) return;

      const currentQty = state.cart[itemId] || 0;
      if (action === "add" || action === "inc") {
        setQuantity(itemId, currentQty + 1);
      } else if (action === "dec") {
        setQuantity(itemId, currentQty - 1);
      }
    });

    el.openCartBtn.addEventListener("click", () => {
      if (getCartEntries().length === 0) return;
      clearFieldErrors();
      renderCartModalItems();
      openModal(el.cartModal);
    });

    el.closeCartModalBtn.addEventListener("click", () => closeModal(el.cartModal));
    el.cartModal.addEventListener("click", (e) => {
      if (e.target === el.cartModal) closeModal(el.cartModal);
    });

    el.cartItemsList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const itemId = btn.closest("[data-item-id]")?.dataset.itemId;
      if (!itemId) return;
      const currentQty = state.cart[itemId] || 0;
      setQuantity(itemId, btn.dataset.action === "inc" ? currentQty + 1 : currentQty - 1);
    });

    el.clearCartBtn.addEventListener("click", () => {
      state.cart = {};
      saveCart();
      renderMenu();
      updateCartBar();
      closeModal(el.cartModal);
      showToast("Cart cleared");
    });

    el.orderTypeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.orderType = btn.dataset.orderType;
        clearFieldErrors();
        syncOrderTypeUI();
      });
    });

    el.customerName.addEventListener("input", () => clearSingleFieldError(el.customerName, el.nameError));
    el.customerLocation.addEventListener("input", () => clearSingleFieldError(el.customerLocation, el.locationError));
    el.sendWhatsAppBtn.addEventListener("click", handleSendWhatsApp);

    el.openQrModalBtn.addEventListener("click", () => {
      if (!el.qrUrlInput.value) {
        el.qrUrlInput.value = getDefaultBaseUrl();
      }
      if (!el.qrTableInput.value && state.tableFromUrl) {
        el.qrTableInput.value = state.tableFromUrl;
      }
      renderQrPoster();
      openModal(el.qrModal);
    });

    el.closeQrModalBtn.addEventListener("click", () => closeModal(el.qrModal));
    el.qrModal.addEventListener("click", (e) => {
      if (e.target === el.qrModal) closeModal(el.qrModal);
    });

    el.qrTableInput.addEventListener("input", renderQrPoster);
    el.qrUrlInput.addEventListener("input", renderQrPoster);
    el.downloadQrBtn.addEventListener("click", downloadQrPoster);

    el.copyQrLinkBtn.addEventListener("click", async () => {
      const url = getQrTargetUrl();
      try {
        await navigator.clipboard.writeText(url);
        showToast("Menu link copied!");
      } catch {
        showToast("Copy failed — select URL manually");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.cartModal.hidden) closeModal(el.cartModal);
        if (!el.qrModal.hidden) closeModal(el.qrModal);
      }
    });
  }

  // ── Utilities ──────────────────────────────────────────────────────
  function findItem(id) {
    return CFG.menuItems.find((item) => item.id === id);
  }

  function pruneInvalidCartItems() {
    let changed = false;
    Object.keys(state.cart).forEach((id) => {
      if (!findItem(id)) {
        delete state.cart[id];
        changed = true;
      }
    });
    if (changed) saveCart();
  }

  function formatPrice(amount) {
    const num = Number(amount || 0);
    return `${CFG.currencySymbol}${num.toLocaleString("en-IN")}`;
  }

  function setFieldError(input, errEl, msg) {
    input.closest(".form-field")?.classList.add("has-error");
    errEl.textContent = msg;
    input.focus();
  }

  function clearSingleFieldError(input, errEl) {
    input.closest(".form-field")?.classList.remove("has-error");
    errEl.textContent = "";
  }

  function clearFieldErrors() {
    clearSingleFieldError(el.customerName, el.nameError);
    clearSingleFieldError(el.customerLocation, el.locationError);
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2400);
  }

  function readTableParam() {
    try {
      const val = new URLSearchParams(window.location.search).get("table");
      return val ? val.trim().slice(0, 12) : "";
    } catch {
      return "";
    }
  }

  function loadCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // Ignore storage errors
    }
  }

  function restoreCustomerDraft() {
    try {
      const draft = JSON.parse(localStorage.getItem(CUSTOMER_STORAGE_KEY) || "null");
      if (!draft) return;
      if (draft.name) el.customerName.value = draft.name;
      if (draft.orderType) state.orderType = draft.orderType;
      if (draft.location && !state.tableFromUrl) el.customerLocation.value = draft.location;
      syncOrderTypeUI();
    } catch {
      // Ignore
    }
  }

  function saveCustomerDraft(data) {
    try {
      localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore
    }
  }

  function drawRoundRect(ctx, x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    let curY = y;
    for (let i = 0; i < words.length; i++) {
      const testLine = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(testLine).width > maxWidth && i > 0) {
        ctx.fillText(line, x, curY);
        line = words[i];
        curY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, curY);
  }

  function buildFallbackSvg(label) {
    const safeLabel = String(label || "Dish").replace(/[<>&'"]/g, "");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#f3eee5"/><text x="50%" y="50%" text-anchor="middle" dy=".35em" fill="#8d8278" font-family="sans-serif" font-size="22" font-weight="600">${safeLabel}</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
