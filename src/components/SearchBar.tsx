import { forwardRef } from "react";
import { Search, X } from "lucide-react";
import { useAccessibility } from "../context/AccessibilityContext";
import { useLanguage } from "../context/LanguageContext";

interface SearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  resultCount: number;
}

const SUGGESTED_QUERIES = [
  { labelEn: "Wheelchair", labelMl: "വീൽചെയർ", value: "Wheelchair" },
  { labelEn: "വിദ്യാഭ്യാസം", labelMl: "വിദ്യാഭ്യാസം", value: "വിദ്യാഭ്യാസം" },
  { labelEn: "Health Insurance", labelMl: "ആരോഗ്യ ഇൻഷുറൻസ്", value: "Insurance" },
  { labelEn: "Mother", labelMl: "അമ്മ", value: "Mother" },
  { labelEn: "Scholarship", labelMl: "സ്കോളർഷിപ്പ്", value: "Scholarship" }
];

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ query, onQueryChange, resultCount }, ref) => {
    const { lang, t } = useLanguage();
    const { highContrast } = useAccessibility();

    return (
      <div className="w-full" role="search" aria-label={t.searchLabel}>
        <label htmlFor="scheme-search-input" className="sr-only">
          {t.searchLabel}
        </label>

        <div
          className={`relative flex items-center rounded-xl transition-all duration-150 ${
            highContrast
              ? "bg-black border-2 border-white focus-within:border-yellow-400"
              : "bg-[#121923] border border-white/20 focus-within:border-emerald-400 shadow-lg shadow-black/40"
          }`}
        >
          <Search
            className={`w-6 h-6 ml-4 sm:ml-5 shrink-0 ${
              highContrast ? "text-yellow-400" : "text-emerald-400"
            }`}
            aria-hidden="true"
          />

          <input
            ref={ref}
            id="scheme-search-input"
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full min-h-[58px] sm:min-h-[64px] bg-transparent px-4 py-3 text-base sm:text-lg text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />

          {query.trim().length > 0 && (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              aria-label={t.searchClear}
              className={`min-h-[44px] min-w-[44px] mr-2 flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
                highContrast
                  ? "text-white hover:bg-yellow-400 hover:text-black"
                  : "text-slate-300 hover:text-white hover:bg-white/10"
              }`}
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Quick suggestions & live result status */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs sm:text-sm font-medium text-[var(--text-muted)]">
              {t.searchSuggestionsLabel}
            </span>
            {SUGGESTED_QUERIES.map((item) => {
              const isActive = query.toLowerCase() === item.value.toLowerCase();
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => onQueryChange(isActive ? "" : item.value)}
                  aria-pressed={isActive}
                  className={`min-h-[36px] px-3 py-1 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? highContrast
                        ? "bg-yellow-400 text-black border border-white"
                        : "bg-emerald-400 text-emerald-950"
                      : highContrast
                      ? "bg-black text-white border border-white hover:border-yellow-400"
                      : "bg-white/5 text-[var(--text-secondary)] border border-white/10 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {lang === "ml" ? item.labelMl : item.labelEn}
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="text-sm font-medium font-mono-tabular text-[var(--text-secondary)]"
          >
            {t.searchCount(resultCount)}
          </p>
        </div>
      </div>
    );
  }
);

SearchBar.displayName = "SearchBar";
