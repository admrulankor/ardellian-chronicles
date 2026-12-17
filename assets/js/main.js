(() => {
  const STORAGE_KEY = "theme";
  const MODES = ["system", "light", "dark"];
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  function getStoredMode() {
    const val = localStorage.getItem(STORAGE_KEY);
    return MODES.includes(val) ? val : "system";
  }

  function resolveIsDark(mode) {
    return mode === "dark" || (mode === "system" && media.matches);
  }

  function syncGiscus(isDark) {
    const iframe = document.querySelector("iframe.giscus-frame");
    if (!iframe || !iframe.contentWindow) return;
    const container = document.getElementById("giscus-container");
    const lightTheme = container?.dataset.lightTheme || "light";
    const darkTheme = container?.dataset.darkTheme || "dark_dimmed";
    iframe.contentWindow.postMessage(
      { giscus: { setConfig: { theme: isDark ? darkTheme : lightTheme } } },
      "https://giscus.app"
    );
  }

  function applyTheme(mode) {
    const isDark = resolveIsDark(mode);
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
    root.dataset.themeMode = mode;
    root.style.colorScheme = isDark ? "dark" : "light";

    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute("content", isDark ? "dark" : "light");
    }

    // Update top bar cycle icon & label
    const cycleBtn = document.querySelector("[data-theme-cycle]");
    if (cycleBtn) {
      cycleBtn.setAttribute("aria-label", `Theme: ${mode} (click to cycle)`);
      cycleBtn.setAttribute("title", `Theme: ${mode[0].toUpperCase()}${mode.slice(1)}`);
      cycleBtn.querySelectorAll("[data-theme-icon]").forEach((el) => {
        el.classList.toggle("hidden", el.dataset.themeIcon !== mode);
      });
    }

    // Update drawer theme selector buttons
    document.querySelectorAll("[data-theme-select]").forEach((btn) => {
      const active = btn.dataset.themeSelect === mode;
      btn.setAttribute("aria-pressed", String(active));
      btn.classList.toggle("bg-brand", active);
      btn.classList.toggle("text-white", active);
      btn.classList.toggle("border-brand", active);
    });

    syncGiscus(isDark);
  }

  function setMode(mode) {
    localStorage.setItem(STORAGE_KEY, mode);
    applyTheme(mode);
  }

  // Initialize controls once DOM is ready
  const currentMode = getStoredMode();
  applyTheme(currentMode);

  media.addEventListener("change", () => {
    if (getStoredMode() === "system") {
      applyTheme("system");
    }
  });

  const cycleBtn = document.querySelector("[data-theme-cycle]");
  if (cycleBtn) {
    cycleBtn.addEventListener("click", () => {
      const cur = getStoredMode();
      const next = MODES[(MODES.indexOf(cur) + 1) % MODES.length];
      setMode(next);
    });
  }

  document.querySelectorAll("[data-theme-select]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.themeSelect;
      if (MODES.includes(target)) {
        setMode(target);
      }
    });
  });

  // Navigation drawer
  const drawer = document.getElementById("site-drawer");
  const drawerPanel = document.getElementById("site-drawer-panel");
  const drawerOpenBtns = document.querySelectorAll("[data-drawer-open]");
  const drawerCloseBtns = document.querySelectorAll("[data-drawer-close]");
  let lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.remove("hidden");
    drawerOpenBtns.forEach((b) => b.setAttribute("aria-expanded", "true"));
    document.body.classList.add("overflow-hidden");
    const firstFocusable = drawerPanel?.querySelector("button, a");
    firstFocusable?.focus();
  }

  function closeDrawer() {
    if (!drawer || drawer.classList.contains("hidden")) return;
    drawer.classList.add("hidden");
    drawerOpenBtns.forEach((b) => b.setAttribute("aria-expanded", "false"));
    document.body.classList.remove("overflow-hidden");
    lastFocus?.focus();
  }

  drawerOpenBtns.forEach((btn) => btn.addEventListener("click", openDrawer));
  drawerCloseBtns.forEach((btn) => btn.addEventListener("click", closeDrawer));
  drawer?.addEventListener("click", (e) => {
    if (e.target === drawer || e.target.hasAttribute("data-drawer-backdrop")) {
      closeDrawer();
    }
  });

  // Search modal
  const searchModal = document.getElementById("search-modal");
  const searchInput = document.querySelector("[data-modal-search-input]");
  const searchOpenBtns = document.querySelectorAll("[data-search-open]");
  const searchCloseBtns = document.querySelectorAll("[data-search-close]");

  function openSearchModal() {
    if (!searchModal) return;
    lastFocus = document.activeElement;
    searchModal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
    searchInput?.focus();
    searchInput?.dispatchEvent(new Event("focus"));
  }

  function closeSearchModal() {
    if (!searchModal || searchModal.classList.contains("hidden")) return;
    searchModal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
    lastFocus?.focus();
  }

  searchOpenBtns.forEach((btn) => btn.addEventListener("click", openSearchModal));
  searchCloseBtns.forEach((btn) => btn.addEventListener("click", closeSearchModal));
  searchModal?.addEventListener("click", (e) => {
    if (e.target === searchModal || e.target.hasAttribute("data-search-backdrop")) {
      closeSearchModal();
    }
  });

  // Global keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      closeSearchModal();
      return;
    }

    const activeTag = document.activeElement?.tagName;
    const isEditing =
      activeTag === "INPUT" ||
      activeTag === "TEXTAREA" ||
      document.activeElement?.isContentEditable;

    if ((e.key === "/" && !isEditing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
      e.preventDefault();
      openSearchModal();
    }
  });
})();
