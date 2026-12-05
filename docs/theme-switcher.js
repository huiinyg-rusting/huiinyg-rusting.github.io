(() => {
    const root = document.documentElement;
    const defaultTheme = root.getAttribute("data-theme") || "system";
    const validThemes = ["light", "dark", "system"];
    const validFonts = ["default", "system", "serif", "mono"];
    const validSpacing = ["comfortable", "relaxed", "wide"];
    let storedTheme;
    let storedFont;
    let storedSpacing;
    try { storedTheme = localStorage.getItem("theme"); } catch (_) { /* Storage can be disabled. */ }
    try { storedFont = localStorage.getItem("font"); } catch (_) { /* Storage can be disabled. */ }
    try { storedSpacing = localStorage.getItem("reading-spacing"); } catch (_) { /* Storage can be disabled. */ }

    function applyTheme(theme, persist = false) {
        if (!validThemes.includes(theme)) theme = defaultTheme;
        if (theme === "system") root.removeAttribute("data-theme");
        else root.setAttribute("data-theme", theme);

        if (persist) {
            try { localStorage.setItem("theme", theme); } catch (_) { /* Keep the in-memory choice. */ }
        }
        const light = document.getElementById("giallo-light");
        const dark = document.getElementById("giallo-dark");
        if (light && dark) {
            light.media = theme === "system" ? "(prefers-color-scheme: light)" : theme === "light" ? "all" : "not all";
            dark.media = theme === "system" ? "(prefers-color-scheme: dark)" : theme === "dark" ? "all" : "not all";
        }
        const icon = document.querySelector("#theme-switcher summary .icon");
        icon?.classList.toggle("light", theme === "light");
        icon?.classList.toggle("dark", theme === "dark");
        for (const name of validThemes) {
            const button = document.getElementById(`theme-${name}`);
            button?.classList.toggle("active", name === theme);
            button?.setAttribute("aria-pressed", String(name === theme));
        }
    }

    for (const theme of validThemes) {
        document.getElementById(`theme-${theme}`)?.addEventListener("click", () => applyTheme(theme, true));
    }

    function applyFont(font, persist = false) {
        if (!validFonts.includes(font)) font = "default";
        if (font === "default") root.removeAttribute("data-font");
        else root.setAttribute("data-font", font);

        const picker = document.getElementById("font-family-select");
        if (picker) picker.value = font;

        if (persist) {
            try {
                if (font === "default") localStorage.removeItem("font");
                else localStorage.setItem("font", font);
            } catch (_) { /* Keep the in-memory choice. */ }
        }
    }

    document.getElementById("font-family-select")?.addEventListener("change", event => {
        applyFont(event.currentTarget.value, true);
    });

    function applySpacing(spacing, persist = false) {
        if (!validSpacing.includes(spacing)) spacing = "comfortable";
        root.setAttribute("data-reading-spacing", spacing);

        const picker = document.getElementById("reading-spacing-select");
        if (picker) picker.value = spacing;

        if (persist) {
            try { localStorage.setItem("reading-spacing", spacing); } catch (_) { /* Keep the in-memory choice. */ }
        }
    }

    document.getElementById("reading-spacing-select")?.addEventListener("change", event => {
        applySpacing(event.currentTarget.value, true);
    });
    applyTheme(validThemes.includes(storedTheme) ? storedTheme : defaultTheme);
    applyFont(validFonts.includes(storedFont) ? storedFont : "default");
    applySpacing(validSpacing.includes(storedSpacing) ? storedSpacing : "comfortable");
    window.switchTheme = theme => applyTheme(theme, true);
})();
