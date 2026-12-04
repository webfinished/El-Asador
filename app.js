(() => {
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const mainNav = document.getElementById("main-nav");
  const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link"));
  const reelVideo = document.getElementById("asador-reel");
  const reelToggleBtn = document.getElementById("reel-toggle-btn");
  const reelToggleLabel = document.getElementById("reel-toggle-label");
  const copyAddressBtn = document.getElementById("copy-address-btn");
  const copyAddressStatus = document.getElementById("copy-address-status");

  // Sticky header shadow
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile navigation drawer
  const ICON_MENU =
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>';
  const ICON_CLOSE =
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

  const setMenuOpen = (open) => {
    if (!navToggle || !mainNav) return;
    mainNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute(
      "aria-label",
      open ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
    navToggle.innerHTML = open ? ICON_CLOSE : ICON_MENU;
  };

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!open);
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (
        mainNav.classList.contains("is-open") &&
        !mainNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820 && mainNav.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  // Active nav highlight on scroll
  const sections = navLinks
    .map((link) => {
      const href = link.getAttribute("href");
      return href && href.startsWith("#") ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Force ambient reel video permanently muted (no accidental background speech)
  if (reelVideo) {
    const enforceMute = () => {
      reelVideo.muted = true;
      reelVideo.volume = 0;
    };
    enforceMute();
    reelVideo.addEventListener("volumechange", enforceMute);

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      reelVideo.pause();
    }

    const syncButtonState = () => {
      if (!reelToggleBtn || !reelToggleLabel) return;
      const paused = reelVideo.paused;
      reelToggleBtn.setAttribute("aria-pressed", String(paused));
      reelToggleLabel.textContent = paused ? "Reproducir vídeo" : "Pausar vídeo";
    };

    syncButtonState();

    if (reelToggleBtn) {
      reelToggleBtn.addEventListener("click", () => {
        enforceMute();
        if (reelVideo.paused) {
          reelVideo.play().catch(() => {});
        } else {
          reelVideo.pause();
        }
        syncButtonState();
      });
    }

    reelVideo.addEventListener("play", syncButtonState);
    reelVideo.addEventListener("pause", syncButtonState);
  }

  // Copy address button
  if (copyAddressBtn && copyAddressStatus) {
    let timer = null;
    const notify = (msg) => {
      copyAddressStatus.textContent = msg;
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        copyAddressStatus.textContent = "";
      }, 2800);
    };

    copyAddressBtn.addEventListener("click", async () => {
      const addr =
        copyAddressBtn.dataset.address || "Plaza del Casino, 12, 30150 La Alberca, Murcia";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(addr);
        } else {
          const helper = document.createElement("textarea");
          helper.value = addr;
          helper.setAttribute("readonly", "");
          helper.style.position = "absolute";
          helper.style.left = "-9999px";
          document.body.appendChild(helper);
          helper.select();
          document.execCommand("copy");
          document.body.removeChild(helper);
        }
        notify("Dirección copiada");
      } catch {
        notify("No se pudo copiar automáticamente");
      }
    });
  }

  // Keep Google Maps embed wide enough on mobile so its native place & rating card displays
  const mapWrap = document.querySelector(".map-frame-wrap");
  const mapFrame = mapWrap ? mapWrap.querySelector(".map-frame") : null;
  if (mapWrap && mapFrame) {
    const MAP_MIN_CARD_WIDTH = 460;
    const MAP_BASE_HEIGHT = 410;
    const syncMapFrame = () => {
      const w = mapWrap.clientWidth;
      if (w > 0 && w < MAP_MIN_CARD_WIDTH) {
        const scale = w / MAP_MIN_CARD_WIDTH;
        mapFrame.style.width = `${MAP_MIN_CARD_WIDTH}px`;
        mapFrame.style.height = `${Math.round(MAP_BASE_HEIGHT / scale)}px`;
        mapFrame.style.transform = `scale(${scale})`;
      } else {
        mapFrame.style.width = "100%";
        mapFrame.style.height = "100%";
        mapFrame.style.transform = "";
      }
    };
    syncMapFrame();
    window.addEventListener("resize", syncMapFrame);
    if ("ResizeObserver" in window) {
      new ResizeObserver(syncMapFrame).observe(mapWrap);
    }
  }
})();
