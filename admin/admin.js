/**
 * POSSIBLE SOLUTIONS SDN BHD - Admin CMS Controller (English)
 * Connects to Cloudflare Pages Functions (/api/auth/* and /api/admin/*)
 */

const state = {
  products: [],
  partners: [],
  company: {},
  productFilter: "all",
  productSearch: "",
  partnerFilter: "all",
  editingProductImages: [],
  editingProductSpecs: [],
  bindings: { db: false, media: false },
};

const CATEGORY_LABELS = {
  "pos-systems": "POS Hardware",
  printers: "Thermal Printers",
  drawers: "Cash Drawers",
  scanners: "Scanners",
};

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function resolvePreviewUrl(url) {
  const clean = String(url || "").trim();
  if (!clean) return "";
  if (clean.startsWith("http://") || clean.startsWith("https://") || clean.startsWith("/")) {
    return clean;
  }
  return `../${clean}`;
}

function showToast(message, type = "success") {
  const el = document.getElementById("admin-toast");
  if (!el) return;
  const styles =
    type === "error"
      ? "bg-red-600 text-white border-red-400"
      : type === "info"
      ? "bg-navy-900 text-white border-slate-700"
      : "bg-navy-950 text-white border-emerald-500/60";

  el.className = `fixed top-5 right-5 z-[100] flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-2xl border text-xs sm:text-sm font-bold transition-all ${styles}`;
  el.innerHTML = `<span>${type === "error" ? "❌" : type === "info" ? "⏳" : "✅"}</span><span>${escapeHtml(message)}</span>`;
  el.classList.remove("hidden");

  clearTimeout(window.__adminToastTimer);
  window.__adminToastTimer = setTimeout(() => {
    el.classList.add("hidden");
  }, 3500);
}

async function apiJson(url, options = {}) {
  const res = await fetch(url, {
    credentials: "same-origin",
    headers: {
      ...(options.body && !(options.body instanceof FormData) ? { "Content-Type": "application/json" } : {}),
      ...(options.headers || {}),
    },
    ...options,
  });

  const text = await res.text();
  let data = {};
  try {
    data = JSON.parse(text);
  } catch {
    data = { ok: false, error: text || `HTTP ${res.status}` };
  }

  if (!res.ok || data.ok === false) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

function showView(viewId) {
  ["view-loading", "view-bindings-help", "view-setup", "view-login", "view-dashboard"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("hidden", id !== viewId);
  });
}

// ==================== INITIALIZATION ====================

async function bootAdmin() {
  showView("view-loading");
  try {
    const status = await apiJson("/api/auth/status");
    state.bindings = status.bindings || { db: false, media: false };

    if (!state.bindings.db) {
      showView("view-bindings-help");
      return;
    }

    if (!status.initialized) {
      showView("view-setup");
      return;
    }

    if (!status.authenticated) {
      showView("view-login");
      return;
    }

    enterDashboard(status.user);
  } catch (err) {
    showView("view-bindings-help");
  }
}

async function enterDashboard(user) {
  const userLabel = document.getElementById("admin-username-label");
  if (userLabel && user?.username) userLabel.textContent = user.username;

  const r2Warn = document.getElementById("r2-warning-banner");
  if (r2Warn) r2Warn.classList.toggle("hidden", Boolean(state.bindings.media));

  showView("view-dashboard");
  await loadAllData();
}

async function loadAllData() {
  try {
    const [prodRes, partRes, compRes] = await Promise.all([
      apiJson("/api/admin/products"),
      apiJson("/api/admin/partners"),
      apiJson("/api/admin/company"),
    ]);

    state.products = prodRes.products || [];
    state.partners = partRes.partners || [];
    state.company = compRes.company || {};

    renderProductsList();
    renderPartnersList();
    populateCompanyForm();
  } catch (err) {
    showToast(`Failed to load data: ${err.message}`, "error");
  }
}

// ==================== AUTH HANDLERS ====================

function setupAuthForms() {
  const setupForm = document.getElementById("form-setup");
  if (setupForm) {
    setupForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const errBox = document.getElementById("setup-error");
      errBox.classList.add("hidden");

      const username = setupForm.username.value.trim();
      const password = setupForm.password.value;
      const confirm = setupForm.confirmPassword.value;

      if (password !== confirm) {
        errBox.textContent = "Passwords do not match. Please try again.";
        errBox.classList.remove("hidden");
        return;
      }

      try {
        const res = await apiJson("/api/auth/setup", {
          method: "POST",
          body: JSON.stringify({ username, password }),
        });
        showToast("Admin account created!");
        await enterDashboard(res.user);
      } catch (err) {
        errBox.textContent = err.message;
        errBox.classList.remove("hidden");
      }
    });
  }

  const loginForm = document.getElementById("form-login");
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const errBox = document.getElementById("login-error");
      errBox.classList.add("hidden");

      try {
        const res = await apiJson("/api/auth/login", {
          method: "POST",
          body: JSON.stringify({
            username: loginForm.username.value.trim(),
            password: loginForm.password.value,
          }),
        });
        loginForm.reset();
        showToast("Signed in successfully!");
        await enterDashboard(res.user);
      } catch (err) {
        errBox.textContent = err.message;
        errBox.classList.remove("hidden");
      }
    });
  }

  const logoutBtn = document.getElementById("btn-logout");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      try {
        await apiJson("/api/auth/logout", { method: "POST" });
      } catch {}
      showView("view-login");
      showToast("Signed out safely", "info");
    });
  }

  const passForm = document.getElementById("form-password");
  if (passForm) {
    passForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const currentPassword = passForm.currentPassword.value;
      const newPassword = passForm.newPassword.value;
      const confirmNew = passForm.confirmNewPassword.value;

      if (newPassword !== confirmNew) {
        showToast("New passwords do not match", "error");
        return;
      }

      try {
        await apiJson("/api/auth/password", {
          method: "POST",
          body: JSON.stringify({ currentPassword, newPassword }),
        });
        passForm.reset();
        showToast("Admin password updated!");
      } catch (err) {
        showToast(err.message, "error");
      }
    });
  }
}

// ==================== NAVIGATION TABS ====================

function setupNavigation() {
  document.querySelectorAll(".admin-nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-nav-tab");
      document.querySelectorAll(".admin-nav-btn").forEach((b) => {
        b.classList.remove("tab-active");
        b.classList.add("text-slate-600", "hover:bg-slate-100");
      });
      btn.classList.add("tab-active");
      btn.classList.remove("text-slate-600", "hover:bg-slate-100");

      document.querySelectorAll(".admin-tab-panel").forEach((panel) => {
        panel.classList.toggle("hidden", panel.id !== `tab-${target}`);
      });
    });
  });

  // Product modal language tabs
  document.querySelectorAll(".prod-lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-prod-lang");
      document.querySelectorAll(".prod-lang-btn").forEach((b) => {
        b.classList.toggle("lang-pill-active", b === btn);
        b.classList.toggle("text-slate-600", b !== btn);
      });
      document.querySelectorAll("[data-prod-lang-panel]").forEach((p) => {
        p.classList.toggle("hidden", p.getAttribute("data-prod-lang-panel") !== lang);
      });
    });
  });

  // Partner modal language tabs
  document.querySelectorAll(".partner-lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-partner-lang");
      document.querySelectorAll(".partner-lang-btn").forEach((b) => {
        b.classList.toggle("lang-pill-active", b === btn);
        b.classList.toggle("text-slate-600", b !== btn);
      });
      document.querySelectorAll("[data-partner-lang-panel]").forEach((p) => {
        p.classList.toggle("hidden", p.getAttribute("data-partner-lang-panel") !== lang);
      });
    });
  });
}

// ==================== R2 IMAGE UPLOAD HELPER ====================

async function uploadImageToR2(file, folder) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", folder);

  showToast(`Uploading ${file.name}...`, "info");
  const res = await apiJson("/api/admin/upload", {
    method: "POST",
    body: formData,
  });
  return res.url;
}

// ==================== PRODUCTS MANAGEMENT ====================

function renderProductsList() {
  const container = document.getElementById("admin-products-list");
  if (!container) return;

  const q = state.productSearch.toLowerCase();
  const list = state.products.filter((p) => {
    if (state.productFilter !== "all" && p.category !== state.productFilter) return false;
    if (q) {
      const hay = `${p.model} ${p.name_en} ${p.name_zh} ${p.name_ms}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (list.length === 0) {
    container.innerHTML = `
      <div class="col-span-full bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-500">
        <p class="text-sm font-bold">No matching products found</p>
      </div>
    `;
    return;
  }

  container.innerHTML = list
    .map((p) => {
      const mainImg = p.images && p.images[0] ? resolvePreviewUrl(p.images[0]) : "";
      const catLabel = CATEGORY_LABELS[p.category] || p.category;
      return `
      <div class="bg-white rounded-2xl border ${p.is_active ? "border-slate-200" : "border-slate-200 opacity-65"} overflow-hidden shadow-xs flex flex-col justify-between">
        <div>
          <div class="relative h-44 bg-slate-50 border-b border-slate-100 flex items-center justify-center p-4">
            ${
              mainImg
                ? `<img src="${escapeHtml(mainImg)}" alt="${escapeHtml(p.name_en)}" class="max-h-full max-w-full object-contain">`
                : `<span class="text-xs text-slate-400 font-bold">No Photo</span>`
            }
            <div class="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
              <span class="px-2 py-0.5 rounded-full bg-navy-900 text-white font-mono text-[10px] font-bold">${escapeHtml(p.model)}</span>
              ${p.featured ? `<span class="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold">⭐ Flagship</span>` : ""}
              ${!p.is_active ? `<span class="px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-bold">Hidden</span>` : ""}
            </div>
            <span class="absolute bottom-2 right-2.5 text-[10px] font-bold text-slate-500 bg-white/90 px-2 py-0.5 rounded-md border border-slate-200">
              ${(p.images || []).length} photos · ${(p.specs || []).length} specs
            </span>
          </div>

          <div class="p-4">
            <div class="flex items-center justify-between text-[11px] font-bold text-emerald-700 mb-1">
              <span>${escapeHtml(catLabel)}</span>
              <span class="text-slate-400 font-mono">Order: ${p.sort_order}</span>
            </div>
            <h3 class="text-sm font-black text-navy-900 leading-snug">${escapeHtml(p.name_en)}</h3>
            ${p.name_zh ? `<div class="text-xs text-slate-500 mt-0.5">${escapeHtml(p.name_zh)}</div>` : ""}
          </div>
        </div>

        <div class="px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
          <button onclick="toggleProductActive('${escapeHtml(p.id)}')" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition ${
            p.is_active
              ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
              : "bg-slate-200 text-slate-600 border-slate-300 hover:bg-slate-300"
          }">
            ${p.is_active ? "🟢 Published" : "⚪ Hidden"}
          </button>
          <div class="flex items-center gap-1.5">
            <button onclick="openProductModal('${escapeHtml(p.id)}')" class="px-3 py-1.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold transition">Edit</button>
            <button onclick="deleteProduct('${escapeHtml(p.id)}')" class="px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs font-bold transition">Delete</button>
          </div>
        </div>
      </div>
    `;
    })
    .join("");
}

window.toggleProductActive = async function (id) {
  const product = state.products.find((p) => p.id === id);
  if (!product) return;
  try {
    const res = await apiJson("/api/admin/products", {
      method: "POST",
      body: JSON.stringify({ ...product, is_active: !product.is_active }),
    });
    const idx = state.products.findIndex((p) => p.id === id);
    if (idx !== -1) state.products[idx] = res.product;
    renderProductsList();
    showToast(res.product.is_active ? "Product is now visible on website" : "Product hidden from website");
  } catch (err) {
    showToast(err.message, "error");
  }
};

window.deleteProduct = async function (id) {
  const product = state.products.find((p) => p.id === id);
  if (!product) return;
  if (!confirm(`Permanently delete "${product.name_en}"?\n(Tip: If you only want to hide it temporarily, click "Published" to switch it to Hidden.)`)) {
    return;
  }
  try {
    await apiJson(`/api/admin/products?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    state.products = state.products.filter((p) => p.id !== id);
    renderProductsList();
    showToast("Product deleted");
  } catch (err) {
    showToast(err.message, "error");
  }
};

window.openProductModal = function (id = null) {
  const modal = document.getElementById("modal-product");
  const form = document.getElementById("form-product");
  const titleEl = document.getElementById("modal-product-title");
  if (!modal || !form) return;

  form.reset();
  document.querySelector('[data-prod-lang="en"]')?.click();

  if (id) {
    const p = state.products.find((item) => item.id === id);
    if (!p) return;
    titleEl.textContent = `Edit Product: ${p.model}`;
    form.id.value = p.id;
    form.model.value = p.model || "";
    form.category.value = p.category || "pos-systems";
    form.sort_order.value = p.sort_order ?? 100;
    form.badge_color.value = p.badge_color || "bg-emerald-600";
    form.featured.checked = Boolean(p.featured);
    form.is_active.checked = Boolean(p.is_active);
    form.name_en.value = p.name_en || "";
    form.name_zh.value = p.name_zh || "";
    form.name_ms.value = p.name_ms || "";
    form.badge_en.value = p.badge_en || "";
    form.badge_zh.value = p.badge_zh || "";
    form.badge_ms.value = p.badge_ms || "";
    form.desc_en.value = p.desc_en || "";
    form.desc_zh.value = p.desc_zh || "";
    form.desc_ms.value = p.desc_ms || "";

    state.editingProductImages = [...(p.images || [])];
    state.editingProductSpecs = (p.specs || []).map((s) => ({
      key_en: s.key_en || "",
      key_zh: s.key_zh || "",
      key_ms: s.key_ms || "",
      val_en: s.val_en || "",
      val_zh: s.val_zh || "",
      val_ms: s.val_ms || "",
      showI18n: Boolean(s.key_zh || s.key_ms || s.val_zh || s.val_ms),
    }));
  } else {
    titleEl.textContent = "Add New Product";
    form.id.value = "";
    form.sort_order.value = (state.products.length + 1) * 10;
    form.is_active.checked = true;
    form.featured.checked = false;
    state.editingProductImages = [];
    state.editingProductSpecs = [
      { key_en: "Model", val_en: "", key_zh: "", val_zh: "", key_ms: "", val_ms: "", showI18n: false },
    ];
  }

  renderProductImagesEditor();
  renderProductSpecsEditor();

  modal.classList.remove("hidden");
  modal.classList.add("flex");
};

window.closeProductModal = function () {
  const modal = document.getElementById("modal-product");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
};

function renderProductImagesEditor() {
  const container = document.getElementById("product-images-editor");
  if (!container) return;

  if (state.editingProductImages.length === 0) {
    container.innerHTML = `<div class="col-span-full py-6 text-center text-xs text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-300">No photos yet. Click "+ Upload Photos" above to add images.</div>`;
    return;
  }

  container.innerHTML = state.editingProductImages
    .map(
      (url, idx) => `
      <div class="relative rounded-xl border ${idx === 0 ? "border-emerald-500 ring-2 ring-emerald-500/20" : "border-slate-200"} bg-slate-50 p-2 flex flex-col gap-1.5">
        <div class="h-24 flex items-center justify-center bg-white rounded-lg p-1 overflow-hidden">
          <img src="${escapeHtml(resolvePreviewUrl(url))}" alt="Img ${idx + 1}" class="max-h-full max-w-full object-contain">
        </div>
        <div class="flex items-center justify-between gap-1">
          ${
            idx === 0
              ? `<span class="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">Main</span>`
              : `<button type="button" onclick="setMainProductImage(${idx})" class="text-[10px] font-bold text-slate-600 hover:text-emerald-700 bg-white border border-slate-200 px-1.5 py-0.5 rounded">Set Main</button>`
          }
          <button type="button" onclick="removeProductImage(${idx})" class="text-[10px] font-bold text-red-600 hover:bg-red-50 px-1.5 py-0.5 rounded">Remove</button>
        </div>
      </div>
    `
    )
    .join("");
}

window.setMainProductImage = function (idx) {
  if (idx <= 0 || idx >= state.editingProductImages.length) return;
  const [item] = state.editingProductImages.splice(idx, 1);
  state.editingProductImages.unshift(item);
  renderProductImagesEditor();
};

window.removeProductImage = function (idx) {
  state.editingProductImages.splice(idx, 1);
  renderProductImagesEditor();
};

function renderProductSpecsEditor() {
  const container = document.getElementById("product-specs-editor");
  if (!container) return;

  if (state.editingProductSpecs.length === 0) {
    container.innerHTML = `<div class="py-4 text-center text-xs text-slate-400">No specifications yet. Click "+ Add Spec Row".</div>`;
    return;
  }

  container.innerHTML = state.editingProductSpecs
    .map(
      (row, idx) => `
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
          <input type="text" value="${escapeHtml(row.key_en)}" oninput="updateSpecField(${idx}, 'key_en', this.value)" placeholder="Spec Name (EN) e.g. CPU" class="sm:col-span-4 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold">
          <input type="text" value="${escapeHtml(row.val_en)}" oninput="updateSpecField(${idx}, 'val_en', this.value)" placeholder="Spec Value (EN) e.g. Intel Core i5" class="sm:col-span-6 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs">
          <div class="sm:col-span-2 flex items-center justify-end gap-1">
            <button type="button" onclick="toggleSpecI18n(${idx})" class="px-2 py-1 rounded-lg text-[10px] font-bold border ${row.showI18n ? "bg-navy-900 text-white border-navy-900" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"}" title="Chinese / BM translations">i18n</button>
            <button type="button" onclick="removeSpecRow(${idx})" class="px-2 py-1 rounded-lg text-[10px] font-bold bg-red-50 text-red-600 hover:bg-red-100">Del</button>
          </div>
        </div>
        ${
          row.showI18n
            ? `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-200/80">
            <input type="text" value="${escapeHtml(row.key_zh)}" oninput="updateSpecField(${idx}, 'key_zh', this.value)" placeholder="Spec Name (Chinese - optional)" class="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs">
            <input type="text" value="${escapeHtml(row.val_zh)}" oninput="updateSpecField(${idx}, 'val_zh', this.value)" placeholder="Spec Value (Chinese - optional)" class="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs">
            <input type="text" value="${escapeHtml(row.key_ms)}" oninput="updateSpecField(${idx}, 'key_ms', this.value)" placeholder="Spec Name (BM - optional)" class="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs">
            <input type="text" value="${escapeHtml(row.val_ms)}" oninput="updateSpecField(${idx}, 'val_ms', this.value)" placeholder="Spec Value (BM - optional)" class="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs">
          </div>
        `
            : ""
        }
      </div>
    `
    )
    .join("");
}

window.updateSpecField = function (idx, field, val) {
  if (state.editingProductSpecs[idx]) {
    state.editingProductSpecs[idx][field] = val;
  }
};

window.toggleSpecI18n = function (idx) {
  if (state.editingProductSpecs[idx]) {
    state.editingProductSpecs[idx].showI18n = !state.editingProductSpecs[idx].showI18n;
    renderProductSpecsEditor();
  }
};

window.removeSpecRow = function (idx) {
  state.editingProductSpecs.splice(idx, 1);
  renderProductSpecsEditor();
};

function setupProductEvents() {
  document.getElementById("btn-add-product")?.addEventListener("click", () => openProductModal(null));

  document.querySelectorAll(".prod-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.productFilter = btn.getAttribute("data-prod-filter");
      document.querySelectorAll(".prod-filter-btn").forEach((b) => {
        const active = b === btn;
        b.className = active
          ? "prod-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-bold bg-navy-900 text-white"
          : "prod-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200";
      });
      renderProductsList();
    });
  });

  document.getElementById("product-search-input")?.addEventListener("input", (e) => {
    state.productSearch = e.target.value.trim();
    renderProductsList();
  });

  document.getElementById("btn-add-spec-row")?.addEventListener("click", () => {
    state.editingProductSpecs.push({
      key_en: "",
      val_en: "",
      key_zh: "",
      val_zh: "",
      key_ms: "",
      val_ms: "",
      showI18n: false,
    });
    renderProductSpecsEditor();
  });

  document.getElementById("btn-add-product-img-url")?.addEventListener("click", () => {
    const input = document.getElementById("product-image-url-input");
    const url = input.value.trim();
    if (!url) return;
    state.editingProductImages.push(url);
    input.value = "";
    renderProductImagesEditor();
  });

  document.getElementById("product-image-file-input")?.addEventListener("change", async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    for (const file of files) {
      try {
        const url = await uploadImageToR2(file, "products");
        state.editingProductImages.push(url);
        renderProductImagesEditor();
        showToast("Photo uploaded!");
      } catch (err) {
        showToast(err.message, "error");
      }
    }
    e.target.value = "";
  });

  document.getElementById("form-product")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    const payload = {
      id: form.id.value.trim(),
      model: form.model.value.trim(),
      category: form.category.value,
      sort_order: Number(form.sort_order.value || 100),
      badge_color: form.badge_color.value,
      featured: form.featured.checked,
      is_active: form.is_active.checked,
      name_en: form.name_en.value.trim(),
      name_zh: form.name_zh.value.trim(),
      name_ms: form.name_ms.value.trim(),
      badge_en: form.badge_en.value.trim(),
      badge_zh: form.badge_zh.value.trim(),
      badge_ms: form.badge_ms.value.trim(),
      desc_en: form.desc_en.value.trim(),
      desc_zh: form.desc_zh.value.trim(),
      desc_ms: form.desc_ms.value.trim(),
      images: state.editingProductImages,
      specs: state.editingProductSpecs.map(({ showI18n, ...rest }) => rest),
    };

    try {
      const res = await apiJson("/api/admin/products", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      const idx = state.products.findIndex((p) => p.id === res.product.id);
      if (idx !== -1) {
        state.products[idx] = res.product;
      } else {
        state.products.push(res.product);
      }
      state.products.sort((a, b) => a.sort_order - b.sort_order);
      renderProductsList();
      closeProductModal();
      showToast("Product saved and synced live!");
    } catch (err) {
      showToast(err.message, "error");
    }
  });
}

// ==================== PARTNERS & MERCHANTS MANAGEMENT ====================

function renderPartnersList() {
  const container = document.getElementById("admin-partners-list");
  if (!container) return;

  const list = state.partners.filter((p) => {
    if (state.partnerFilter !== "all" && p.type !== state.partnerFilter) return false;
    return true;
  });

  if (list.length === 0) {
    container.innerHTML = `
      <div class="col-span-full bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-500">
        <p class="text-sm font-bold">No clients or partners found</p>
      </div>
    `;
    return;
  }

  container.innerHTML = list
    .map(
      (p) => `
      <div class="bg-white rounded-2xl border ${p.is_active ? "border-slate-200" : "border-slate-200 opacity-65"} p-4 shadow-xs flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-1 mb-2.5">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${
              p.type === "merchant"
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-blue-50 text-blue-700 border border-blue-200"
            }">
              ${p.type === "merchant" ? "🍽️ Merchant" : "💻 POS Partner"}
            </span>
            <span class="text-[10px] text-slate-400 font-mono">Order: ${p.sort_order}</span>
          </div>
          <div class="h-24 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-2.5 mb-3">
            <img src="${escapeHtml(resolvePreviewUrl(p.logo_url))}" alt="${escapeHtml(p.name_en)}" class="max-h-full max-w-full object-contain">
          </div>
          <h4 class="text-sm font-black text-navy-900 truncate">${escapeHtml(p.name_en)}</h4>
          <p class="text-[11px] text-slate-500 truncate mt-0.5">${escapeHtml(p.subtitle_en || p.subtitle_zh || "-")}</p>
        </div>

        <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-1.5">
          <button onclick="togglePartnerActive('${escapeHtml(p.id)}')" class="px-2 py-1 rounded-lg text-[10px] font-bold border ${
            p.is_active
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : "bg-slate-200 text-slate-600 border-slate-300"
          }">
            ${p.is_active ? "🟢 Visible" : "⚪ Hidden"}
          </button>
          <div class="flex items-center gap-1">
            <button onclick="openPartnerModal('${escapeHtml(p.id)}')" class="px-2.5 py-1 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-[11px] font-bold">Edit</button>
            <button onclick="deletePartner('${escapeHtml(p.id)}')" class="px-2 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-[11px] font-bold">Del</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

window.togglePartnerActive = async function (id) {
  const partner = state.partners.find((p) => p.id === id);
  if (!partner) return;
  try {
    const res = await apiJson("/api/admin/partners", {
      method: "POST",
      body: JSON.stringify({ ...partner, is_active: !partner.is_active }),
    });
    const idx = state.partners.findIndex((p) => p.id === id);
    if (idx !== -1) state.partners[idx] = res.partner;
    renderPartnersList();
    showToast(res.partner.is_active ? "Now visible on website" : "Hidden from website");
  } catch (err) {
    showToast(err.message, "error");
  }
};

window.deletePartner = async function (id) {
  const partner = state.partners.find((p) => p.id === id);
  if (!partner) return;
  if (!confirm(`Delete "${partner.name_en}"?`)) return;
  try {
    await apiJson(`/api/admin/partners?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    state.partners = state.partners.filter((p) => p.id !== id);
    renderPartnersList();
    showToast("Deleted successfully");
  } catch (err) {
    showToast(err.message, "error");
  }
};

function updatePartnerLogoPreview(url) {
  const img = document.getElementById("partner-logo-preview");
  const empty = document.getElementById("partner-logo-empty");
  if (!img || !empty) return;
  if (url) {
    img.src = resolvePreviewUrl(url);
    img.classList.remove("hidden");
    empty.classList.add("hidden");
  } else {
    img.src = "";
    img.classList.add("hidden");
    empty.classList.remove("hidden");
  }
}

window.openPartnerModal = function (id = null) {
  const modal = document.getElementById("modal-partner");
  const form = document.getElementById("form-partner");
  const titleEl = document.getElementById("modal-partner-title");
  if (!modal || !form) return;

  form.reset();
  document.querySelector('[data-partner-lang="en"]')?.click();

  if (id) {
    const p = state.partners.find((item) => item.id === id);
    if (!p) return;
    titleEl.textContent = `Edit: ${p.name_en}`;
    form.id.value = p.id;
    form.type.value = p.type;
    form.accent_color.value = p.accent_color || "emerald";
    form.sort_order.value = p.sort_order ?? 100;
    form.is_active.checked = Boolean(p.is_active);
    form.logo_url.value = p.logo_url || "";
    form.name_en.value = p.name_en || "";
    form.name_zh.value = p.name_zh || "";
    form.name_ms.value = p.name_ms || "";
    form.subtitle_en.value = p.subtitle_en || "";
    form.subtitle_zh.value = p.subtitle_zh || "";
    form.subtitle_ms.value = p.subtitle_ms || "";
    form.badge_en.value = p.badge_en || "";
    form.badge_zh.value = p.badge_zh || "";
    form.badge_ms.value = p.badge_ms || "";
    form.location_en.value = p.location_en || "";
    form.location_zh.value = p.location_zh || "";
    form.location_ms.value = p.location_ms || "";
    updatePartnerLogoPreview(p.logo_url);
  } else {
    titleEl.textContent = "Add Client / Partner";
    form.id.value = "";
    form.type.value = state.partnerFilter === "partner" ? "partner" : "merchant";
    form.accent_color.value = form.type.value === "partner" ? "blue" : "emerald";
    form.sort_order.value = (state.partners.length + 1) * 10;
    form.is_active.checked = true;
    form.badge_en.value = form.type.value === "partner" ? "POS Partner" : "F&B Client";
    form.location_en.value = form.type.value === "partner" ? "Technology" : "Malaysia";
    updatePartnerLogoPreview("");
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
};

window.closePartnerModal = function () {
  const modal = document.getElementById("modal-partner");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
};

function setupPartnerEvents() {
  document.getElementById("btn-add-partner")?.addEventListener("click", () => openPartnerModal(null));

  document.querySelectorAll(".partner-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.partnerFilter = btn.getAttribute("data-partner-filter");
      document.querySelectorAll(".partner-filter-btn").forEach((b) => {
        const active = b === btn;
        b.className = active
          ? "partner-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-navy-900 text-white"
          : "partner-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50";
      });
      renderPartnersList();
    });
  });

  const form = document.getElementById("form-partner");
  form?.logo_url?.addEventListener("input", (e) => updatePartnerLogoPreview(e.target.value.trim()));

  document.getElementById("partner-logo-file-input")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await uploadImageToR2(file, "partners");
      form.logo_url.value = url;
      updatePartnerLogoPreview(url);
      showToast("Logo uploaded!");
    } catch (err) {
      showToast(err.message, "error");
    }
    e.target.value = "";
  });

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      id: form.id.value.trim(),
      type: form.type.value,
      accent_color: form.accent_color.value,
      sort_order: Number(form.sort_order.value || 100),
      is_active: form.is_active.checked,
      logo_url: form.logo_url.value.trim(),
      name_en: form.name_en.value.trim(),
      name_zh: form.name_zh.value.trim(),
      name_ms: form.name_ms.value.trim(),
      subtitle_en: form.subtitle_en.value.trim(),
      subtitle_zh: form.subtitle_zh.value.trim(),
      subtitle_ms: form.subtitle_ms.value.trim(),
      badge_en: form.badge_en.value.trim(),
      badge_zh: form.badge_zh.value.trim(),
      badge_ms: form.badge_ms.value.trim(),
      location_en: form.location_en.value.trim(),
      location_zh: form.location_zh.value.trim(),
      location_ms: form.location_ms.value.trim(),
    };

    try {
      const res = await apiJson("/api/admin/partners", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      const idx = state.partners.findIndex((p) => p.id === res.partner.id);
      if (idx !== -1) state.partners[idx] = res.partner;
      else state.partners.push(res.partner);
      state.partners.sort((a, b) => a.sort_order - b.sort_order);
      renderPartnersList();
      closePartnerModal();
      showToast("Saved and synced live!");
    } catch (err) {
      showToast(err.message, "error");
    }
  });
}

// ==================== COMPANY SETTINGS ====================

function populateCompanyForm() {
  const form = document.getElementById("form-company");
  if (!form || !state.company) return;
  const fields = [
    "companyName",
    "companyLegalName",
    "phone1Display",
    "phone2Display",
    "whatsappNumber",
    "email",
    "shortLocation",
    "shortLocationMobile",
    "address",
    "googleMapsUrl",
  ];
  fields.forEach((key) => {
    if (form[key] && state.company[key] !== undefined) {
      form[key].value = state.company[key];
    }
  });
}

function setupCompanyForm() {
  const form = document.getElementById("form-company");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      companyName: form.companyName.value.trim(),
      companyLegalName: form.companyLegalName.value.trim(),
      phone1Display: form.phone1Display.value.trim(),
      phone2Display: form.phone2Display.value.trim(),
      whatsappNumber: form.whatsappNumber.value.trim(),
      email: form.email.value.trim(),
      shortLocation: form.shortLocation.value.trim(),
      shortLocationMobile: form.shortLocationMobile.value.trim(),
      address: form.address.value.trim(),
      googleMapsUrl: form.googleMapsUrl.value.trim(),
    };

    try {
      const res = await apiJson("/api/admin/company", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      state.company = res.company;
      populateCompanyForm();
      showToast("Company info updated across the website!");
    } catch (err) {
      showToast(err.message, "error");
    }
  });
}

// ==================== BOOTSTRAP ====================

document.addEventListener("DOMContentLoaded", () => {
  setupAuthForms();
  setupNavigation();
  setupProductEvents();
  setupPartnerEvents();
  setupCompanyForm();
  bootAdmin();
});
