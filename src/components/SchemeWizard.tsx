import { useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, RotateCcw } from "lucide-react";
import { Scheme, schemes } from "../data/schemes";
import { useAccessibility } from "../context/AccessibilityContext";
import { useLanguage } from "../context/LanguageContext";
import { SchemeCard } from "./SchemeCard";

type RoleOption = "student" | "parent" | "individual" | "caregiver";
type NeedOption = "education" | "insurance" | "equipment" | "respite";
type IncomeOption = "below_1l" | "above_1l";

interface SchemeWizardProps {
  onSelectScheme: (scheme: Scheme) => void;
}

export function SchemeWizard({ onSelectScheme }: SchemeWizardProps) {
  const { lang, t } = useLanguage();
  const { highContrast } = useAccessibility();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [role, setRole] = useState<RoleOption | null>(null);
  const [need, setNeed] = useState<NeedOption | null>(null);
  const [income, setIncome] = useState<IncomeOption | null>(null);

  const roles: { id: RoleOption; en: string; ml: string; descEn: string; descMl: string }[] = [
    {
      id: "student",
      en: "Student",
      ml: "വിദ്യാർത്ഥി",
      descEn: "School, HSE, ITI, or College learner",
      descMl: "സ്കൂൾ, ഹയർ സെക്കൻഡറി, കോളേജ് വിദ്യാർത്ഥി"
    },
    {
      id: "parent",
      en: "Parent",
      ml: "രക്ഷിതാവ് / അമ്മ",
      descEn: "Parent with disability or mother of infant",
      descMl: "ഭിന്നശേഷിയുള്ള രക്ഷിതാവ് അല്ലെങ്കിൽ അമ്മ"
    },
    {
      id: "individual",
      en: "Person with Disability",
      ml: "ഭിന്നശേഷിയുള്ള വ്യക്തി",
      descEn: "Seeking equipment, medical aid, or support",
      descMl: "ഉപകരണങ്ങൾ, ചികിത്സ, തൊഴിൽ സഹായം തേടുന്നവർ"
    },
    {
      id: "caregiver",
      en: "Caregiver",
      ml: "പരിചാരകൻ / കുടുംബാംഗം",
      descEn: "Supporting a person with severe disability",
      descMl: "ഗുരുതര ഭിന്നശേഷിയുള്ളവരെ പരിചരിക്കുന്നവർ"
    }
  ];

  const needs: { id: NeedOption; en: string; ml: string; descEn: string; descMl: string }[] = [
    {
      id: "education",
      en: "Education",
      ml: "വിദ്യാഭ്യാസം",
      descEn: "Scholarships, uniforms, exam & book aid",
      descMl: "സ്കോളർഷിപ്പ്, യൂണിഫോം, പഠനോപകരണ സഹായം"
    },
    {
      id: "insurance",
      en: "Health Insurance & Treatment",
      ml: "ആരോഗ്യ ഇൻഷുറൻസും ചികിത്സയും",
      descEn: "Niramaya cover & emergency medical relief",
      descMl: "നിരാമയ ഇൻഷുറൻസും ചികിത്സാ ധനസഹായവും"
    },
    {
      id: "equipment",
      en: "Assistive Equipment",
      ml: "സഹായ ഉപകരണങ്ങൾ",
      descEn: "Wheelchairs, hearing aids, mobility & vision support",
      descMl: "വീൽചെയർ, ശ്രവണസഹായി, വാക്കർ, കാഴ്ച സഹായം"
    },
    {
      id: "respite",
      en: "Respite & Family Care",
      ml: "കുടുംബ സംരക്ഷണവും താമസ പരിചരണവും",
      descEn: "Post-natal care & temporary residential care",
      descMl: "മാതൃജ്യോതി, അൻപ് വീട് താൽക്കാലിക പരിചരണം"
    }
  ];

  const incomes: { id: IncomeOption; en: string; ml: string; descEn: string; descMl: string }[] = [
    {
      id: "below_1l",
      en: "Below ₹1 Lakh / BPL",
      ml: "₹1 ലക്ഷത്തിന് താഴെ / BPL",
      descEn: "Annual family income ≤ ₹1,00,000 or BPL card",
      descMl: "കുടുംബ വാർഷിക വരുമാനം ഒരു ലക്ഷത്തിൽ താഴെ"
    },
    {
      id: "above_1l",
      en: "Above ₹1 Lakh",
      ml: "₹1 ലക്ഷത്തിന് മുകളിൽ",
      descEn: "Shows schemes without strict ₹1L income cap",
      descMl: "വരുമാന പരിധി ബാധകമല്ലാത്ത പദ്ധതികൾ"
    }
  ];

  const matchedSchemes = useMemo(() => {
    if (!role || !need || !income) return [];

    return schemes.filter((scheme) => {
      // Filter by need first
      if (need === "education" && scheme.category !== "education") {
        return false;
      }
      if (need === "insurance" && !["niramaya", "relief-fund"].includes(scheme.id)) {
        return false;
      }
      if (need === "equipment" && !["assistive-devices", "visual-advocate"].includes(scheme.id)) {
        return false;
      }
      if (need === "respite" && !["matru-jyothi", "anpu-veedu"].includes(scheme.id)) {
        return false;
      }

      // Filter by income constraint where strictly capped
      if (income === "above_1l") {
        const hasStrict1LCap = [
          "higher-edu-scholarship",
          "assistive-devices",
          "visual-advocate",
          "matru-jyothi",
          "vidyakiranam"
        ].includes(scheme.id);
        if (hasStrict1LCap) return false;
      }

      // Role refinement when matches are broad
      if (role === "caregiver" && need === "respite") {
        return scheme.id === "anpu-veedu" || scheme.id === "matru-jyothi";
      }
      if (role === "parent" && need === "education") {
        return scheme.id === "vidyakiranam" || scheme.id === "vidyajyothi";
      }

      return true;
    });
  }, [role, need, income]);

  const handleReset = () => {
    setRole(null);
    setNeed(null);
    setIncome(null);
    setStep(1);
  };

  return (
    <section
      id="scheme-wizard"
      aria-labelledby="wizard-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
    >
      <div
        className={`rounded-3xl p-6 sm:p-10 transition-colors ${
          highContrast
            ? "bg-black border-2 border-white"
            : "bg-gradient-to-br from-[#121923] via-[#131F2E] to-[#0D1A18] border border-white/15"
        }`}
      >
        {/* Header & Progress */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/12 pb-6">
          <div>
            <p
              className={`text-xs sm:text-sm font-semibold tracking-wide ${
                highContrast ? "text-yellow-400" : "text-emerald-400"
              }`}
            >
              {t.wizardKicker}
            </p>
            <h2
              id="wizard-heading"
              className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance text-[var(--text-primary)]"
            >
              {t.wizardTitle}
            </h2>
            <p className="mt-2 text-base text-[var(--text-secondary)] max-w-2xl">
              {t.wizardSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {step <= 3 && (
              <span className="text-sm font-mono-tabular font-semibold text-[var(--text-secondary)]">
                {t.wizardStepOf(step, 3)}
              </span>
            )}
            {(step > 1 || role !== null) && (
              <button
                type="button"
                onClick={handleReset}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                  highContrast
                    ? "bg-black text-white border-2 border-white hover:bg-yellow-400 hover:text-black"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{t.wizardReset}</span>
              </button>
            )}
          </div>
        </div>

        {/* Step Progress Bar */}
        <div className="mt-6 grid grid-cols-3 gap-2" aria-hidden="true">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 rounded-full transition-colors ${
                step > s || (step === s && s <= 3)
                  ? highContrast
                    ? "bg-yellow-400"
                    : "bg-emerald-400"
                  : "bg-white/15"
              }`}
            />
          ))}
        </div>

        {/* Interactive Step Content */}
        <div className="mt-8" aria-live="polite">
          {step === 1 && (
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {t.wizardStep1Q}
              </h3>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {roles.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setRole(item.id);
                      setStep(2);
                    }}
                    className={`min-h-[112px] text-left p-5 rounded-2xl transition-all duration-150 flex flex-col justify-between cursor-pointer ${
                      role === item.id
                        ? highContrast
                          ? "bg-yellow-400 text-black border-2 border-white"
                          : "bg-emerald-400/20 border-2 border-emerald-400 text-white"
                        : highContrast
                        ? "bg-black text-white border-2 border-white hover:border-yellow-400"
                        : "bg-[#0B0F14]/70 border border-white/15 hover:border-emerald-400/60 hover:bg-[#0B0F14]"
                    }`}
                  >
                    <span className="font-display text-lg font-bold">
                      {lang === "ml" ? item.ml : item.en}
                    </span>
                    <span
                      className={`mt-2 text-sm ${
                        role === item.id && highContrast ? "text-black" : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {lang === "ml" ? item.descMl : item.descEn}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {t.wizardStep2Q}
                </h3>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>{t.wizardBack}</span>
                </button>
              </div>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {needs.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setNeed(item.id);
                      setStep(3);
                    }}
                    className={`min-h-[112px] text-left p-5 rounded-2xl transition-all duration-150 flex flex-col justify-between cursor-pointer ${
                      need === item.id
                        ? highContrast
                          ? "bg-yellow-400 text-black border-2 border-white"
                          : "bg-emerald-400/20 border-2 border-emerald-400 text-white"
                        : highContrast
                        ? "bg-black text-white border-2 border-white hover:border-yellow-400"
                        : "bg-[#0B0F14]/70 border border-white/15 hover:border-emerald-400/60 hover:bg-[#0B0F14]"
                    }`}
                  >
                    <span className="font-display text-lg font-bold">
                      {lang === "ml" ? item.ml : item.en}
                    </span>
                    <span
                      className={`mt-2 text-sm ${
                        need === item.id && highContrast ? "text-black" : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {lang === "ml" ? item.descMl : item.descEn}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {t.wizardStep3Q}
                </h3>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>{t.wizardBack}</span>
                </button>
              </div>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {incomes.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setIncome(item.id);
                      setStep(4);
                    }}
                    className={`min-h-[112px] text-left p-6 rounded-2xl transition-all duration-150 flex flex-col justify-between cursor-pointer ${
                      income === item.id
                        ? highContrast
                          ? "bg-yellow-400 text-black border-2 border-white"
                          : "bg-emerald-400/20 border-2 border-emerald-400 text-white"
                        : highContrast
                        ? "bg-black text-white border-2 border-white hover:border-yellow-400"
                        : "bg-[#0B0F14]/70 border border-white/15 hover:border-emerald-400/60 hover:bg-[#0B0F14]"
                    }`}
                  >
                    <span className="font-display text-xl font-bold">
                      {lang === "ml" ? item.ml : item.en}
                    </span>
                    <span
                      className={`mt-2 text-sm ${
                        income === item.id && highContrast ? "text-black" : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {lang === "ml" ? item.descMl : item.descEn}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2
                    className={`w-6 h-6 shrink-0 ${
                      highContrast ? "text-yellow-400" : "text-emerald-400"
                    }`}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                    {t.wizardResultsTitle(matchedSchemes.length)}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>{t.wizardBack}</span>
                </button>
              </div>

              {matchedSchemes.length > 0 ? (
                <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-2 px-2 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible scheme-scroll-track">
                  {matchedSchemes.map((scheme, idx) => (
                    <SchemeCard
                      key={scheme.id}
                      scheme={scheme}
                      index={idx}
                      onSelectScheme={onSelectScheme}
                      matchReason={lang === "ml" ? "അനുയോജ്യം" : "Matched"}
                    />
                  ))}
                </div>
              ) : (
                <div className="p-6 rounded-2xl border border-white/15 bg-[#0B0F14]/60">
                  <p className="text-base text-[var(--text-secondary)]">{t.wizardResultsEmpty}</p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className={`mt-4 min-h-[44px] px-5 py-2.5 rounded-xl font-semibold text-sm cursor-pointer ${
                      highContrast
                        ? "bg-yellow-400 text-black border-2 border-white"
                        : "bg-emerald-400 text-emerald-950 hover:bg-emerald-300"
                    }`}
                  >
                    {t.wizardReset}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
