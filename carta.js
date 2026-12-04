(() => {
  const categories = typeof ASADOR_MENU !== "undefined" ? ASADOR_MENU : [];
  const featured = typeof FEATURED_DISH_PHOTOS !== "undefined" ? FEATURED_DISH_PHOTOS : [];
  const allergens = typeof ALLERGEN_MAP !== "undefined" ? ALLERGEN_MAP : {};

  // Bespoke circular vector icons for the 14 EU allergens (1..14)
  const ALLERGEN_ICONS = {
    1: {
      bg: "#B57B2B",
      svg: '<path d="M12 4v16M9 7l3 2.5L15 7M8.5 11l3.5 2.5L15.5 11M9 15l3 2.5L15 15" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    },
    2: {
      bg: "#C44E34",
      svg: '<path d="M16 9c-2-3-6.5-2.5-8 1-1.2 2.8.5 6 4 6.5 2.5.4 4.2-1 4.2-2.5 0-1.2-1.2-2-2.5-1.8M7 9.5L4.5 7M8.5 8L7 5.5" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/>',
    },
    3: {
      bg: "#C28D2B",
      svg: '<path d="M12 5.2c-2.6 0-4.6 4.1-4.6 7.4a4.6 4.6 0 0 0 9.2 0c0-3.3-2-7.4-4.6-7.4Z" stroke="#fff" stroke-width="1.8" fill="none"/>',
    },
    4: {
      bg: "#2F5F7B",
      svg: '<path d="M4.5 12s3-4.2 8-4.2c3.2 0 5.5 2.2 6.8 4.2-1.3 2-3.6 4.2-6.8 4.2-5 0-8-4.2-8-4.2Z" stroke="#fff" stroke-width="1.7" fill="none"/><path d="M18 12l2.5-2.6v5.2L18 12Z" fill="#fff"/><circle cx="8.2" cy="11.4" r="1" fill="#fff"/>',
    },
    5: {
      bg: "#8E5B32",
      svg: '<path d="M9.6 6.2a2.6 2.6 0 0 1 4.6 1.5c0 1.4-.9 2.1-.7 3.5.2 1.2 1.5 2.1 1.5 3.7a3 3 0 0 1-6 0c0-1.6 1.3-2.5 1.5-3.7.2-1.4-.9-2.1-.9-3.6 0-.5 0-1 .1-1.4Z" stroke="#fff" stroke-width="1.7" fill="none"/>',
    },
    6: {
      bg: "#4C7346",
      svg: '<path d="M6.5 15.5C6.5 10.5 10.5 6.5 17.5 6.5c0 7-4 11-11 11Z" stroke="#fff" stroke-width="1.7" fill="none"/><circle cx="10.2" cy="13.5" r="1.2" fill="#fff"/><circle cx="13.8" cy="10.2" r="1.2" fill="#fff"/>',
    },
    7: {
      bg: "#4B6E8C",
      svg: '<path d="M9.5 5.5h5v2l1.5 2.5v8a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-8l1.5-2.5v-2Z" stroke="#fff" stroke-width="1.7" stroke-linejoin="round" fill="none"/><path d="M8.5 13h7" stroke="#fff" stroke-width="1.5"/>',
    },
    8: {
      bg: "#7A4728",
      svg: '<path d="M12 5.5c3 1.8 4.8 4.6 4.8 7.6a4.8 4.8 0 0 1-9.6 0c0-3 1.8-5.8 4.8-7.6Z" stroke="#fff" stroke-width="1.7" fill="none"/><path d="M8 10.5h8" stroke="#fff" stroke-width="1.5"/>',
    },
    9: {
      bg: "#517D4C",
      svg: '<path d="M10 18.5V10M14 18.5V10M10 10c-1.5-1.5-2-3.5-.5-4.5M14 10c1.5-1.5 2-3.5.5-4.5M12 18.5V8" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/>',
    },
    10: {
      bg: "#A8801F",
      svg: '<path d="M12 4.5l1.3 3h1.7v10a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-10h1.7l1.3-3Z" stroke="#fff" stroke-width="1.7" stroke-linejoin="round" fill="none"/>',
    },
    11: {
      bg: "#8A6C42",
      svg: '<path d="M12 5.5c1.5 2 1.5 3.6 0 4.8-1.5-1.2-1.5-2.8 0-4.8ZM8 12.5c1.5 2 1.5 3.6 0 4.8-1.5-1.2-1.5-2.8 0-4.8ZM16 12.5c1.5 2 1.5 3.6 0 4.8-1.5-1.2-1.5-2.8 0-4.8Z" fill="#fff"/>',
    },
    12: {
      bg: "#7A262E",
      svg: '<path d="M8.5 5.5h7v3.2c0 2.1-1.6 3.8-3.5 3.8S8.5 10.8 8.5 8.7V5.5ZM12 12.5v6M9.2 18.5h5.6" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/>',
    },
    13: {
      bg: "#9B6E24",
      svg: '<circle cx="12" cy="8" r="2.2" fill="#fff"/><circle cx="9.2" cy="12.6" r="2" fill="#fff"/><circle cx="14.8" cy="12.6" r="2" fill="#fff"/><path d="M12 13v5.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>',
    },
    14: {
      bg: "#3A6978",
      svg: '<path d="M5.5 13.5a6.5 6.5 0 0 1 13 0l-2.5 4.2H8l-2.5-4.2Z" stroke="#fff" stroke-width="1.7" stroke-linejoin="round" fill="none"/><path d="M12 7v10.5M8.5 8.5L10.5 17.5M15.5 8.5L13.5 17.5" stroke="#fff" stroke-width="1.3"/>',
    },
  };

  const navList = document.getElementById("category-nav-list");
  const featuredShowcase = document.getElementById("featured-showcase");
  const featuredGrid = document.getElementById("featured-grid");
  const sectionsContainer = document.getElementById("menu-sections");
  const searchInput = document.getElementById("menu-search");
  const clearBtn = document.getElementById("clear-search");
  const searchStatus = document.getElementById("search-status");
  const emptyState = document.getElementById("empty-state");
  const resetBtn = document.getElementById("reset-filters-btn");
  const modeButtons = Array.from(document.querySelectorAll(".mode-btn"));
  const takeawayBanner = document.getElementById("takeaway-banner");
  const allergenLegendList = document.getElementById("allergen-legend-list");
  const backToTopBtn = document.getElementById("back-to-top");

  const photoModal = document.getElementById("photo-modal");
  const modalImg = document.getElementById("modal-img");
  const modalTitle = document.getElementById("modal-title");
  const modalClose = document.getElementById("modal-close");
  const modalBackdrop = document.getElementById("modal-backdrop");

  const allergenModal = document.getElementById("allergen-modal");
  const allergenModalBackdrop = document.getElementById("allergen-modal-backdrop");
  const allergenModalClose = document.getElementById("allergen-modal-close");
  const allergenModalDone = document.getElementById("allergen-modal-done");
  const allergenModalList = document.getElementById("allergen-modal-list");
  const allergenModalSubtitle = document.getElementById("allergen-modal-subtitle");

  const params = new URLSearchParams(window.location.search);
  let activeMode = params.get("modo") === "takeaway" ? "takeaway" : "all";
  let searchTerm = "";
  let lastTriggerEl = null;

  const normalizeText = (str) =>
    (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  const createAllergenSymbol = (code, isLarge = false) => {
    const icon = ALLERGEN_ICONS[code] || { bg: "#6C5126", svg: "" };
    const span = document.createElement("span");
    span.className = `allergen-symbol${isLarge ? " allergen-symbol--lg" : ""}`;
    span.setAttribute("aria-hidden", "true");
    span.innerHTML = `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="11" fill="${icon.bg}"/>${icon.svg}</svg>`;
    return span;
  };

  const openModal = (src, title, trigger) => {
    if (!photoModal || !modalImg || !modalTitle) return;
    lastTriggerEl = trigger || document.activeElement;
    modalImg.src = src;
    modalImg.alt = title;
    modalTitle.textContent = title;
    photoModal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  };

  const closePhotoModal = () => {
    if (!photoModal || photoModal.hidden) return;
    photoModal.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  };

  const openAllergenModal = (highlightedCodes = [], dishName = "", trigger = null) => {
    if (!allergenModal || !allergenModalList) return;
    lastTriggerEl = trigger || document.activeElement;
    const highlightSet = new Set(highlightedCodes || []);

    if (allergenModalSubtitle) {
      allergenModalSubtitle.textContent = dishName
        ? `Marcados en este plato: ${dishName}`
        : "Símbolos oficiales de los 14 alérgenos";
    }

    allergenModalList.innerHTML = "";
    Object.keys(allergens).forEach((key) => {
      const code = Number(key);
      const li = document.createElement("li");
      li.className = `allergen-modal-item${highlightSet.has(code) ? " is-highlighted" : ""}`;
      li.appendChild(createAllergenSymbol(code, true));
      const label = document.createElement("span");
      label.textContent = allergens[key];
      li.appendChild(label);
      allergenModalList.appendChild(li);
    });

    allergenModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (allergenModalClose) allergenModalClose.focus();
  };

  const closeAllergenModal = () => {
    if (!allergenModal || allergenModal.hidden) return;
    allergenModal.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  };

  // Render bottom allergen legend with symbols + names
  if (allergenLegendList) {
    Object.keys(allergens).forEach((key) => {
      const code = Number(key);
      const li = document.createElement("li");
      li.className = "allergen-legend-item";
      li.appendChild(createAllergenSymbol(code, true));
      const text = document.createElement("span");
      text.textContent = allergens[key];
      li.appendChild(text);
      allergenLegendList.appendChild(li);
    });
  }

  // Render top visual showcase of dishes
  if (featuredGrid && featured.length > 0) {
    featured.forEach((dish) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "featured-card";
      btn.setAttribute("aria-label", `Ampliar fotografía de ${dish.name}`);

      const img = document.createElement("img");
      img.src = dish.photo;
      img.alt = dish.name;
      img.loading = "eager";

      const meta = document.createElement("div");
      meta.className = "featured-card-meta";
      const strong = document.createElement("strong");
      strong.textContent = dish.name;
      const span = document.createElement("span");
      span.textContent = dish.price;
      meta.append(strong, span);

      btn.append(img, meta);
      btn.addEventListener("click", () => openModal(dish.photo, `${dish.name} · ${dish.price}`, btn));
      featuredGrid.appendChild(btn);
    });
  }

  const updateModeUI = () => {
    modeButtons.forEach((btn) => {
      const isCurrent = btn.dataset.mode === activeMode;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-pressed", String(isCurrent));
    });
    if (takeawayBanner) {
      takeawayBanner.hidden = activeMode !== "takeaway";
    }
  };

  const renderCategoryPills = (visibleCats) => {
    if (!navList) return;
    navList.innerHTML = "";
    visibleCats.forEach((cat, idx) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = `#${cat.id}`;
      a.className = `cat-pill${idx === 0 ? " is-active" : ""}`;
      a.textContent = cat.title;
      a.dataset.catId = cat.id;
      li.appendChild(a);
      navList.appendChild(li);
    });
  };

  const createDishCard = (item) => {
    const card = document.createElement("article");
    card.className = "dish-card";

    const body = document.createElement("div");
    body.className = "dish-body";

    const head = document.createElement("div");
    head.className = "dish-head";
    const nameEl = document.createElement("h4");
    nameEl.className = "dish-name";
    nameEl.textContent = item.name;

    const displayedPrice = activeMode === "takeaway" && item.takeawayPrice ? item.takeawayPrice : item.price;
    const priceEl = document.createElement("span");
    priceEl.className = "dish-price";
    priceEl.textContent = displayedPrice;

    head.append(nameEl, priceEl);
    body.appendChild(head);

    if (item.desc) {
      const descEl = document.createElement("p");
      descEl.className = "dish-desc";
      descEl.textContent = item.desc;
      body.appendChild(descEl);
    }

    const hasAllergens = Array.isArray(item.allergens) && item.allergens.length > 0;
    if (hasAllergens) {
      const badges = document.createElement("div");
      badges.className = "dish-badges";

      const strip = document.createElement("button");
      strip.type = "button";
      strip.className = "allergen-strip";
      strip.setAttribute("aria-label", `Ver leyenda de alérgenos de ${item.name}`);
      item.allergens.forEach((code) => {
        strip.appendChild(createAllergenSymbol(code, false));
      });
      strip.addEventListener("click", () => openAllergenModal(item.allergens, item.name, strip));
      badges.appendChild(strip);

      body.appendChild(badges);
    }

    card.appendChild(body);
    return card;
  };

  const renderMenu = () => {
    if (!sectionsContainer) return;
    const normQuery = normalizeText(searchTerm.trim());
    let totalMatches = 0;
    const visibleCategories = [];

    if (featuredShowcase) {
      featuredShowcase.hidden = Boolean(normQuery) || activeMode === "takeaway";
    }

    sectionsContainer.innerHTML = "";

    categories.forEach((cat) => {
      const filteredItems = cat.items.filter((item) => {
        if (activeMode === "takeaway" && !item.takeaway) return false;
        if (!normQuery) return true;
        const haystack = normalizeText(`${cat.title} ${item.group || ""} ${item.name} ${item.desc || ""}`);
        return haystack.includes(normQuery);
      });

      if (filteredItems.length === 0) return;

      visibleCategories.push(cat);
      totalMatches += filteredItems.length;

      const section = document.createElement("section");
      section.className = "menu-category";
      section.id = cat.id;

      const head = document.createElement("div");
      head.className = "category-head";
      const h2 = document.createElement("h2");
      h2.textContent = cat.title;
      const p = document.createElement("p");
      p.textContent = cat.subtitle;
      head.append(h2, p);
      section.appendChild(head);

      if (!normQuery && Array.isArray(cat.photos) && cat.photos.length > 0) {
        const strip = document.createElement("div");
        strip.className = "category-photos";
        cat.photos.forEach((ph) => {
          const tile = document.createElement("div");
          tile.className = "cat-photo-tile";
          tile.setAttribute("role", "button");
          tile.setAttribute("tabindex", "0");
          tile.setAttribute("aria-label", `Ampliar fotografía: ${ph.label}`);

          const img = document.createElement("img");
          img.src = ph.src;
          img.alt = ph.label;
          img.loading = "lazy";
          if (ph.pos) img.style.objectPosition = ph.pos;

          const cap = document.createElement("div");
          cap.className = "cat-photo-caption";
          cap.textContent = ph.label;

          tile.append(img, cap);
          const trigger = () => openModal(ph.src, ph.label, tile);
          tile.addEventListener("click", trigger);
          tile.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              trigger();
            }
          });
          strip.appendChild(tile);
        });
        section.appendChild(strip);
      }

      const grouped = new Map();
      filteredItems.forEach((item) => {
        const gKey = item.group || "";
        if (!grouped.has(gKey)) grouped.set(gKey, []);
        grouped.get(gKey).push(item);
      });

      grouped.forEach((groupItems, groupName) => {
        if (groupName) {
          const gh = document.createElement("h3");
          gh.className = "group-heading";
          gh.textContent = groupName;
          section.appendChild(gh);
        }
        const grid = document.createElement("div");
        grid.className = "dishes-grid";
        groupItems.forEach((item) => {
          grid.appendChild(createDishCard(item));
        });
        section.appendChild(grid);
      });

      if (cat.note) {
        const note = document.createElement("p");
        note.className = "category-note";
        note.textContent = cat.note;
        section.appendChild(note);
      }

      sectionsContainer.appendChild(section);
    });

    renderCategoryPills(visibleCategories);

    if (clearBtn) {
      clearBtn.hidden = searchTerm.length === 0;
    }

    if (searchStatus) {
      if (normQuery) {
        searchStatus.hidden = false;
        searchStatus.textContent = `${totalMatches} ${totalMatches === 1 ? "resultado" : "resultados"} para «${searchTerm.trim()}»`;
      } else {
        searchStatus.hidden = true;
        searchStatus.textContent = "";
      }
    }

    if (emptyState) {
      emptyState.hidden = totalMatches > 0;
    }
  };

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMode = btn.dataset.mode || "all";
      updateModeUI();
      renderMenu();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchTerm = searchInput.value;
      renderMenu();
    });
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchTerm = "";
      renderMenu();
      searchInput.focus();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      searchTerm = "";
      activeMode = "all";
      updateModeUI();
      renderMenu();
    });
  }

  if (modalClose) modalClose.addEventListener("click", closePhotoModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closePhotoModal);

  if (allergenModalClose) allergenModalClose.addEventListener("click", closeAllergenModal);
  if (allergenModalDone) allergenModalDone.addEventListener("click", closeAllergenModal);
  if (allergenModalBackdrop) allergenModalBackdrop.addEventListener("click", closeAllergenModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closePhotoModal();
      closeAllergenModal();
    }
  });

  const handleScroll = () => {
    if (backToTopBtn) {
      backToTopBtn.hidden = window.scrollY < 420;
    }
    const sectionEls = Array.from(document.querySelectorAll(".menu-category"));
    const pills = Array.from(document.querySelectorAll(".cat-pill"));
    if (sectionEls.length === 0 || pills.length === 0) return;

    let currentId = sectionEls[0].id;
    const offset = 185;
    sectionEls.forEach((sec) => {
      if (sec.getBoundingClientRect().top <= offset) {
        currentId = sec.id;
      }
    });

    pills.forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.catId === currentId);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  updateModeUI();
  renderMenu();

  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      window.requestAnimationFrame(() => {
        target.scrollIntoView();
      });
    }
  }
})();
