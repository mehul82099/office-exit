// Single editable marketplace configuration
const CONFIG = {
  COMMISSION_PERCENT: 10,
  WHATSAPP_NUMBER: "919999999999",
  BROKER_EMAIL: "deals@officeexit-placeholder.example",
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function waUrl(message) {
  return `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function formatINR(amount) {
  return `Rs ${Number(amount).toLocaleString("en-IN")}`;
}

// 1. Sync commission percentage across UI and transparency table
(function syncCommissionUI() {
  document.querySelectorAll(".js-commission-label").forEach((el) => {
    el.textContent = `${CONFIG.COMMISSION_PERCENT}%`;
  });

  const sampleSaleValues = [25000, 100000, 300000];
  const tbody = document.getElementById("commission-rows");
  if (tbody) {
    tbody.innerHTML = sampleSaleValues
      .map((val) => {
        const fee = Math.round((val * CONFIG.COMMISSION_PERCENT) / 100);
        const payout = val - fee;
        return `<tr>
          <td>${formatINR(val)}</td>
          <td>${formatINR(fee)}</td>
          <td>${formatINR(payout)}</td>
        </tr>`;
      })
      .join("");
  }

  const bulkBtn = document.querySelector(".js-bulk-wa");
  if (bulkBtn) {
    bulkBtn.href = waUrl(
      "Hi OfficeExit! We are closing our office and want to list a whole-office bulk clearance lot."
    );
  }
})();

// 2. Hero tag flip animation ("LISTED" -> "SOLD")
(function initTagFlips() {
  const tags = [
    document.getElementById("tag-1"),
    document.getElementById("tag-2"),
    document.getElementById("tag-3"),
  ].filter(Boolean);

  if (prefersReducedMotion) {
    tags.forEach((tag) => tag.classList.add("is-sold"));
    return;
  }

  function cycleTags() {
    tags.forEach((tag) => tag.classList.remove("is-sold"));
    tags.forEach((tag, idx) => {
      window.setTimeout(() => {
        tag.classList.add("is-sold");
      }, 1100 + idx * 550);
    });
  }

  cycleTags();
  window.setInterval(cycleTags, 5200);
})();

// 3. Category SVG illustrations (lightweight, offline-safe, crisp)
function getCategoryGraphic(category) {
  if (category === "Laptops & Tech") {
    return `<svg viewBox="0 0 120 120" aria-hidden="true">
      <rect x="20" y="24" width="80" height="52" rx="8" fill="#fff" stroke="#1c1917" stroke-width="4"/>
      <rect x="28" y="32" width="64" height="36" rx="4" fill="#ffedd5"/>
      <path d="M10 82h100l-8 14H18l-8-14z" fill="#df4f1a"/>
    </svg>`;
  }
  if (category === "Storage & Inventory") {
    return `<svg viewBox="0 0 120 120" aria-hidden="true">
      <rect x="22" y="20" width="76" height="80" rx="8" fill="#fde68a" stroke="#92400e" stroke-width="4"/>
      <line x1="22" y1="47" x2="98" y2="47" stroke="#92400e" stroke-width="4"/>
      <line x1="22" y1="73" x2="98" y2="73" stroke="#92400e" stroke-width="4"/>
      <rect x="48" y="30" width="24" height="7" rx="3" fill="#df4f1a"/>
      <rect x="48" y="56" width="24" height="7" rx="3" fill="#df4f1a"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 120 120" aria-hidden="true">
    <rect x="34" y="18" width="52" height="44" rx="10" fill="#fed7aa" stroke="#df4f1a" stroke-width="4"/>
    <rect x="28" y="66" width="64" height="14" rx="6" fill="#df4f1a"/>
    <line x1="60" y1="80" x2="60" y2="100" stroke="#1c1917" stroke-width="5"/>
    <line x1="36" y1="100" x2="84" y2="100" stroke="#1c1917" stroke-width="5" stroke-linecap="round"/>
  </svg>`;
}

// 4. Load items.json with skeleton loader + filters + search
(function initBrowseGrid() {
  const grid = document.getElementById("items-grid");
  const countEl = document.getElementById("results-count");
  const searchInput = document.getElementById("search-input");
  const categoryFilter = document.getElementById("category-filter");
  const cityFilter = document.getElementById("city-filter");
  const priceFilter = document.getElementById("price-filter");

  let allItems = [];

  function showSkeletons() {
    grid.innerHTML = Array.from({ length: 6 })
      .map(() => `<div class="skeleton-card" aria-hidden="true"></div>`)
      .join("");
  }

  function matchesPrice(price, range) {
    if (range === "under-10k") return price < 10000;
    if (range === "10k-30k") return price >= 10000 && price <= 30000;
    if (range === "above-30k") return price > 30000;
    return true;
  }

  function renderItems() {
    const query = searchInput.value.trim().toLowerCase();
    const cat = categoryFilter.value;
    const city = cityFilter.value;
    const priceRange = priceFilter.value;

    const filtered = allItems.filter((item) => {
      const textMatch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.city.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      const catMatch = cat === "all" || item.category === cat;
      const cityMatch = city === "all" || item.city === city;
      const priceMatch = matchesPrice(item.price, priceRange);
      return textMatch && catMatch && cityMatch && priceMatch;
    });

    countEl.textContent = `${filtered.length} of ${allItems.length} sample items shown`;

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">
        <h3>No matching sample items</h3>
        <p>Try clearing one of the filters or searching a different keyword.</p>
      </div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((item, idx) => {
        const msg = `Hi OfficeExit! I'm interested in "${item.title}" (${item.city}, ${formatINR(item.price)} ${item.unit}) [sample data inquiry].`;
        const delay = prefersReducedMotion ? 0 : idx * 45;
        return `<article class="item-card" style="animation-delay: ${delay}ms">
          <div class="item-media">
            <span class="badge-sample">${item.tag}</span>
            <span class="badge-cond">${item.condition}</span>
            ${getCategoryGraphic(item.category)}
          </div>
          <div class="item-body">
            <div>
              <div class="item-meta">
                <span>${item.category}</span>
                <span>${item.city} · Qty ${item.qty}</span>
              </div>
              <h3>${item.title}</h3>
              <div class="item-price">${formatINR(item.price)} <small>${item.unit}</small></div>
            </div>
            <a href="${waUrl(msg)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-full">
              Enquire on WhatsApp
            </a>
          </div>
        </article>`;
      })
      .join("");
  }

  showSkeletons();

  fetch("items.json")
    .then((res) => {
      if (!res.ok) throw new Error("Failed to load items.json");
      return res.json();
    })
    .then((data) => {
      allItems = data.items || [];
      const delay = prefersReducedMotion ? 0 : 280;
      window.setTimeout(renderItems, delay);
    })
    .catch(() => {
      countEl.textContent = "Could not load items.json";
      grid.innerHTML = `<div class="empty-state">
        <h3>Run via local HTTP server or GitHub Pages</h3>
        <p>Browsers block <code>fetch("items.json")</code> on <code>file://</code> URLs. Serve the folder over HTTP to preview sample listings.</p>
      </div>`;
    });

  [searchInput, categoryFilter, cityFilter, priceFilter].forEach((el) => {
    el.addEventListener("input", renderItems);
    el.addEventListener("change", renderItems);
  });
})();

// 5. Seller Form: Multi-photo drag-drop preview + WhatsApp/Email formatter
(function initSellerForm() {
  const dropzone = document.getElementById("photo-dropzone");
  const fileInput = document.getElementById("photo-input");
  const previews = document.getElementById("photo-previews");
  const form = document.getElementById("seller-form");
  const errorEl = document.getElementById("seller-error");
  const successBox = document.getElementById("seller-success");
  const msgPre = document.getElementById("generated-msg");
  const waBtn = document.getElementById("seller-wa-btn");
  const mailBtn = document.getElementById("seller-mail-btn");
  const copyBtn = document.getElementById("seller-copy-btn");

  let selectedFiles = [];

  function renderPreviews(files) {
    selectedFiles = Array.from(files).filter((f) => f.type.startsWith("image/")).slice(0, 8);
    previews.innerHTML = "";
    selectedFiles.forEach((file) => {
      const url = URL.createObjectURL(file);
      const wrap = document.createElement("div");
      wrap.className = "preview-thumb";
      const img = document.createElement("img");
      img.src = url;
      img.alt = file.name;
      img.onload = () => URL.revokeObjectURL(url);
      wrap.appendChild(img);
      previews.appendChild(wrap);
    });
  }

  dropzone.addEventListener("click", () => fileInput.click());
  dropzone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput.click();
    }
  });

  fileInput.addEventListener("change", () => renderPreviews(fileInput.files));

  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("is-dragover");
  });
  dropzone.addEventListener("dragleave", () => dropzone.classList.remove("is-dragover"));
  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("is-dragover");
    renderPreviews(e.dataTransfer.files);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    errorEl.hidden = true;

    const itemName = form.itemName.value.trim();
    const qty = form.qty.value.trim();
    const condition = form.condition.value;
    const price = form.price.value.trim();
    const address = form.address.value.trim();
    const contact = form.contact.value.trim();

    if (!itemName || !qty || !price || !address || !contact) {
      errorEl.textContent = "Please complete all required listing fields.";
      errorEl.hidden = false;
      return;
    }

    const photoNote = selectedFiles.length
      ? `${selectedFiles.length} photo(s) ready to attach (${selectedFiles.map((f) => f.name).join(", ")})`
      : "Photos will be shared on chat";

    const message = [
      "New OfficeExit Seller Listing Request:",
      `• Item: ${itemName}`,
      `• Quantity: ${qty}`,
      `• Condition: ${condition}`,
      `• Asking Price: Rs ${Number(price).toLocaleString("en-IN")}`,
      `• Pickup Location: ${address}`,
      `• Seller Contact: ${contact}`,
      `• Photos: ${photoNote}`,
      `• Agreed Commission: ${CONFIG.COMMISSION_PERCENT}% on sale`,
    ].join("\n");

    msgPre.textContent = message;
    waBtn.href = waUrl(message);
    mailBtn.href = `mailto:${CONFIG.BROKER_EMAIL}?subject=${encodeURIComponent(
      `OfficeExit Listing: ${itemName}`
    )}&body=${encodeURIComponent(message)}`;
    successBox.hidden = false;
  });

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(msgPre.textContent);
      copyBtn.textContent = "Copied!";
      window.setTimeout(() => {
        copyBtn.textContent = "Copy Text";
      }, 1800);
    } catch {
      copyBtn.textContent = "Select text above to copy";
    }
  });
})();

// 6. Scroll reveal + FAQ accordion
(function initExtras() {
  const reveals = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach((el) => obs.observe(el));
  }

  const triggers = document.querySelectorAll(".faq-trigger");
  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      triggers.forEach((other) => {
        other.setAttribute("aria-expanded", "false");
        other.nextElementSibling.hidden = true;
      });
      if (!open) {
        btn.setAttribute("aria-expanded", "true");
        btn.nextElementSibling.hidden = false;
      }
    });
  });
})();
