import { useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ChevronRight,
  Contrast,
  GraduationCap,
  Heart,
  Phone,
  RotateCcw,
  Stethoscope,
  Type
} from "lucide-react";
import { Navigation } from "./components/Navigation";
import { SchemeCard } from "./components/SchemeCard";
import { SchemeDetailModal } from "./components/SchemeDetailModal";
import { SchemeWizard } from "./components/SchemeWizard";
import { SearchBar } from "./components/SearchBar";
import { AccessibilityProvider, useAccessibility } from "./context/AccessibilityContext";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { categories, Category, Scheme, schemes } from "./data/schemes";
import { schemeMlDetails } from "./data/translations";

const HERO_IMAGE = "/src/assets/images/hero_kerala_empowerment_1796143392095.jpg";

const CATEGORY_IMAGES: Record<Category["id"], string> = {
  education: "/src/assets/images/cat_education_welfare_1796143391678.jpg",
  treatment: "/src/assets/images/cat_treatment_devices_1796143392817.jpg",
  family: "/src/assets/images/cat_family_rehab_1796143393438.jpg"
};

function CategoryIcon({ icon, className }: { icon: Category["icon"]; className?: string }) {
  if (icon === "GraduationCap") return <GraduationCap className={className} aria-hidden="true" />;
  if (icon === "Stethoscope") return <Stethoscope className={className} aria-hidden="true" />;
  return <Heart className={className} aria-hidden="true" />;
}

function PortalContent() {
  const { lang, t } = useLanguage();
  const { highContrast, toggleHighContrast, largeText, toggleLargeText } = useAccessibility();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category["id"] | "all">("all");
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [activeNavSection, setActiveNavSection] = useState<"home" | "search" | "wizard" | "catalog">(
    "home"
  );

  const searchInputRef = useRef<HTMLInputElement>(null);

  const filteredSchemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return schemes.filter((scheme) => {
      if (selectedCategory !== "all" && scheme.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;

      const ml = schemeMlDetails[scheme.id];
      const cat = categories.find((c) => c.id === scheme.category);

      const searchableChunks = [
        scheme.nameEn,
        scheme.nameMl,
        scheme.purpose,
        ...scheme.eligibility,
        ...scheme.benefits.map((b) => `${b.level} ${b.amount}`),
        ...scheme.documents,
        cat?.nameEn ?? "",
        cat?.nameMl ?? "",
        ml?.purpose ?? "",
        ...(ml?.eligibility ?? []),
        ...(ml?.documents ?? []),
        ...(ml?.keywords ?? [])
      ]
        .join(" ")
        .toLowerCase();

      return searchableChunks.includes(q);
    });
  }, [searchQuery, selectedCategory]);

  const handleFocusSearch = () => {
    setActiveNavSection("search");
    const heroEl = document.getElementById("hero-search-anchor");
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 250);
  };

  const handleJumpWizard = () => {
    setActiveNavSection("wizard");
    const wizardEl = document.getElementById("scheme-wizard");
    if (wizardEl) {
      wizardEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectCategory = (catId: Category["id"]) => {
    setSelectedCategory(catId);
    setActiveNavSection("catalog");
    const catalogEl = document.getElementById("schemes-catalog");
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (value.trim().length > 0 && selectedCategory !== "all") {
      setSelectedCategory("all");
    }
  };

  return (
    <div
      id="top"
      className={`min-h-screen flex flex-col relative ${
        highContrast
          ? "bg-black text-white"
          : "bg-[#0B0F14] text-[#F8FAFC]"
      }`}
    >
      {/* Skip Link for Keyboard & Screen Reader Users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-yellow-400 focus:text-black focus:font-bold"
      >
        {lang === "ml" ? "പ്രധാന ഉള്ളടക്കത്തിലേക്ക് പോവുക" : "Skip to main content"}
      </a>

      {/* Atmospheric Multi-Tone Agency Backdrop (disabled in High Contrast mode) */}
      {!highContrast && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden z-0"
        >
          <div className="absolute -top-40 -left-32 w-[620px] h-[620px] rounded-full bg-blue-950/45 blur-[130px]" />
          <div className="absolute top-[22%] -right-40 w-[560px] h-[560px] rounded-full bg-emerald-950/40 blur-[130px]" />
          <div className="absolute bottom-[-120px] left-[20%] w-[520px] h-[520px] rounded-full bg-amber-950/25 blur-[140px]" />
        </div>
      )}

      <Navigation
        onFocusSearch={handleFocusSearch}
        onJumpWizard={handleJumpWizard}
        activeSection={activeNavSection}
      />

      <main id="main-content" className="relative z-10 flex-1 pb-24 md:pb-16">
        {/* HERO SECTION — Ese Agency Overlapping Editorial Typography */}
        <section
          aria-labelledby="hero-headline"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-16 pb-10 sm:pb-16"
        >
          {/* Accessibility & High Contrast Utility Bar */}
          <div
            id="accessibility-bar"
            className={`mb-8 flex flex-wrap items-center justify-between gap-3 pb-4 border-b ${
              highContrast ? "border-white" : "border-white/12"
            }`}
          >
            <p className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
              {t.heroKicker}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={toggleHighContrast}
                aria-pressed={highContrast}
                className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                  highContrast
                    ? "bg-yellow-400 text-black border-2 border-white"
                    : "bg-white/8 text-[var(--text-primary)] border border-white/15 hover:bg-white/15"
                }`}
              >
                <Contrast className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{highContrast ? t.highContrastOn : t.highContrastOff}</span>
              </button>

              <button
                type="button"
                onClick={toggleLargeText}
                aria-pressed={largeText}
                className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                  largeText
                    ? highContrast
                      ? "bg-yellow-400 text-black border-2 border-white"
                      : "bg-sky-400 text-slate-950"
                    : highContrast
                    ? "bg-black text-white border-2 border-white hover:border-yellow-400"
                    : "bg-white/8 text-[var(--text-primary)] border border-white/15 hover:bg-white/15"
                }`}
              >
                <Type className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.largeTextLabel}</span>
              </button>
            </div>
          </div>

          {/* Overlapping Split Hero Grid */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-0">
            {/* Editorial Visual Layer (Right 7 columns on Desktop) */}
            <div className="lg:col-start-6 lg:col-end-13 lg:row-start-1 relative rounded-3xl overflow-hidden aspect-[16/9] border border-white/15 bg-gradient-to-br from-[#162231] via-[#102620] to-[#1E1410]">
              <img
                src={HERO_IMAGE}
                alt={
                  lang === "ml"
                    ? "കേരളത്തിലെ ഒരു പൊതു വായനശാലയിൽ വിദ്യാർത്ഥിയും മുതിർന്ന വ്യക്തിയും ഒരുമിച്ച് പുസ്തകം വായിക്കുന്നു"
                    : "Young student and senior mentor reading together in a sunlit Kerala community library"
                }
                referrerPolicy="no-referrer"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
              {/* Measured Contrast Scrim for overlapping typography */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 ${
                  highContrast
                    ? "bg-black/70"
                    : "bg-gradient-to-t from-[#0B0F14]/90 via-[#0B0F14]/35 to-transparent lg:bg-gradient-to-r lg:from-[#0B0F14] lg:via-[#0B0F14]/55 lg:to-transparent"
                }`}
              />
            </div>

            {/* Massive Bold Overlapping Typography Layer (Left 8 columns on Desktop) */}
            <div className="lg:col-start-1 lg:col-end-9 lg:row-start-1 relative z-10 lg:pr-10">
              <h1
                id="hero-headline"
                className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] xl:text-[5.25rem] font-extrabold tracking-tighter leading-[0.98] text-balance text-[var(--text-primary)]"
              >
                {t.heroHeadline}
              </h1>

              <p
                className={`mt-4 text-xl sm:text-2xl lg:text-3xl font-bold font-malayalam tracking-tight ${
                  highContrast ? "text-yellow-400" : "text-emerald-300"
                }`}
              >
                {t.heroMalayalamTag}
              </p>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-2xl">
                {t.heroSubtitle}
              </p>

              {/* Hero Primary CTA -> Launches / Scrolls to Wizard */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleJumpWizard}
                  className={`min-h-[54px] px-6 py-3.5 rounded-xl text-base font-bold inline-flex items-center gap-3 transition-transform duration-150 active:scale-[0.99] cursor-pointer ${
                    highContrast
                      ? "bg-yellow-400 text-black border-2 border-white hover:bg-white"
                      : "bg-emerald-400 text-emerald-950 hover:bg-emerald-300 shadow-lg shadow-emerald-950/50"
                  }`}
                >
                  <span>{t.heroCtaWizard}</span>
                  <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Search Bar Anchor */}
          <div
            id="hero-search-anchor"
            className="mt-10 sm:mt-14 pt-8 border-t border-white/10"
          >
            <SearchBar
              ref={searchInputRef}
              query={searchQuery}
              onQueryChange={handleSearchChange}
              resultCount={filteredSchemes.length}
            />
          </div>

          {/* Inline Immediate Search Results Preview when searching */}
          {searchQuery.trim().length > 0 && (
            <div className="mt-8" aria-live="polite">
              {filteredSchemes.length > 0 ? (
                <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible scheme-scroll-track">
                  {filteredSchemes.map((scheme, idx) => (
                    <SchemeCard
                      key={`search-${scheme.id}`}
                      scheme={scheme}
                      index={idx}
                      onSelectScheme={setSelectedScheme}
                    />
                  ))}
                </div>
              ) : (
                <div
                  className={`rounded-2xl p-6 sm:p-8 ${
                    highContrast
                      ? "bg-black border-2 border-white"
                      : "bg-[#121923] border border-white/15"
                  }`}
                >
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {t.noResultsTitle}
                  </h3>
                  <p className="mt-2 text-base text-[var(--text-secondary)]">
                    {t.noResultsBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className={`mt-4 min-h-[44px] px-5 py-2.5 rounded-xl font-semibold text-sm inline-flex items-center gap-2 cursor-pointer ${
                      highContrast
                        ? "bg-yellow-400 text-black border-2 border-white"
                        : "bg-emerald-400 text-emerald-950 hover:bg-emerald-300"
                    }`}
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>{t.resetFilters}</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Unboxed Proof Strip below Hero */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm sm:text-base font-medium text-[var(--text-secondary)]">
            <span className="font-mono-tabular">{t.heroStatSchemes}</span>
            <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
            <span>{t.heroStatPillars}</span>
            <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
            <span>{t.heroStatBilingual}</span>
          </div>
        </section>

        {/* BENTO BOX CATEGORY GRID */}
        <motion.section
          id="categories-section"
          aria-labelledby="categories-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2
                id="categories-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance text-[var(--text-primary)]"
              >
                {t.categoriesHeading}
              </h2>
              <p className="mt-2 text-base sm:text-lg text-[var(--text-secondary)]">
                {t.categoriesSubheading}
              </p>
            </div>
          </div>

          {/* Asymmetric Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {categories.map((cat, idx) => {
              const count = schemes.filter((s) => s.category === cat.id).length;
              const isSelected = selectedCategory === cat.id;
              const spanClass =
                idx === 0 ? "lg:col-span-6" : idx === 1 ? "lg:col-span-3" : "lg:col-span-3";

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  aria-pressed={isSelected}
                  className={`${spanClass} group relative overflow-hidden rounded-3xl text-left min-h-[290px] sm:min-h-[340px] flex flex-col justify-end p-6 sm:p-8 transition-all duration-200 cursor-pointer ${
                    highContrast
                      ? `bg-black border-2 ${
                          isSelected ? "border-yellow-400" : "border-white hover:border-yellow-400"
                        }`
                      : `bg-[#121923] border ${
                          isSelected
                            ? "border-emerald-400 shadow-[0_0_40px_-10px_rgba(52,211,153,0.45)]"
                            : "border-white/15 hover:border-emerald-400/60 hover:shadow-[0_0_36px_-12px_rgba(52,211,153,0.35)]"
                        }`
                  }`}
                >
                  {/* Category Background Photograph */}
                  <img
                    src={CATEGORY_IMAGES[cat.id]}
                    alt={lang === "ml" ? cat.nameMl : cat.nameEn}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  {/* Scrim for Guaranteed Contrast */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 ${
                      highContrast
                        ? "bg-black/80"
                        : "bg-gradient-to-t from-[#0B0F14] via-[#0B0F14]/75 to-[#0B0F14]/20"
                    }`}
                  />

                  <div className="relative z-10 w-full">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                          highContrast
                            ? "bg-yellow-400 text-black"
                            : "bg-white/15 backdrop-blur-sm text-emerald-300"
                        }`}
                      >
                        <CategoryIcon icon={cat.icon} className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-mono-tabular font-semibold text-[var(--text-secondary)]">
                        {t.schemesCountLabel(count)}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl sm:text-[1.65rem] font-bold tracking-tight text-white">
                      {lang === "ml" ? cat.nameMl : cat.nameEn}
                    </h3>
                    <p className="mt-1 text-sm font-medium font-malayalam text-slate-300">
                      {lang === "ml" ? cat.nameEn : cat.nameMl}
                    </p>

                    <div
                      className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${
                        highContrast ? "text-yellow-400" : "text-emerald-300"
                      }`}
                    >
                      <span>{t.exploreCategory}</span>
                      <ChevronRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.section>

        {/* INTERACTIVE FIND MY SCHEME WIZARD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <SchemeWizard onSelectScheme={setSelectedScheme} />
        </motion.div>

        {/* COMPLETE SCHEME DIRECTORY */}
        <motion.section
          id="schemes-catalog"
          aria-labelledby="catalog-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p
                className={`text-xs sm:text-sm font-semibold tracking-wide ${
                  highContrast ? "text-yellow-400" : "text-emerald-400"
                }`}
              >
                {t.catalogKicker}
              </p>
              <h2
                id="catalog-heading"
                className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance text-[var(--text-primary)]"
              >
                {t.catalogTitle}
              </h2>
            </div>

            {/* Interactive Category Filter Buttons */}
            <div
              role="group"
              aria-label={lang === "ml" ? "വിഭാഗം തിരഞ്ഞെടുക്കുക" : "Filter schemes by category"}
              className="flex items-center gap-2 overflow-x-auto pb-1 scheme-scroll-track"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                aria-pressed={selectedCategory === "all"}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === "all"
                    ? highContrast
                      ? "bg-yellow-400 text-black border-2 border-white"
                      : "bg-emerald-400 text-emerald-950"
                    : highContrast
                    ? "bg-black text-white border-2 border-white hover:border-yellow-400"
                    : "bg-white/8 text-[var(--text-secondary)] border border-white/12 hover:bg-white/15 hover:text-white"
                }`}
              >
                {t.catalogAllTab} ({schemes.length})
              </button>

              {categories.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                const count = schemes.filter((s) => s.category === cat.id).length;
                return (
                  <button
                    key={`tab-${cat.id}`}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    aria-pressed={isSelected}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? highContrast
                          ? "bg-yellow-400 text-black border-2 border-white"
                          : "bg-emerald-400 text-emerald-950"
                        : highContrast
                        ? "bg-black text-white border-2 border-white hover:border-yellow-400"
                        : "bg-white/8 text-[var(--text-secondary)] border border-white/12 hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    {lang === "ml" ? cat.nameMl : cat.nameEn} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Horizontal Scroll Hint */}
          <p className="md:hidden mb-3 text-xs font-medium text-[var(--text-muted)]">
            {t.mobileScrollHint}
          </p>

          {/* Mobile Horizontal Scroll Track -> Multi-Column Grid on Tablet/Desktop */}
          {filteredSchemes.length > 0 ? (
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible scheme-scroll-track">
              {filteredSchemes.map((scheme, idx) => (
                <SchemeCard
                  key={scheme.id}
                  scheme={scheme}
                  index={idx}
                  onSelectScheme={setSelectedScheme}
                />
              ))}
            </div>
          ) : (
            <div
              className={`rounded-2xl p-8 text-center ${
                highContrast
                  ? "bg-black border-2 border-white"
                  : "bg-[#121923] border border-white/15"
              }`}
            >
              <h3 className="font-display text-xl font-bold">{t.noResultsTitle}</h3>
              <p className="mt-2 text-base text-[var(--text-secondary)]">{t.noResultsBody}</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className={`mt-5 min-h-[44px] px-5 py-2.5 rounded-xl font-semibold text-sm inline-flex items-center gap-2 cursor-pointer ${
                  highContrast
                    ? "bg-yellow-400 text-black border-2 border-white"
                    : "bg-emerald-400 text-emerald-950 hover:bg-emerald-300"
                }`}
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{t.resetFilters}</span>
              </button>
            </div>
          )}
        </motion.section>
      </main>

      {/* Quiet Institutional Footer */}
      <footer
        className={`relative z-10 border-t pb-24 md:pb-10 pt-10 ${
          highContrast
            ? "bg-black border-t-2 border-white"
            : "bg-[#080B0F] border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-bold text-[var(--text-primary)]">
              {t.brandTitle}
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">{t.footerDept}</p>
            <p className="mt-2 text-xs text-[var(--text-muted)]">{t.footerNote}</p>
          </div>

          <div className="flex items-center gap-2.5 text-sm sm:text-base font-mono-tabular font-semibold text-[var(--accent-primary)]">
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.footerHelpline}</span>
          </div>
        </div>
      </footer>

      {/* Scheme Detail & Sticky Mobile Apply Drawer */}
      <SchemeDetailModal
        scheme={selectedScheme}
        onClose={() => setSelectedScheme(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AccessibilityProvider>
      <LanguageProvider>
        <PortalContent />
      </LanguageProvider>
    </AccessibilityProvider>
  );
}
