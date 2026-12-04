(() => {
  const categories = typeof ASADOR_MENU !== "undefined" ? ASADOR_MENU : [];
  const featured = typeof FEATURED_DISH_PHOTOS !== "undefined" ? FEATURED_DISH_PHOTOS : [];
  const allergens = typeof ALLERGEN_MAP !== "undefined" ? ALLERGEN_MAP : {};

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
  const backToTopBtn = document.getElementById("back-to-top");

  const photoModal = document.getElementById("photo-modal");
  const modalImg = document.getElementById("modal-img");
  const modalTitle = document.getElementById("modal-title");
  const modalClose = document.getElementById("modal-close");
  const modalBackdrop = document.getElementById("modal-backdrop");

  const params = new URLSearchParams(window.location.search);
  let activeMode = params.get("modo") === "takeaway" ? "takeaway" : "all";
  let searchTerm = "";
  let lastTriggerEl = null;

  const normalizeText = (str) =>
    (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  const formatAllergens = (codes) => {
    const names = (codes || [])
      .map((code) => (allergens[code] || "").toLowerCase())
      .filter(Boolean);
    if (names.length === 0) return "";
    if (names.length === 1) return `Contiene ${names[0]}`;
    const last = names[names.length - 1];
    const head = names.slice(0, -1).join(", ");
    return `Contiene ${head} y ${last}`;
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

  const closeModal = () => {
    if (!photoModal || photoModal.hidden) return;
    photoModal.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  };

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

    if (item.photo) {
      const thumbBtn = document.createElement("button");
      thumbBtn.type = "button";
      thumbBtn.className = "dish-thumb-btn";
      thumbBtn.setAttribute("aria-label", `Ver fotografía de ${item.name}`);

      const thumbImg = document.createElement("img");
      thumbImg.src = item.photo;
      thumbImg.alt = item.name;
      thumbImg.loading = "lazy";
      thumbBtn.appendChild(thumbImg);

      thumbBtn.addEventListener("click", () => openModal(item.photo, item.name, thumbBtn));
      card.appendChild(thumbBtn);
    }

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
    if (item.takeaway || hasAllergens) {
      const badges = document.createElement("div");
      badges.className = "dish-badges";

      if (item.takeaway) {
        const badge = document.createElement("span");
        badge.className = "dish-badge";
        badge.textContent =
          activeMode === "all" && item.takeawayPrice
            ? `Para llevar: ${item.takeawayPrice}`
            : "Para llevar";
        badges.appendChild(badge);
      }

      if (hasAllergens) {
        const text = formatAllergens(item.allergens);
        if (text) {
          const tag = document.createElement("span");
          tag.className = "allergen-tag";
          tag.textContent = text;
          badges.appendChild(tag);
        }
      }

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

      // Category photo strip (hidden only when actively filtering by search text)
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

      // Group items by optional item.group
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

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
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
