const INVENTORY_FILE = "inventory.xlsx";
const WHATSAPP_NUMBER = "919113044636";

const HERO_IMAGES = [
  "assets/hero/hero 1.jpeg",
  "assets/hero/hero 2.jpeg",
  "assets/hero/hero 3.jpeg",
  "assets/hero/hero 4.jpeg",
];

let inventory = [];
let selectedProduct = "";

const els = {
  slideshow: document.getElementById("slideshow"),
  status: document.getElementById("sheet-status"),
  search: document.getElementById("search"),
  categoryFilter: document.getElementById("category-filter"),
  brandFilter: document.getElementById("brand-filter"),
  productBody: document.getElementById("product-body"),
  selectedProduct: document.getElementById("selected-product"),
  whatsappLink: document.getElementById("enquiry-whatsapp"),
};

function setWhatsappLink() {
  if (!els.whatsappLink) return;
  const productLine = selectedProduct ? `Product: ${selectedProduct}` : "Product: Not selected";
  const message = encodeURIComponent(
    `Hi TDS Electricals, I want to enquire about your products. ${productLine}. Please share price and availability.`
  );
  els.whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

function initSlideshow() {
  const heroVideo = document.querySelector(".hero-bg-video");
  if (heroVideo || !els.slideshow) return;
  let imageIndex = 0;

  const paint = () => {
    const imageUrl = encodeURI(HERO_IMAGES[imageIndex]);
    els.slideshow.style.backgroundImage = `url("${imageUrl}")`;
    els.slideshow.classList.remove("is-sliding");
    void els.slideshow.offsetWidth;
    els.slideshow.classList.add("is-sliding");
    imageIndex = (imageIndex + 1) % HERO_IMAGES.length;
  };

  paint();
  setInterval(paint, 4000);
}

function applyReveal() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("show");
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

function applyTilt() {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const rotateX = (y / r.height - 0.5) * -8;
      const rotateY = (x / r.width - 0.5) * 8;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    });
  });
}

function normalizeCategory(raw = "") {
  const v = raw.toLowerCase();
  if (v.includes("sock")) return "Socket";
  if (v.includes("wire")) return "Wire";
  if (v.includes("light")) return "Light";
  return raw || "Unknown";
}

async function loadInventoryFromExcel() {
  try {
    const res = await fetch(INVENTORY_FILE);
    const buf = await res.arrayBuffer();
    const wb = XLSX.read(buf, { type: "array" });
    const ws = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(ws, { defval: "" });

    inventory = rows
      .map((r) => ({
        name: String(r["Product Name"] || "").trim(),
        category: normalizeCategory(String(r["Category"] || "").trim()),
        brand: String(r["Brand"] || "").trim(),
        description: String(r["Description"] || "").trim(),
        available: String(r["Available"] || "Yes").trim(),
      }))
      .filter((r) => r.name && r.category && r.brand);

    if (!inventory.length) {
      throw new Error("No valid rows found in inventory.xlsx");
    }

    const categories = [...new Set(inventory.map((i) => i.category))];
    const brands = [...new Set(inventory.map((i) => i.brand))];

    categories.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      els.categoryFilter.appendChild(opt);
    });

    brands.forEach((b) => {
      const opt = document.createElement("option");
      opt.value = b;
      opt.textContent = b;
      els.brandFilter.appendChild(opt);
    });

    els.status.textContent = `Loaded ${inventory.length} products`;
    renderProducts();
  } catch (err) {
    els.status.textContent = `Inventory load failed: ${err.message}`;
  }
}

function renderProducts() {
  const search = els.search.value.trim().toLowerCase();
  const cat = els.categoryFilter.value;
  const brand = els.brandFilter.value;

  const filtered = inventory.filter((item) => {
    const bySearch =
      !search || [item.name, item.brand, item.description].join(" ").toLowerCase().includes(search);
    const byCat = cat === "all" || item.category === cat;
    const byBrand = brand === "all" || item.brand === brand;
    return bySearch && byCat && byBrand;
  });

  els.productBody.innerHTML = "";

  if (!filtered.length) {
    els.productBody.innerHTML = `<tr class="empty-row"><td data-label="Notice" colspan="5">No matching products found.</td></tr>`;
    return;
  }

  filtered.forEach((item) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td data-label="Product">${item.name}</td>
      <td data-label="Category">${item.category}</td>
      <td data-label="Brand">${item.brand}</td>
      <td data-label="Description">${item.description}</td>
      <td data-label="Action"><button class="row-btn" data-product="${item.name}">Add to Enquiry</button></td>
    `;
    els.productBody.appendChild(tr);
  });
}

function wireEvents() {
  [els.search, els.categoryFilter, els.brandFilter].forEach((el) =>
    el.addEventListener("input", renderProducts)
  );

  document.querySelectorAll(".cat-card").forEach((card) => {
    card.addEventListener("click", () => {
      els.categoryFilter.value = card.dataset.cat;
      els.search.value = "";
      window.location.hash = "catalogue";
      renderProducts();
    });
  });

  document.querySelectorAll(".range-item").forEach((item) => {
    item.addEventListener("click", () => {
      els.categoryFilter.value = item.dataset.cat || "all";
      els.search.value = item.dataset.search || "";
      window.location.hash = "catalogue";
      renderProducts();
    });
  });

  els.productBody.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-product]");
    if (!btn) return;
    selectedProduct = btn.dataset.product;
    if (els.selectedProduct) {
      els.selectedProduct.textContent = selectedProduct;
    }
    setWhatsappLink();
    window.location.hash = "lead";
  });
}

function init() {
  initSlideshow();
  applyReveal();
  applyTilt();
  setWhatsappLink();
  wireEvents();
  loadInventoryFromExcel();
  initMobileOptimizations();
}

// Mobile-specific optimizations
function initMobileOptimizations() {
  // Prevent zoom on form inputs
  const inputs = document.querySelectorAll('input, select');
  inputs.forEach(input => {
    input.addEventListener('touchstart', function() {
      const viewport = document.querySelector('meta[name="viewport"]');
      if (viewport) {
        viewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
      }
    });
    
    input.addEventListener('blur', function() {
      const viewport = document.querySelector('meta[name="viewport"]');
      if (viewport) {
        viewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
      }
    });
  });

  // Optimize touch scrolling for navigation
  const navLinks = document.querySelector('.nav-links');
  if (navLinks) {
    navLinks.style.webkitOverflowScrolling = 'touch';
  }

  // Add touch-friendly event listeners
  document.addEventListener('touchstart', function() {}, { passive: true });
  
  // Prevent double-tap zoom on buttons
  const buttons = document.querySelectorAll('button, .btn, .range-item, .cat-card');
  buttons.forEach(button => {
    button.addEventListener('touchstart', function(e) {
      // Prevent default touch behavior that might cause zoom
      if (e.target.closest('button, .btn')) {
        e.preventDefault();
      }
    }, { passive: false });
  });

  // Optimize video playback for mobile
  const heroVideo = document.querySelector('.hero-bg-video');
  if (heroVideo) {
    // Pause video on mobile when not in viewport to save battery
    if (window.innerWidth <= 768) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            heroVideo.play().catch(() => {
              // Ignore autoplay policy errors
            });
          } else {
            heroVideo.pause();
          }
        });
      }, { threshold: 0.3 });
      
      observer.observe(heroVideo);
    }
  }
}

document.addEventListener("DOMContentLoaded", init);

// Function to open WhatsApp with category-specific message
function openWhatsApp(category) {
  const message = `I'm interested in ${category}`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
}
