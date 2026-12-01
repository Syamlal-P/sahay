import { Contrast, Compass, Home, Languages, Search } from "lucide-react";
import { useAccessibility } from "../context/AccessibilityContext";
import { useLanguage } from "../context/LanguageContext";

interface NavigationProps {
  onFocusSearch: () => void;
  onJumpWizard: () => void;
  activeSection: "home" | "search" | "wizard" | "catalog";
}

export function Navigation({ onFocusSearch, onJumpWizard, activeSection }: NavigationProps) {
  const { lang, toggleLang, t } = useLanguage();
  const { highContrast, toggleHighContrast } = useAccessibility();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Desktop & Mobile Top Navigation — Strict 3-Zone Contract */}
      <header
        className={`sticky top-0 z-30 border-b transition-colors duration-150 ${
          highContrast
            ? "bg-black border-white"
            : "bg-[#0B0F14]/90 backdrop-blur-md border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
          >
            {t.brandTitle}
          </a>

          {/* Zone 2: 4 Single-line Text Navigation Links (Desktop) */}
          <nav
            aria-label={lang === "en" ? "Primary navigation" : "പ്രധാന നാവിഗേഷൻ"}
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-secondary)]"
          >
            <a
              href="#schemes-catalog"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("schemes-catalog");
              }}
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
            >
              {t.navSchemes}
            </a>
            <a
              href="#categories-section"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("categories-section");
              }}
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
            >
              {t.navCategories}
            </a>
            <a
              href="#scheme-wizard"
              onClick={(e) => {
                e.preventDefault();
                onJumpWizard();
              }}
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
            >
              {t.navWizard}
            </a>
            <a
              href="#accessibility-bar"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("accessibility-bar");
              }}
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
            >
              {t.navHelp}
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action — Language Toggle */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t.langToggleLabel}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                highContrast
                  ? "bg-yellow-400 text-black border-2 border-white hover:bg-white"
                  : "bg-emerald-400 text-emerald-950 hover:bg-emerald-300"
              }`}
            >
              <Languages className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.langButtonText}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sticky Bottom Navigation Bar (<= 62px height, < 10% viewport height) */}
      <nav
        aria-label={lang === "en" ? "Mobile quick navigation" : "മൊബൈൽ നാവിഗേഷൻ"}
        className={`md:hidden fixed bottom-0 left-0 right-0 z-40 border-t ${
          highContrast
            ? "bg-black border-t-2 border-white"
            : "bg-[#0B0F14]/95 backdrop-blur-md border-white/15"
        }`}
      >
        <div className="grid grid-cols-4 h-[62px] max-w-lg mx-auto">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={t.bottomNavHome}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
              activeSection === "home"
                ? highContrast
                  ? "text-yellow-400"
                  : "text-emerald-400"
                : "text-[var(--text-secondary)]"
            }`}
          >
            <Home className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t.bottomNavHome}</span>
          </button>

          <button
            type="button"
            onClick={onFocusSearch}
            aria-label={t.bottomNavSearch}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
              activeSection === "search"
                ? highContrast
                  ? "text-yellow-400"
                  : "text-emerald-400"
                : "text-[var(--text-secondary)]"
            }`}
          >
            <Search className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t.bottomNavSearch}</span>
          </button>

          <button
            type="button"
            onClick={onJumpWizard}
            aria-label={t.bottomNavWizard}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
              activeSection === "wizard"
                ? highContrast
                  ? "text-yellow-400"
                  : "text-emerald-400"
                : "text-[var(--text-secondary)]"
            }`}
          >
            <Compass className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t.bottomNavWizard}</span>
          </button>

          <button
            type="button"
            onClick={toggleHighContrast}
            aria-pressed={highContrast}
            aria-label={highContrast ? t.highContrastOn : t.highContrastOff}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
              highContrast ? "text-yellow-400 underline underline-offset-2" : "text-[var(--text-secondary)]"
            }`}
          >
            <Contrast className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t.bottomNavContrast}</span>
          </button>
        </div>
      </nav>
    </>
  );
}
