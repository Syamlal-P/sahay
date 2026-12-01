import { Check, ExternalLink, FileText } from "lucide-react";
import { categories, Scheme } from "../data/schemes";
import { schemeMlDetails } from "../data/translations";
import { useAccessibility } from "../context/AccessibilityContext";
import { useLanguage } from "../context/LanguageContext";

interface SchemeCardProps {
  scheme: Scheme;
  index: number;
  onSelectScheme: (scheme: Scheme) => void;
  matchReason?: string;
}

export function SchemeCard({ scheme, index, onSelectScheme, matchReason }: SchemeCardProps) {
  const { lang, t } = useLanguage();
  const { highContrast } = useAccessibility();

  const categoryObj = categories.find((c) => c.id === scheme.category);
  const mlDetail = schemeMlDetails[scheme.id];

  const categoryLabel = categoryObj
    ? lang === "ml"
      ? categoryObj.nameMl
      : categoryObj.nameEn
    : scheme.category;

  const purposeText = lang === "ml" && mlDetail ? mlDetail.purpose : scheme.purpose;
  const eligibilityList = lang === "ml" && mlDetail ? mlDetail.eligibility : scheme.eligibility;
  const benefitsList = lang === "ml" && mlDetail ? mlDetail.benefits : scheme.benefits;
  const documentsList = lang === "ml" && mlDetail ? mlDetail.documents : scheme.documents;

  const displayIndex = String(index + 1).padStart(2, "0");

  return (
    <article
      aria-labelledby={`scheme-title-${scheme.id}`}
      className={`flex flex-col justify-between rounded-2xl p-6 sm:p-7 transition-all duration-150 snap-start shrink-0 w-[86vw] sm:w-[400px] md:w-auto ${
        highContrast
          ? "bg-black border-2 border-white text-white"
          : "bg-[#121923] border border-white/12 hover:border-white/25 text-[var(--text-primary)]"
      }`}
    >
      <div>
        {/* Unboxed 1-line typographic kicker (Zero-pill discipline) */}
        <div className="flex items-center justify-between gap-3 text-xs sm:text-sm font-medium text-[var(--text-muted)]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono-tabular font-semibold text-[var(--accent-primary)]">
              {displayIndex}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{categoryLabel}</span>
          </div>
          {matchReason && (
            <span
              className={`text-xs font-semibold shrink-0 ${
                highContrast ? "text-yellow-400" : "text-sky-300"
              }`}
            >
              {matchReason}
            </span>
          )}
        </div>

        {/* Title (English + Malayalam paired) */}
        <h3
          id={`scheme-title-${scheme.id}`}
          className="mt-3 font-display text-2xl font-bold tracking-tight leading-snug text-[var(--text-primary)]"
        >
          {lang === "ml" ? scheme.nameMl : scheme.nameEn}
        </h3>
        <p className="mt-0.5 text-sm font-medium font-malayalam text-[var(--text-muted)]">
          {lang === "ml" ? scheme.nameEn : scheme.nameMl}
        </p>

        {/* Purpose */}
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          {purposeText}
        </p>

        {/* Benefit Amount Block */}
        <div
          className={`mt-5 rounded-xl p-4 ${
            highContrast
              ? "bg-black border-2 border-yellow-400"
              : "bg-[#0B0F14]/80 border border-white/10"
          }`}
        >
          <div className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
            {t.benefitHeading}
          </div>
          <dl className="mt-2.5 space-y-2">
            {benefitsList.map((benefit, idx) => (
              <div
                key={`${scheme.id}-benefit-${idx}`}
                className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-3 border-b border-white/8 last:border-b-0 pb-2 last:pb-0"
              >
                <dt className="text-sm text-[var(--text-secondary)]">{benefit.level}</dt>
                <dd
                  className={`text-sm sm:text-base font-bold font-mono-tabular ${
                    highContrast ? "text-yellow-400" : "text-emerald-300"
                  }`}
                >
                  {benefit.amount}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Eligibility Checklist */}
        <div className="mt-5">
          <h4 className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
            {t.eligibilityHeading}
          </h4>
          <ul className="mt-2.5 space-y-2">
            {eligibilityList.map((item, idx) => (
              <li
                key={`${scheme.id}-elig-${idx}`}
                className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[var(--text-secondary)]"
              >
                <Check
                  className={`w-4 h-4 mt-1 shrink-0 ${
                    highContrast ? "text-yellow-400" : "text-emerald-400"
                  }`}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Required Documents (clean typographic separator list) */}
        <div className="mt-5 pt-4 border-t border-white/10">
          <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--text-muted)]">
            <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.documentsHeading}</span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {documentsList.join(" · ")}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 pt-2 flex flex-col sm:flex-row gap-2.5">
        <button
          type="button"
          onClick={() => onSelectScheme(scheme)}
          aria-label={`${t.viewDetails} — ${lang === "ml" ? scheme.nameMl : scheme.nameEn}`}
          className={`min-h-[48px] px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap ${
            highContrast
              ? "bg-black text-white border-2 border-white hover:border-yellow-400"
              : "bg-white/8 text-[var(--text-secondary)] hover:bg-white/15 hover:text-white border border-white/15"
          }`}
        >
          <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.viewDetails}</span>
        </button>

        <a
          href="https://suneethi.sjd.kerala.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.applyNow} — ${lang === "ml" ? scheme.nameMl : scheme.nameEn}`}
          className={`flex-1 min-h-[48px] px-5 py-3 rounded-xl text-sm sm:text-base font-semibold flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap ${
            highContrast
              ? "bg-yellow-400 text-black border-2 border-white hover:bg-white"
              : "bg-emerald-400 text-emerald-950 hover:bg-emerald-300"
          }`}
        >
          <span>{t.applyNow}</span>
          <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
