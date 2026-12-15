// LÀNH LAB — Storefront App Logic (Catalog, Product Modal, Cart, Promo, Routine Builder, Live QR Check)
(function () {
  const DATA = window.LANH_LAB_DATA;
  let state = {
    category: "all",
    skinGoal: "all",
    routineKey: "sau-treatment",
    activeBatch: "B260501",
    promoCode: "",
    cart: JSON.parse(localStorage.getItem("lanhlab_cart_v1") || "[]")
  };

  const fmtVND = (n) => Number(n).toLocaleString("vi-VN") + "₫";
  const saveCart = () => localStorage.setItem("lanhlab_cart_v1", JSON.stringify(state.cart));

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  // 1. RENDER PRODUCTS
  function renderProducts() {
    const grid = document.getElementById("productGrid");
    const list = DATA.products.filter((p) => {
      const catOk = state.category === "all" || p.categoryTag === state.category;
      const goalOk = state.skinGoal === "all" || p.skinGoals.includes(state.skinGoal);
      return catOk && goalOk;
    });

    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:#5a665f;">Không tìm thấy sản phẩm khớp bộ lọc — thử chọn "Tất cả sản phẩm" nhé!</div>`;
      return;
    }

    grid.innerHTML = list.map((p, idx) => {
      const pctOff = Math.round((1 - p.price / p.originalPrice) * 100);
      const phaseClass = p.categoryTag === "pha-2" ? "pha2" : (p.categoryTag === "combo" ? "combo" : "");
      return `
        <article class="product-card" style="animation-delay:${idx * 0.06}s;">
          <div class="p-img-wrap" onclick="openProductModal('${p.id}')">
            <img src="${p.image}" alt="${p.nameEn}" loading="lazy" />
            <span class="p-phase ${phaseClass}">${p.phaseLabel}</span>
            <span class="p-iso mono">${p.isoPct}% ISO 16128</span>
          </div>
          <div class="p-body">
            <div class="p-meta">
              <span class="mono">${p.sku} • ${p.volume}</span>
              <span>★ ${p.rating} (${p.reviewsCount})</span>
            </div>
            <h3 class="p-name" onclick="openProductModal('${p.id}')">${p.nameEn}</h3>
            <p class="p-vi">${p.nameVi}</p>
            <div class="p-tags">
              ${p.badges.map((b) => `<span class="p-tag">${b}</span>`).join("")}
            </div>
            <div class="p-price-row">
              <span class="p-price">${fmtVND(p.price)}</span>
              <span class="p-old">${fmtVND(p.originalPrice)}</span>
              <span class="p-off">-${pctOff}%</span>
            </div>
            <div class="p-actions">
              <button class="btn btn-soft btn-sm" onclick="openProductModal('${p.id}')">Chi tiết</button>
              <button class="btn btn-primary btn-sm" onclick="addToCart('${p.id}')">+ Thêm vào giỏ</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function smoothRefreshProducts() {
    const grid = document.getElementById("productGrid");
    grid.classList.add("fading");
    setTimeout(() => {
      renderProducts();
      grid.classList.remove("fading");
    }, 150);
  }

  window.setCategory = function (cat, btn) {
    state.category = cat;
    document.querySelectorAll("[data-cat]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    smoothRefreshProducts();
  };

  window.setSkinGoal = function (goal, btn) {
    state.skinGoal = goal;
    document.querySelectorAll("[data-goal]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    smoothRefreshProducts();
  };

  // 2. PRODUCT DETAIL MODAL
  window.openProductModal = function (id) {
    const p = DATA.products.find((x) => x.id === id);
    if (!p) return;
    const modal = document.getElementById("productModalBody");
    modal.innerHTML = `
      <div class="p-detail-grid">
        <div>
          <img src="${p.image}" alt="${p.nameEn}" style="width:100%;border-radius:18px;border:1px solid #dce5df;" />
          <div style="margin-top:14px;background:#fff;border:1px solid #dce5df;border-radius:14px;padding:14px;">
            <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:800;color:#244f3b;">
              <span>Chuẩn thiên nhiên ISO 16128</span>
              <span class="mono">${p.isoPct}%</span>
            </div>
            <div style="height:10px;background:#e5ece8;border-radius:999px;overflow:hidden;margin:6px 0;">
              <div style="width:${p.isoPct}%;height:100%;background:#244f3b;border-radius:999px;"></div>
            </div>
            <div style="font-size:12px;color:#5a665f;">Độ pH: <strong>${p.ph}</strong> • Số lô mẫu: <strong class="mono">${p.batchCode}</strong></div>
            <button class="btn btn-soft btn-sm" style="width:100%;margin-top:10px;" onclick="closeProductModal(); jumpToBatch('${p.batchCode}')">
              🔍 Quét xem hồ sơ kiểm định Lô ${p.batchCode}
            </button>
          </div>
        </div>
        <div>
          <span class="p-tag" style="margin-bottom:8px;display:inline-block;">${p.phaseLabel}</span>
          <h2 style="font-size:22px;line-height:1.25;color:#1b221e;">${p.nameEn}</h2>
          <p style="font-size:13.5px;color:#5a665f;margin:4px 0 12px;">${p.nameVi}</p>
          <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:14px;">
            <span style="font-size:26px;font-weight:900;color:#244f3b;">${fmtVND(p.price)}</span>
            <span style="font-size:14px;color:#94a3b8;text-decoration:line-through;">${fmtVND(p.originalPrice)}</span>
            <span style="font-size:12.5px;color:#5a665f;">• ${p.volume} • ★ ${p.rating}</span>
          </div>
          <p style="font-size:14px;margin-bottom:14px;">${p.summary}</p>
          <div style="background:#fff;border:1px solid #dce5df;border-radius:14px;padding:14px;margin-bottom:14px;">
            <h4 style="font-size:13px;color:#244f3b;margin-bottom:8px;text-transform:uppercase;">Hoạt chất thuần chay & Nguồn gốc</h4>
            ${p.actives.map((a) => `
              <div style="padding:7px 0;border-bottom:1px dashed #dce5df;font-size:12.5px;">
                <strong style="color:#1b221e;">${a.name}</strong> <span style="color:#3a7558;font-weight:700;">(${a.origin})</span>
                <div style="color:#5a665f;">${a.benefit}</div>
              </div>
            `).join("")}
          </div>
          <div style="font-size:12.5px;color:#5a665f;margin-bottom:14px;">
            <strong>Kết cấu:</strong> ${p.texture}<br/>
            <strong>Bao bì xanh:</strong> ${p.packaging}<br/>
            <strong>Hướng dẫn dùng:</strong> ${p.usage}
          </div>
          <details style="font-size:12px;color:#5a665f;margin-bottom:16px;background:#fff;padding:10px 12px;border-radius:10px;border:1px solid #dce5df;">
            <summary style="cursor:pointer;font-weight:700;color:#244f3b;">Xem bảng thành phần INCI đầy đủ</summary>
            <p class="mono" style="margin-top:8px;font-size:11.5px;line-height:1.5;">${p.inci}</p>
          </details>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary" style="flex:1;" onclick="addToCart('${p.id}'); closeProductModal(); openCart();">🛒 Thêm vào giỏ • ${fmtVND(p.price)}</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById("productModal").classList.add("open");
  };

  window.closeProductModal = () => document.getElementById("productModal").classList.remove("open");

  // 3. ROUTINE BUILDER
  function renderRoutine() {
    const r = DATA.routines[state.routineKey];
    const container = document.getElementById("routineContent");
    container.innerHTML = `
      <div>
        <h3 style="font-size:20px;color:#244f3b;">${r.title}</h3>
        <p style="font-size:14px;color:#5a665f;margin-top:4px;">${r.subtitle}</p>
      </div>
      <div class="routine-steps">
        ${r.steps.map((s) => {
          const p = DATA.products.find((x) => x.sku === s.sku);
          return `
            <div class="r-step">
              <span class="p-tag" style="align-self:flex-start;">${s.step}</span>
              <img class="r-step-img" src="${p.image}" alt="${p.nameEn}" />
              <strong style="font-size:14px;">${p.nameEn}</strong>
              <p style="font-size:12.5px;color:#5a665f;flex:1;">${s.note}</p>
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="color:#244f3b;">${fmtVND(p.price)}</strong>
                <button class="btn btn-soft btn-sm" onclick="addToCart('${p.id}')">+ Giỏ</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;background:#e5f1ea;padding:16px 20px;border-radius:16px;">
        <div style="font-size:13.5px;color:#244f3b;">
          <strong>Gợi ý tối ưu chi phí nhất:</strong> Tất cả đều 0% hương liệu & tinh dầu, dùng chung không lo xung đột hoạt chất.
        </div>
        <button class="btn btn-primary btn-sm" onclick="addToCart('${r.bundleSku}'); openCart();">✨ ${r.bundleLabel}</button>
      </div>
    `;
  }

  window.selectRoutine = function (key, btn) {
    state.routineKey = key;
    document.querySelectorAll("[data-routine]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderRoutine();
  };

  // 4. LIVE QR BATCH TRACEABILITY
  function renderBatch(code) {
    const clean = (code || "").trim().toUpperCase();
    state.activeBatch = clean;
    const box = document.getElementById("qrResultBox");
    if (!Object.hasOwn(DATA.batches, clean)) {
      box.innerHTML = `
        <div style="background:#fdecec;border:1.5px solid #f3b4ae;color:#b42318;padding:16px;border-radius:14px;">
          <strong style="font-size:15px;">Không tìm thấy mã trong dữ liệu mẫu</strong>
          <p style="font-size:13px;margin-top:6px;">Chọn một mã lô mẫu bên cạnh để tiếp tục trải nghiệm.</p>
        </div>
      `;
      return;
    }

    const b = DATA.batches[clean];
    box.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;background:#e5f1ea;border:1px solid #9ad3b3;padding:12px 14px;border-radius:14px;margin-bottom:14px;">
        <span style="width:32px;height:32px;border-radius:10px;background:#244f3b;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;">✓</span>
        <div>
          <strong style="color:#244f3b;font-size:14px;display:block;">HỒ SƠ MẪU • LÔ ${b.code}</strong>
          <span style="font-size:12.5px;color:#3a7558;">${b.name}</span>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12.5px;margin-bottom:12px;">
        <div><span style="color:#5a665f;">NSX / HSD:</span><br/><strong>${b.mfg} – ${b.exp}</strong></div>
        <div><span style="color:#5a665f;">Thiên nhiên ISO 16128:</span><br/><strong class="mono">${b.isoPct}% • ${b.pao}</strong></div>
        <div style="grid-column:1/-1;"><span style="color:#5a665f;">Nhà máy & Chứng nhận:</span> <strong>${b.factory} • ${b.vegan}</strong></div>
      </div>
      <div style="font-size:12px;font-weight:800;color:#244f3b;text-transform:uppercase;margin-bottom:6px;">Tài liệu kiểm định minh họa</div>
      ${b.docs.map((d, idx) => `
        <button class="cert-row" onclick="openCertModal('${b.code}', ${idx})">
          <div>
            <strong style="font-size:13px;display:block;">📄 ${d.title}</strong>
            <small style="color:#5a665f;font-size:11.5px;">${d.sub}</small>
          </div>
          <span style="background:#244f3b;color:#fff;font-size:11px;font-weight:700;padding:5px 10px;border-radius:8px;">Xem</span>
        </button>
      `).join("")}
      <button class="btn btn-primary btn-sm" style="width:100%;margin-top:12px;" onclick="openWarrantyModal('${b.code}')">
        💬 Kích hoạt Bảo hành An tâm 14 ngày cho Lô ${b.code}
      </button>
    `;
  }

  window.lookupBatch = () => renderBatch(document.getElementById("qrBatchInput").value);
  window.pickBatch = function (code, btn) {
    document.getElementById("qrBatchInput").value = code;
    document.querySelectorAll(".qr-chip").forEach((c) => c.classList.remove("active"));
    if (btn) btn.classList.add("active");
    renderBatch(code);
  };
  window.jumpToBatch = function (code) {
    document.getElementById("qrBatchInput").value = code;
    renderBatch(code);
    document.getElementById("qr-trace").scrollIntoView({ behavior: "smooth" });
  };

  window.openCertModal = function (batchCode, docIdx) {
    const b = DATA.batches[batchCode];
    const doc = b.docs[docIdx];
    document.getElementById("certModalBody").innerHTML = `
      <h3 style="color:#244f3b;margin-bottom:8px;">📄 ${doc.title}</h3>
      <div style="background:#fff;border:2px solid #244f3b;border-radius:14px;padding:18px;font-size:13.5px;line-height:1.65;">
        <div style="font-size:12px;color:#5a665f;margin-bottom:8px;">Tài liệu minh họa cho lô <strong class="mono">${b.code}</strong> • SKU <strong class="mono">${b.sku}</strong></div>
        <div>${doc.detail}</div>
        <div style="display:inline-block;margin-top:12px;border:2px solid #b42318;color:#b42318;font-weight:900;font-size:11.5px;padding:4px 10px;border-radius:6px;transform:rotate(-3deg);">${doc.stamp}</div>
      </div>
    `;
    document.getElementById("certModal").classList.add("open");
  };

  window.openWarrantyModal = function (batchCode) {
    document.getElementById("certModalBody").innerHTML = `
      <h3 style="color:#244f3b;margin-bottom:8px;">🛡️ Trải nghiệm đăng ký bảo hành</h3>
      <p style="font-size:14px;color:#5a665f;margin-bottom:12px;">Thử xác nhận đăng ký bảo hành 14 ngày cho lô mẫu <strong class="mono">${batchCode}</strong>.</p>
      <button class="btn btn-primary" style="width:100%;" onclick="confirmWarranty('${batchCode}')">Xác nhận đăng ký mẫu</button>
    `;
    document.getElementById("certModal").classList.add("open");
  };

  window.confirmWarranty = function (batchCode) {
    document.getElementById("certModal").classList.remove("open");
    showToast(`✓ Đã hoàn tất đăng ký bảo hành mô phỏng cho lô ${batchCode}.`);
  };

  window.closeCertModal = () => document.getElementById("certModal").classList.remove("open");

  // 5. CART & CHECKOUT
  window.addToCart = function (id) {
    const existing = state.cart.find((c) => c.id === id);
    if (existing) existing.qty += 1;
    else state.cart.push({ id, qty: 1 });
    saveCart();
    renderCart();
    const p = DATA.products.find((x) => x.id === id);
    showToast(`✓ Đã thêm "${p.nameEn}" vào giỏ hàng!`);
  };

  window.updateQty = function (id, delta) {
    const item = state.cart.find((c) => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) state.cart = state.cart.filter((c) => c.id !== id);
    saveCart();
    renderCart();
  };

  window.applyPromo = function () {
    const code = (document.getElementById("promoInput").value || "").trim().toUpperCase();
    if (!code) {
      state.promoCode = "";
      renderCart();
      return;
    }
    if (!DATA.brand.promoCodes[code]) {
      showToast("Mã không hợp lệ! Thử mã: MINI80 hoặc LANHLAB15");
      return;
    }
    state.promoCode = code;
    renderCart();
    showToast(`✓ Đã áp dụng mã ${code}!`);
  };

  function calcTotals() {
    const subtotal = state.cart.reduce((sum, item) => {
      const p = DATA.products.find((x) => x.id === item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
    let discount = 0;
    let promoNote = "";
    if (state.promoCode && DATA.brand.promoCodes[state.promoCode]) {
      const rule = DATA.brand.promoCodes[state.promoCode];
      if (subtotal >= rule.minOrder) {
        discount = rule.type === "fixed" ? rule.value : Math.round(subtotal * rule.value);
        promoNote = rule.label;
      } else {
        promoNote = `Cần đơn từ ${fmtVND(rule.minOrder)} để dùng mã ${state.promoCode}`;
      }
    }
    const freeShip = subtotal >= DATA.brand.freeShipThreshold || subtotal === 0;
    const shipFee = subtotal === 0 ? 0 : (freeShip ? 0 : 25000);
    const total = Math.max(0, subtotal - discount + shipFee);
    return { subtotal, discount, shipFee, freeShip, total, promoNote };
  }

  function renderCart() {
    const count = state.cart.reduce((s, x) => s + x.qty, 0);
    document.getElementById("cartCount").textContent = count;
    const itemsEl = document.getElementById("cartItems");
    const totals = calcTotals();

    const fsBar = document.getElementById("freeShipMsg");
    if (totals.subtotal === 0) {
      fsBar.innerHTML = `Miễn phí vận chuyển cho đơn từ <strong>${fmtVND(DATA.brand.freeShipThreshold)}</strong> 🌿`;
    } else if (totals.freeShip) {
      fsBar.innerHTML = `🎉 Chúc mừng! Đơn hàng của bạn đã được <strong>FREESHIP toàn quốc</strong>!`;
    } else {
      fsBar.innerHTML = `Mua thêm <strong>${fmtVND(DATA.brand.freeShipThreshold - totals.subtotal)}</strong> để được <strong>Freeship</strong> nhé!`;
    }

    if (!state.cart.length) {
      itemsEl.innerHTML = `
        <div style="text-align:center;padding:40px 10px;color:#5a665f;">
          <div style="font-size:36px;margin-bottom:8px;">🌿</div>
          <strong>Giỏ hàng đang trống</strong>
          <p style="font-size:13px;margin:6px 0 14px;">Bắt đầu an tâm với Bộ Starter Kit 14 ngày chỉ 139.000đ!</p>
          <button class="btn btn-primary btn-sm" onclick="addToCart('LL-KIT-00')">+ Thêm Starter Kit 139k</button>
        </div>
      `;
    } else {
      itemsEl.innerHTML = state.cart.map((item) => {
        const p = DATA.products.find((x) => x.id === item.id);
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.nameEn}" />
            <div>
              <strong style="font-size:13px;display:block;line-height:1.3;">${p.nameEn}</strong>
              <span style="font-size:11.5px;color:#5a665f;">${p.volume} • ${fmtVND(p.price)}</span>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;">
                <div class="qty-ctrl">
                  <button onclick="updateQty('${p.id}', -1)">−</button>
                  <span>${item.qty}</span>
                  <button onclick="updateQty('${p.id}', 1)">+</button>
                </div>
                <strong style="color:#244f3b;font-size:13.5px;">${fmtVND(p.price * item.qty)}</strong>
              </div>
            </div>
          </div>
        `;
      }).join("");
    }

    document.getElementById("cartSummary").innerHTML = `
      <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px;"><span>Tạm tính</span><span>${fmtVND(totals.subtotal)}</span></div>
      ${totals.discount > 0 ? `<div style="display:flex;justify-content:space-between;font-size:13px;color:#244f3b;font-weight:700;margin-bottom:4px;"><span>Giảm giá (${state.promoCode})</span><span>-${fmtVND(totals.discount)}</span></div>` : ""}
      ${totals.promoNote && totals.discount === 0 ? `<div style="font-size:11.5px;color:#b45309;margin-bottom:4px;">${totals.promoNote}</div>` : ""}
      <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px;"><span>Phí vận chuyển</span><span>${totals.shipFee === 0 ? "Miễn phí" : fmtVND(totals.shipFee)}</span></div>
      <div style="display:flex;justify-content:space-between;font-size:17px;font-weight:900;color:#244f3b;padding-top:8px;border-top:1px solid #dce5df;"><span>Tổng thanh toán</span><span>${fmtVND(totals.total)}</span></div>
    `;
  }

  window.openCart = () => document.getElementById("cartDrawerOverlay").classList.add("open");
  window.closeCart = () => document.getElementById("cartDrawerOverlay").classList.remove("open");

  window.openCheckout = function () {
    if (!state.cart.length) {
      showToast("Giỏ hàng đang trống — hãy thêm sản phẩm trước nhé!");
      return;
    }
    const totals = calcTotals();
    document.getElementById("checkoutTotal").textContent = fmtVND(totals.total);
    closeCart();
    document.getElementById("checkoutModal").classList.add("open");
  };
  window.closeCheckout = () => document.getElementById("checkoutModal").classList.remove("open");

  window.submitOrder = function (e) {
    e.preventDefault();
    const orderId = "LL" + Math.floor(100000 + Math.random() * 900000);
    state.cart = [];
    state.promoCode = "";
    saveCart();
    renderCart();
    closeCheckout();
    document.getElementById("certModalBody").innerHTML = `
      <div style="text-align:center;padding:10px;">
        <div style="font-size:44px;margin-bottom:8px;">🎉</div>
        <h3 style="color:#244f3b;font-size:20px;">Đã tạo đơn hàng mẫu</h3>
        <p style="font-size:14px;color:#5a665f;margin:8px 0 14px;">
          Mã đơn mô phỏng của bạn là <strong class="mono">${orderId}</strong>.
        </p>
      </div>
    `;
    document.getElementById("certModal").classList.add("open");
  };

  // 6. RENDER REVIEWS & FAQ
  function renderReviewsAndFAQ() {
    document.getElementById("reviewsGrid").innerHTML = DATA.reviews.map((r) => `
      <div class="review-card">
        <div style="color:#f59e0b;font-size:15px;">${"★".repeat(r.rating)}</div>
        <p style="font-size:13.5px;color:#1b221e;flex:1;">"${r.text}"</p>
        <div style="padding-top:8px;border-top:1px dashed #dce5df;">
          <strong style="font-size:13.5px;display:block;color:#244f3b;">${r.name}</strong>
          <small style="font-size:11.5px;color:#5a665f;">✓ ${r.tag}</small>
        </div>
      </div>
    `).join("");

    document.getElementById("faqList").innerHTML = DATA.faqs.map((f, i) => `
      <div class="faq-item ${i === 0 ? "open" : ""}">
        <button class="faq-q" onclick="this.parentElement.classList.toggle('open')">
          <span>${f.q}</span>
          <span>+</span>
        </button>
        <div class="faq-a">${f.a}</div>
      </div>
    `).join("");
  }

  // 7. GENTLE SCROLL-REVEAL & GLASS NAVBAR ELEVATION
  function initBreezeMotion() {
    const nav = document.getElementById("mainNav");
    window.addEventListener("scroll", () => {
      if (nav) nav.classList.toggle("scrolled", window.scrollY > 18);
    }, { passive: true });

    const revealEls = document.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // 8. GENTLE FALLING LEAVES EFFECT (3 ORGANIC BOTANICAL SHAPES)
  function initFallingLeaves() {
    const container = document.getElementById("fallingLeaves");
    if (!container) return;

    const leafSVGs = [
      // Slender tea/willow leaf
      (color) => `<svg width="26" height="26" viewBox="0 0 32 32" fill="none"><path d="M27 5C18 6 9 13 6 26C17 24 25 16 27 5Z" fill="${color}"/><path d="M7 25C13 19 19 13 26 6" stroke="rgba(255,255,255,0.55)" stroke-width="1" stroke-linecap="round"/></svg>`,
      // Soft centella / rounded botanical leaf
      (color) => `<svg width="24" height="24" viewBox="0 0 32 32" fill="none"><path d="M16 5C9 7 5 14 7 21C9 26 16 27 21 24C26 20 27 12 22 7C20 5.5 18 5 16 5Z" fill="${color}"/><path d="M16 26C16 20 16 14 17 9" stroke="rgba(255,255,255,0.5)" stroke-width="1" stroke-linecap="round"/></svg>`,
      // Delicate small petal-leaf
      (color) => `<svg width="20" height="20" viewBox="0 0 28 28" fill="none"><path d="M22 6C14 7 8 12 6 22C15 21 21 15 22 6Z" fill="${color}"/></svg>`
    ];

    const colors = ["#7cab8f", "#9bc4ab", "#b7d8c3", "#68987c", "#c8e2d1"];
    const totalLeaves = 14;
    let html = "";

    for (let i = 0; i < totalLeaves; i++) {
      const leftPct = (i * (100 / totalLeaves) + (i % 3) * 3.5) % 98;
      const fallDur = (17 + (i % 5) * 3.2).toFixed(1);
      const flutterDur = (4.2 + (i % 4) * 1.1).toFixed(1);
      const delay = -(i * 2.1).toFixed(1);
      const drift = (i % 2 === 0 ? 1 : -1) * (60 + (i % 4) * 28);
      const scale = (0.72 + (i % 4) * 0.16).toFixed(2);
      const opacity = (0.24 + (i % 3) * 0.08).toFixed(2);
      const color = colors[i % colors.length];
      const svg = leafSVGs[i % leafSVGs.length](color);

      html += `
        <div class="leaf-fall-wrap" style="left:${leftPct.toFixed(1)}%;animation-duration:${fallDur}s;animation-delay:${delay}s;--wind-drift:${drift}px;--leaf-op:${opacity};">
          <span class="leaf-flutter" style="animation-duration:${flutterDur}s;animation-delay:${(delay / 2).toFixed(1)}s;">
            <span style="display:inline-block;transform:scale(${scale});">${svg}</span>
          </span>
        </div>
      `;
    }
    container.innerHTML = html;
  }

  let leavesActive = true;
  window.toggleLeaves = function () {
    leavesActive = !leavesActive;
    const layer = document.getElementById("fallingLeaves");
    const btn = document.getElementById("leafToggleBtn");
    if (layer) layer.classList.toggle("paused", !leavesActive);
    if (btn) btn.textContent = leavesActive ? "🍃 Lá rơi: Bật" : "🍃 Lá rơi: Tắt";
  };

  // INIT
  renderProducts();
  renderRoutine();
  renderBatch("B260501");
  renderCart();
  renderReviewsAndFAQ();
  initBreezeMotion();
  initFallingLeaves();
})();
