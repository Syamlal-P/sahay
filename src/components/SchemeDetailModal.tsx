import { useEffect, useState } from "react";
import { CheckSquare, ExternalLink, Square, X } from "lucide-react";
import { Scheme } from "../data/schemes";
import { schemeMlDetails } from "../data/translations";
import { useAccessibility } from "../context/AccessibilityContext";
import { useLanguage } from "../context/LanguageContext";

interface SchemeDetailModalProps {
  scheme: Scheme | null;
  onClose: () => void;
}

export function SchemeDetailModal({ scheme, onClose }: SchemeDetailModalProps) {
  const { lang, t } = useLanguage();
  const { highContrast } = useAccessibility();
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setCheckedDocs({});
  }, [scheme?.id]);

  useEffect(() => {
    if (!scheme) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [scheme, onClose]);

  if (!scheme) return null;

  const mlDetail = schemeMlDetails[scheme.id];
  const title = lang === "ml" ? scheme.nameMl : scheme.nameEn;
  const subTitle = lang === "ml" ? scheme.nameEn : scheme.nameMl;
  const purpose = lang === "ml" && mlDetail ? mlDetail.purpose : scheme.purpose;
  const benefits = lang === "ml" && mlDetail ? mlDetail.benefits : scheme.benefits;
  const documents = lang === "ml" && mlDetail ? mlDetail.documents : scheme.documents;

  const checkedCount = Object.values(checkedDocs).filter(Boolean).length;

  const toggleDoc = (idx: number) => {
    setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-scheme-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl flex flex-col justify-between ${
          highContrast
            ? "bg-black border-2 border-white text-white"
            : "bg-[#121923] border border-white/20 text-[var(--text-primary)] shadow-2xl"
        }`}
      >
        <div className="p-6 sm:p-8">
          {/* Top Modal Header */}
          <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-5">
            <div>
              <h2
                id="modal-scheme-title"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
              >
                {title}
              </h2>
              <p className="mt-1 text-sm font-medium font-malayalam text-[var(--text-muted)]">
                {subTitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.modalClose}
              className={`min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                highContrast
                  ? "bg-black border-2 border-white text-white hover:bg-yellow-400 hover:text-black"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)]">
            {purpose}
          </p>

          {/* Benefits Summary */}
          <div className="mt-5 rounded-xl p-4 bg-[#0B0F14] border border-white/12">
            <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
              {t.benefitHeading}
            </h3>
            <dl className="mt-2 space-y-2">
              {benefits.map((b, i) => (
                <div key={i} className="flex flex-wrap items-baseline justify-between gap-2">
                  <dt className="text-sm text-[var(--text-secondary)]">{b.level}</dt>
                  <dd
                    className={`text-sm sm:text-base font-bold font-mono-tabular ${
                      highContrast ? "text-yellow-400" : "text-emerald-300"
                    }`}
                  >
                    {b.amount}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Interactive Document Readiness Checklist */}
          <div className="mt-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                {t.documentsHeading}
              </h3>
              <span
                className={`text-sm font-mono-tabular font-semibold ${
                  highContrast ? "text-yellow-400" : "text-emerald-300"
                }`}
              >
                {t.modalReadiness(checkedCount, documents.length)}
              </span>
            </div>
            <p className="mt-1 text-sm text-[var(--text-muted)]">{t.modalChecklistHint}</p>

            <div className="mt-3 space-y-2.5">
              {documents.map((doc, idx) => {
                const isChecked = !!checkedDocs[idx];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleDoc(idx)}
                    aria-pressed={isChecked}
                    className={`w-full min-h-[48px] px-4 py-3 rounded-xl text-left flex items-center gap-3 transition-colors cursor-pointer ${
                      isChecked
                        ? highContrast
                          ? "bg-yellow-400 text-black border-2 border-white"
                          : "bg-emerald-400/15 border border-emerald-400/50 text-white"
                        : highContrast
                        ? "bg-black text-white border-2 border-white"
                        : "bg-white/5 border border-white/10 hover:bg-white/10 text-[var(--text-secondary)]"
                    }`}
                  >
                    {isChecked ? (
                      <CheckSquare className="w-5 h-5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Square className="w-5 h-5 shrink-0" aria-hidden="true" />
                    )}
                    <span className="text-sm sm:text-base font-medium">{doc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submission Guidance */}
          <div className="mt-6 rounded-xl p-4 border border-white/15 bg-[#0B0F14]/70">
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              {t.modalWhereToApply}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.modalApplyInstructions}
            </p>
          </div>
        </div>

        {/* Sticky Mobile/Dialog Apply Now Footer */}
        <div
          className={`sticky bottom-0 p-4 sm:px-8 sm:py-5 border-t ${
            highContrast
              ? "bg-black border-t-2 border-white"
              : "bg-[#0B0F14]/95 backdrop-blur-md border-white/15"
          }`}
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="https://suneethi.sjd.kerala.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.applyNow} — ${title}`}
              className={`flex-1 min-h-[48px] px-5 py-3 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-colors ${
                highContrast
                  ? "bg-yellow-400 text-black border-2 border-white hover:bg-white"
                  : "bg-emerald-400 text-emerald-950 hover:bg-emerald-300"
              }`}
            >
              <span>{t.applyNow}</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
