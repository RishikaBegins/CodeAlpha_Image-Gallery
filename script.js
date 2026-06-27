"use strict";

const IMAGES = [
  {
    id: 1,
    category: "nature",
    title: "Misty Forest at Dawn",
    photographer: "Elena Vasquez",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&auto=format&fit=crop",
    tags: ["forest", "mist", "morning", "trees"],
  },
  {
    id: 2,
    category: "nature",
    title: "Wildflower Meadow",
    photographer: "George C",
    image:
      "https://plus.unsplash.com/premium_photo-1667423049497-291580083466?w=1200&auto=format&fit=crop",
    thumb:
      "https://plus.unsplash.com/premium_photo-1667423049497-291580083466?w=400&auto=format&fit=crop",
    tags: ["flowers", "meadow", "spring", "color"],
  },
  {
    id: 3,
    category: "nature",
    title: "Crystal Mountain Lake",
    photographer: "Mia Johansson",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&auto=format&fit=crop",
    tags: ["lake", "mountain", "reflection", "alpine"],
  },
  {
    id: 4,
    category: "nature",
    title: "Golden Hour Dunes",
    photographer: "Amir Siddiqui",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400&auto=format&fit=crop",
    tags: ["desert", "dunes", "sunset", "sand"],
  },
  {
    id: 5,
    category: "nature",
    title: "Northern Lights",
    photographer: "Ingrid Larsen",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&auto=format&fit=crop",
    tags: ["aurora", "night", "sky", "nordic"],
  },
  {
    id: 6,
    category: "nature",
    title: "Waterfall Cascade",
    photographer: "Diego Ruiz",
    image:
      "https://images.unsplash.com/photo-1482685945432-29a7abf2f466?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1482685945432-29a7abf2f466?w=400&auto=format&fit=crop",
    tags: ["waterfall", "rainforest", "tropical", "water"],
  },

  {
    id: 7,
    category: "travel",
    title: "Santorini Sunset",
    photographer: "Sophia Papadopoulos",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=400&auto=format&fit=crop",
    tags: ["greece", "sunset", "architecture", "island"],
  },
  {
    id: 8,
    category: "travel",
    title: "Kyoto Temple Garden",
    photographer: "Yuki Tanaka",
    image:
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400&auto=format&fit=crop",
    tags: ["japan", "temple", "garden", "zen"],
  },
  {
    id: 9,
    category: "travel",
    title: "Moroccan Medina",
    photographer: "Fatima Al-Hassan",
    image:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=400&auto=format&fit=crop",
    tags: ["morocco", "culture", "market", "colorful"],
  },
  {
    id: 10,
    category: "travel",
    title: "Amalfi Coast Drive",
    photographer: "Marco Ferrari",
    image:
      "https://images.unsplash.com/photo-1498307833015-e7b400441eb8?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1498307833015-e7b400441eb8?w=400&auto=format&fit=crop",
    tags: ["italy", "coast", "road", "mediterranean"],
  },
  {
    id: 11,
    category: "travel",
    title: "Patagonia Peaks",
    photographer: "Camila Torres",
    image:
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&auto=format&fit=crop",
    tags: ["patagonia", "mountains", "landscape", "adventure"],
  },
  {
    id: 12,
    category: "travel",
    title: "Bali Rice Terraces",
    photographer: "Wayan Suartika",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&auto=format&fit=crop",
    tags: ["bali", "rice", "terraces", "green"],
  },

  {
    id: 13,
    category: "technology",
    title: "Circuit Board Close-up",
    photographer: "Nathan Kim",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&auto=format&fit=crop",
    tags: ["circuit", "electronics", "hardware", "macro"],
  },
  {
    id: 14,
    category: "technology",
    title: "Data Center Lights",
    photographer: "Alex Chen",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&auto=format&fit=crop",
    tags: ["servers", "datacenter", "cloud", "infrastructure"],
  },
  {
    id: 15,
    category: "technology",
    title: "Futuristic UI Interface",
    photographer: "Priya Sharma",
    image:
      "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=400&auto=format&fit=crop",
    tags: ["ui", "design", "holographic", "future"],
  },
  {
    id: 16,
    category: "technology",
    title: "Code on Screen",
    photographer: "James Walker",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&auto=format&fit=crop",
    tags: ["code", "programming", "developer", "screen"],
  },
  {
    id: 17,
    category: "technology",
    title: "Drone Shot Overhead",
    photographer: "Ryo Nakamura",
    image:
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&auto=format&fit=crop",
    tags: ["drone", "aerial", "gadget", "flight"],
  },

  {
    id: 18,
    category: "architecture",
    title: "Spiral Staircase",
    photographer: "Clara Müller",
    image:
      "https://images.unsplash.com/photo-1571055107559-3e67626fa8be?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1571055107559-3e67626fa8be?w=400&auto=format&fit=crop",
    tags: ["staircase", "geometry", "interior", "spiral"],
  },
  {
    id: 19,
    category: "architecture",
    title: "Glass Skyscraper",
    photographer: "Liam O'Brien",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&auto=format&fit=crop",
    tags: ["skyscraper", "glass", "city", "reflection"],
  },
  {
    id: 20,
    category: "architecture",
    title: "Minimalist Corridor",
    photographer: "Annika Holm",
    image:
      "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?w=400&auto=format&fit=crop",
    tags: ["minimalist", "interior", "design", "corridor"],
  },
  {
    id: 21,
    category: "architecture",
    title: "Ancient Columns",
    photographer: "Nikos Stavros",
    image:
      "https://images.unsplash.com/photo-1555993539-1732b0258235?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1555993539-1732b0258235?w=400&auto=format&fit=crop",
    tags: ["columns", "history", "ruins", "classic"],
  },

  {
    id: 22,
    category: "food",
    title: "Artisan Brunch Spread",
    photographer: "Sophie Bernard",
    image:
      "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=400&auto=format&fit=crop",
    tags: ["brunch", "food", "healthy", "avocado"],
  },
  {
    id: 23,
    category: "food",
    title: "Latte Art",
    photographer: "Olivia Park",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&auto=format&fit=crop",
    tags: ["coffee", "latte", "art", "cafe"],
  },
  {
    id: 24,
    category: "food",
    title: "Pasta al Nero",
    photographer: "Lorenzo Russo",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&auto=format&fit=crop",
    tags: ["pasta", "italian", "dinner", "gourmet"],
  },
  {
    id: 25,
    category: "food",
    title: "Fresh Berry Tart",
    photographer: "Alice Dupont",
    image:
      "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=400&auto=format&fit=crop",
    tags: ["tart", "berries", "dessert", "pastry"],
  },

  {
    id: 26,
    category: "animals",
    title: "Bengal Tiger Portrait",
    photographer: "Raj Patel",
    image:
      "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=400&auto=format&fit=crop",
    tags: ["tiger", "wildlife", "big cat", "endangered"],
  },
  {
    id: 27,
    category: "animals",
    title: "Eagle in Flight",
    photographer: "Hannah Scott",
    image:
      "https://images.unsplash.com/photo-1611689102192-1f6e0e52df0a?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1611689102192-1f6e0e52df0a?w=400&auto=format&fit=crop",
    tags: ["eagle", "bird", "flight", "raptor"],
  },
  {
    id: 28,
    category: "animals",
    title: "Ocean Jellyfish",
    photographer: "Marina Costa",
    image:
      "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=400&auto=format&fit=crop",
    tags: ["jellyfish", "ocean", "underwater", "bioluminescent"],
  },
  {
    id: 29,
    category: "animals",
    title: "Red Fox in Snow",
    photographer: "Mikael Lindgren",
    image:
      "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=400&auto=format&fit=crop",
    tags: ["fox", "winter", "snow", "wildlife"],
  },

  {
    id: 30,
    category: "abstract",
    title: "Liquid Chromatic Flow",
    photographer: "Zara Okafor",
    image:
      "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&auto=format&fit=crop",
    tags: ["liquid", "color", "flow", "abstract"],
  },
  {
    id: 31,
    category: "abstract",
    title: "Geometric Prism",
    photographer: "Sam Fischer",
    image:
      "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=400&auto=format&fit=crop",
    tags: ["geometry", "prism", "light", "pattern"],
  },
  {
    id: 32,
    category: "abstract",
    title: "Neon Smoke Tendrils",
    photographer: "Evelyn Sharp",
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200&auto=format&fit=crop",
    thumb:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=400&auto=format&fit=crop",
    tags: ["neon", "smoke", "dark", "glow"],
  },
  {
    id: 33,
    category: "abstract",
    title: "Bokeh Light Orbs",
    photographer: "Carlos Mendez",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&auto=format&fit=crop&blur=10",
    thumb:
      "https://images.unsplash.com/photo-1549228581-cdbdb7430548?w=400&auto=format&fit=crop",
    tags: ["bokeh", "light", "blur", "macro"],
  },
];

const state = {
  activeCategory: "all",
  searchQuery: "",
  filteredImages: [...IMAGES],
  currentLbIndex: 0,
  favourites: new Set(JSON.parse(sessionStorage.getItem("lum_favs") || "[]")),
  recentlyViewed: JSON.parse(sessionStorage.getItem("lum_recent") || "[]"),
  isLbOpen: false,
};

const $ = (id) => document.getElementById(id);
const galleryGrid = $("galleryGrid");
const imageCounter = $("counterText");
const emptyState = $("emptyState");
const searchInput = $("searchInput");
const searchClear = $("searchClear");
const lightbox = $("lightbox");
const lbOverlay = $("lbOverlay");
const lbClose = $("lbClose");
const lbPrev = $("lbPrev");
const lbNext = $("lbNext");
const lbImage = $("lbImage");
const lbImageWrap = $("lbImageWrap");
const lbSpinner = $("lbSpinner");
const lbTitle = $("lbTitle");
const lbCategory = $("lbCategory");
const lbPhotographer = $("lbPhotographer");
const lbTags = $("lbTags");
const lbCounter = $("lbCounter");
const lbFav = $("lbFav");
const lbShare = $("lbShare");
const lbDownload = $("lbDownload");
const lbFullscreen = $("lbFullscreen");
const toast = $("toast");
const scrollTopBtn = $("scrollTop");
const hamburger = $("hamburger");
const mobileMenu = $("mobileMenu");
const recentSection = $("recentlyViewedSection");
const recentStrip = $("recentStrip");
const resetBtn = $("resetBtn");
const navbar = document.querySelector(".navbar");
const pageLoader = $("pageLoader");
const photographer_span = lbPhotographer.querySelector("span");

/**
 * @param {string} msg
 * @param {number} duration
 */
function showToast(msg, duration = 2400) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), duration);
}

function throttle(fn, limit) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= limit) {
      last = now;
      fn(...args);
    }
  };
}

function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function cap(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function applyFilters() {
  const q = state.searchQuery.toLowerCase().trim();

  state.filteredImages = IMAGES.filter((img) => {
    const matchCat =
      state.activeCategory === "all" || img.category === state.activeCategory;
    const matchText =
      !q ||
      img.title.toLowerCase().includes(q) ||
      img.photographer.toLowerCase().includes(q) ||
      img.category.toLowerCase().includes(q) ||
      img.tags.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchText;
  });

  renderGallery(state.filteredImages);
  updateCounter();
}

function updateCounter() {
  const total = IMAGES.length;
  const shown = state.filteredImages.length;
  imageCounter.textContent =
    shown === total ? `${total} photos` : `${shown} of ${total} photos`;
}

function renderSkeletons(count = 8) {
  galleryGrid.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const sk = document.createElement("div");
    sk.className = "skeleton-card";
    sk.setAttribute("aria-hidden", "true");
    sk.innerHTML = `
      <div class="skeleton-img"></div>
      <div class="skeleton-info">
        <div class="skeleton-line"></div>
        <div class="skeleton-line short"></div>
      </div>`;
    galleryGrid.appendChild(sk);
  }
}

/**
 * @param {Array} images
 */
function renderGallery(images) {
  galleryGrid.innerHTML = "";

  if (images.length === 0) {
    emptyState.hidden = false;
    galleryGrid.appendChild(emptyState);
    return;
  }

  emptyState.hidden = true;

  images.forEach((img, i) => {
    const isFav = state.favourites.has(img.id);
    const card = document.createElement("article");
    card.className = "gallery-card";
    card.style.setProperty("--delay", `${Math.min(i * 45, 600)}ms`);
    card.setAttribute("role", "listitem");
    card.setAttribute("aria-label", img.title);
    card.setAttribute("tabindex", "0");
    card.dataset.id = img.id;

    card.innerHTML = `
      <div class="card-img-wrap">
        <div class="card-skeleton" aria-hidden="true"></div>
        <img
          class="card-img"
          data-src="${img.thumb}"
          alt="${img.title} — photo by ${img.photographer}"
          loading="lazy"
          decoding="async"
        />
        <div class="card-overlay" aria-hidden="true"></div>
        <div class="card-actions" aria-hidden="true">
          <button
            class="card-action-btn fav-btn ${isFav ? "fav-active" : ""}"
            data-id="${img.id}"
            aria-label="${isFav ? "Remove from favourites" : "Add to favourites"}"
            title="Favourite"
          >
            <svg viewBox="0 0 24 24" fill="${isFav ? "currentColor" : "none"}">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
        <span class="card-category" aria-hidden="true">${cap(img.category)}</span>
      </div>
      <div class="card-info">
        <p class="card-title">${img.title}</p>
        <p class="card-photographer">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2"/>
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          ${img.photographer}
        </p>
      </div>`;

    card.addEventListener("click", (e) => {
      if (e.target.closest(".fav-btn")) return;
      openLightbox(i);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(i);
      }
    });

    galleryGrid.appendChild(card);
  });

  initLazyLoad();
}

const lazyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const img = entry.target;
      const src = img.dataset.src;
      if (!src) return;

      img.src = src;
      img.addEventListener(
        "load",
        () => {
          img.removeAttribute("data-src");
          const skeleton = img.previousElementSibling;
          if (skeleton && skeleton.classList.contains("card-skeleton")) {
            skeleton.classList.add("hidden");
            setTimeout(() => skeleton.remove(), 300);
          }
        },
        { once: true },
      );
      lazyObserver.unobserve(img);
    });
  },
  { rootMargin: "200px 0px" },
);

function initLazyLoad() {
  document
    .querySelectorAll("img[data-src]")
    .forEach((img) => lazyObserver.observe(img));
}

/**
 * @param {number} id
 */
function toggleFavourite(id) {
  const numId = Number(id);
  const active = state.favourites.has(numId);
  active ? state.favourites.delete(numId) : state.favourites.add(numId);

  sessionStorage.setItem("lum_favs", JSON.stringify([...state.favourites]));

  document.querySelectorAll(`.fav-btn[data-id="${numId}"]`).forEach((btn) => {
    const svg = btn.querySelector("path");
    if (active) {
      btn.classList.remove("fav-active");
      btn.setAttribute("aria-label", "Add to favourites");
      svg && svg.setAttribute("fill", "none");
    } else {
      btn.classList.add("fav-active");
      btn.setAttribute("aria-label", "Remove from favourites");
      svg && svg.setAttribute("fill", "currentColor");
    }
  });

  if (state.isLbOpen) {
    const lbImg = IMAGES[state.currentLbIndex];
    if (lbImg && lbImg.id === numId) {
      updateLbFavBtn(lbImg.id);
    }
  }

  showToast(active ? "💔 Removed from favourites" : "❤️ Added to favourites");
}

/**
 * @param {number} id
 */
function addRecentlyViewed(id) {
  state.recentlyViewed = state.recentlyViewed.filter((i) => i !== id);
  state.recentlyViewed.unshift(id);
  if (state.recentlyViewed.length > 10) state.recentlyViewed.pop();
  sessionStorage.setItem("lum_recent", JSON.stringify(state.recentlyViewed));
  renderRecentlyViewed();
}

function renderRecentlyViewed() {
  if (state.recentlyViewed.length === 0) {
    recentSection.hidden = true;
    return;
  }

  recentSection.hidden = false;
  recentStrip.innerHTML = "";

  state.recentlyViewed.forEach((id) => {
    const img = IMAGES.find((i) => i.id === id);
    if (!img) return;

    const thumb = document.createElement("div");
    thumb.className = "recent-thumb";
    thumb.setAttribute("role", "listitem");
    thumb.setAttribute("aria-label", img.title);
    thumb.setAttribute("tabindex", "0");
    thumb.innerHTML = `<img src="${img.thumb}" alt="${img.title}" loading="lazy"/>`;

    thumb.addEventListener("click", () => {
      const idx = state.filteredImages.findIndex((i) => i.id === id);
      if (idx !== -1) openLightbox(idx);
    });
    thumb.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const idx = state.filteredImages.findIndex((i) => i.id === id);
        if (idx !== -1) openLightbox(idx);
      }
    });

    recentStrip.appendChild(thumb);
  });
}

/**
 * @param {number} index
 */
function openLightbox(index) {
  state.currentLbIndex = index;
  state.isLbOpen = true;
  populateLightbox(index);

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  lightbox.focus();
  document.body.style.overflow = "hidden";

  const img = state.filteredImages[index];
  if (img) addRecentlyViewed(img.id);
}

function closeLightbox() {
  state.isLbOpen = false;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lbImage.classList.remove("zoomed", "loaded");
  exitFullscreen();
}

/**
 * @param {number} direction — -1 for prev, +1 for next
 */
function navigateLb(direction) {
  const total = state.filteredImages.length;
  state.currentLbIndex = (state.currentLbIndex + direction + total) % total;
  populateLightbox(state.currentLbIndex);
  addRecentlyViewed(state.filteredImages[state.currentLbIndex].id);
}

/**
 * @param {number} index
 */
function populateLightbox(index) {
  const img = state.filteredImages[index];
  if (!img) return;

  lbSpinner.classList.remove("hidden");
  lbImage.classList.remove("loaded", "zoomed");
  lbImage.src = "";

  const tempImg = new Image();
  tempImg.src = img.image;
  tempImg.onload = () => {
    lbImage.src = img.image;
    lbImage.alt = `${img.title} — photo by ${img.photographer}`;
    lbSpinner.classList.add("hidden");
    requestAnimationFrame(() => lbImage.classList.add("loaded"));
  };
  tempImg.onerror = () => {
    lbImage.src = img.thumb;
    lbImage.alt = img.title;
    lbSpinner.classList.add("hidden");
    lbImage.classList.add("loaded");
  };

  lbTitle.textContent = img.title;
  lbCategory.textContent = cap(img.category);
  photographer_span.textContent = img.photographer;
  lbCounter.textContent = `${index + 1} / ${state.filteredImages.length}`;

  lbTags.innerHTML = img.tags
    .map((t) => `<span class="lb-tag">#${t}</span>`)
    .join("");

  updateLbFavBtn(img.id);
}

/**
 * @param {number} id
 */
function updateLbFavBtn(id) {
  const isFav = state.favourites.has(id);
  lbFav.setAttribute("aria-pressed", String(isFav));
  lbFav.classList.toggle("fav-active", isFav);
  const path = lbFav.querySelector("path");
  if (path) path.setAttribute("fill", isFav ? "currentColor" : "none");
}

lbImage.addEventListener("dblclick", () => {
  lbImage.classList.toggle("zoomed");
});

function enterFullscreen() {
  const el = lightbox;
  if (el.requestFullscreen) el.requestFullscreen();
  else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
}
function exitFullscreen() {
  if (!document.fullscreenElement) return;
  if (document.exitFullscreen) document.exitFullscreen();
  else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
}

lbClose.addEventListener("click", closeLightbox);
lbOverlay.addEventListener("click", closeLightbox);
lbPrev.addEventListener("click", () => navigateLb(-1));
lbNext.addEventListener("click", () => navigateLb(+1));

lbFav.addEventListener("click", () => {
  const img = state.filteredImages[state.currentLbIndex];
  if (img) toggleFavourite(img.id);
});

lbShare.addEventListener("click", () => {
  const img = state.filteredImages[state.currentLbIndex];
  if (!img) return;
  navigator.clipboard
    .writeText(img.image)
    .then(() => showToast("🔗 Image link copied to clipboard!"))
    .catch(() => showToast("Could not copy link."));
});

lbDownload.addEventListener("click", () => {
  const img = state.filteredImages[state.currentLbIndex];
  if (!img) return;
  const a = document.createElement("a");
  a.href = img.image;
  a.download = img.title.replace(/\s+/g, "-").toLowerCase() + ".jpg";
  a.target = "_blank";
  a.rel = "noopener";
  a.click();
  showToast("⬇️ Download started");
});

lbFullscreen.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    enterFullscreen();
    showToast("↗ Fullscreen mode");
  } else {
    exitFullscreen();
  }
});

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;

  const category = btn.dataset.category;
  state.activeCategory = category;

  addRipple(e, btn);

  document.querySelectorAll(".filter-btn").forEach((b) => {
    const active = b.dataset.category === category;
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", String(active));
  });

  mobileMenu.classList.remove("open");
  hamburger.classList.remove("open");
  hamburger.setAttribute("aria-expanded", "false");
  mobileMenu.setAttribute("aria-hidden", "true");

  applyFilters();
});

/**
 * @param {MouseEvent} e
 * @param {HTMLElement} btn
 */
function addRipple(e, btn) {
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  ripple.style.cssText = `
    width:${size}px; height:${size}px;
    left:${e.clientX - rect.left - size / 2}px;
    top:${e.clientY - rect.top - size / 2}px;`;
  btn.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());
}

searchInput.addEventListener(
  "input",
  debounce(() => {
    state.searchQuery = searchInput.value;
    searchClear.hidden = state.searchQuery.length === 0;
    applyFilters();
  }, 240),
);

searchClear.addEventListener("click", () => {
  searchInput.value = "";
  state.searchQuery = "";
  searchClear.hidden = true;
  searchInput.focus();
  applyFilters();
});

document.addEventListener("keydown", (e) => {
  if (!state.isLbOpen) return;

  switch (e.key) {
    case "ArrowLeft":
      e.preventDefault();
      navigateLb(-1);
      break;
    case "ArrowRight":
      e.preventDefault();
      navigateLb(+1);
      break;
    case "Escape":
      e.preventDefault();
      closeLightbox();
      break;
  }
});

galleryGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".fav-btn");
  if (!btn) return;
  e.stopPropagation();
  toggleFavourite(Number(btn.dataset.id));
});

hamburger.addEventListener("click", () => {
  const open = hamburger.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", String(open));
  mobileMenu.classList.toggle("open", open);
  mobileMenu.setAttribute("aria-hidden", String(!open));
});

window.addEventListener(
  "scroll",
  throttle(() => {
    const scrolled = window.scrollY > 300;
    scrollTopBtn.hidden = !scrolled;
    navbar.classList.toggle("scrolled", window.scrollY > 8);
  }, 100),
);

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

resetBtn.addEventListener("click", () => {
  state.activeCategory = "all";
  state.searchQuery = "";
  searchInput.value = "";
  searchClear.hidden = true;

  document.querySelectorAll(".filter-btn").forEach((b) => {
    const active = b.dataset.category === "all";
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", String(active));
  });

  applyFilters();
});

function init() {
  renderSkeletons(8);

  renderRecentlyViewed();

  setTimeout(() => {
    applyFilters();

    setTimeout(() => {
      pageLoader.classList.add("hidden");
      pageLoader.addEventListener("transitionend", () => pageLoader.remove(), {
        once: true,
      });
    }, 400);
  }, 800);
}

init();
