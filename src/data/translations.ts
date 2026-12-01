export type Language = "en" | "ml";

export interface SchemeMlDetail {
  purpose: string;
  eligibility: string[];
  benefits: { level: string; amount: string }[];
  documents: string[];
  keywords: string[];
}

export const schemeMlDetails: Record<string, SchemeMlDetail> = {
  vidyajyothi: {
    purpose: "ഭിന്നശേഷിക്കാരായ വിദ്യാർത്ഥികൾക്ക് പഠനോപകരണങ്ങൾക്കും യൂണിഫോമിനുമുള്ള ധനസഹായം.",
    eligibility: [
      "കുറഞ്ഞത് 40% ഭിന്നശേഷി",
      "ബി.പി.എൽ വിഭാഗത്തിന് മുൻഗണന",
      "സ്കൂൾ, ഹയർ സെക്കൻഡറി, ഉന്നത വിദ്യാഭ്യാസ സ്ഥാപനങ്ങളിൽ പഠിക്കുന്നവർ"
    ],
    benefits: [
      { level: "ക്ലാസ് 9, 10", amount: "₹1,000 + ₹1,500 (യൂണിഫോം)" },
      { level: "പ്ലസ് വൺ/ടു, ഐ.ടി.ഐ, പോളിടെക്നിക്", amount: "₹2,000 + ₹1,500 (യൂണിഫോം)" },
      { level: "ഡിഗ്രി / ഡിപ്ലോമ / പി.ജി", amount: "₹3,000" }
    ],
    documents: ["ഭിന്നശേഷി സർട്ടിഫിക്കറ്റ്", "സ്ഥാപന മേധാവിയുടെ സാക്ഷ്യപത്രം", "വിദ്യാർത്ഥി ഐ.ഡി", "ബാങ്ക് അക്കൗണ്ട് വിവരങ്ങൾ"],
    keywords: ["education", "school", "uniform", "books", "student", "വിദ്യാഭ്യാസം", "സ്കൂൾ", "യൂണിഫോം", "പഠനം"]
  },
  vidyakiranam: {
    purpose: "ഭിന്നശേഷിക്കാരായ മാതാപിതാക്കളുടെ മക്കൾക്കുള്ള പ്രതിമാസ വിദ്യാഭ്യാസ ധനസഹായം.",
    eligibility: [
      "മാതാപിതാക്കളിൽ ഒരാൾക്കെങ്കിലും കുറഞ്ഞത് 40% ഭിന്നശേഷി",
      "ബി.പി.എൽ കുടുംബം",
      "അംഗീകൃത വിദ്യാഭ്യാസ സ്ഥാപനത്തിൽ പഠിക്കുന്നവർ"
    ],
    benefits: [
      { level: "ക്ലാസ് 1-5", amount: "₹300/മാസം" },
      { level: "ക്ലാസ് 6-10", amount: "₹500/മാസം" },
      { level: "പ്ലസ് വൺ/ടു, ഐ.ടി.ഐ", amount: "₹750/മാസം" },
      { level: "ഡിഗ്രി / പി.ജി / പോളിടെക്നിക്", amount: "₹1,000/മാസം" }
    ],
    documents: ["രക്ഷിതാവിന്റെ ഭിന്നശേഷി സർട്ടിഫിക്കറ്റ്", "ബി.പി.എൽ രേഖ", "പഠന സർട്ടിഫിക്കറ്റ്", "ബാങ്ക് വിവരങ്ങൾ", "തിരിച്ചറിയൽ രേഖ"],
    keywords: ["education", "parent", "scholarship", "monthly", "വിദ്യാഭ്യാസം", "കുട്ടികൾ", "രക്ഷിതാവ്", "സ്കോളർഷിപ്പ്"]
  },
  "higher-edu-scholarship": {
    purpose: "വിദൂര വിദ്യാഭ്യാസം, ഓപ്പൺ യൂണിവേഴ്സിറ്റി, പ്രൈവറ്റ് രജിസ്ട്രേഷൻ വഴിയുള്ള ഉന്നത പഠനത്തിന് ധനസഹായം.",
    eligibility: ["കുടുംബ വാർഷിക വരുമാനം ₹1,00,000-ൽ താഴെ", "വിദൂര/ഓപ്പൺ/പ്രൈവറ്റ് രീതിയിൽ ഉന്നത വിദ്യാഭ്യാസം"],
    benefits: [{ level: "ഫീസ് റീഇംബേഴ്സ്മെന്റ്", amount: "പരമാവധി ₹10,000" }],
    documents: ["ഭിന്നശേഷി സർട്ടിഫിക്കറ്റ്", "വരുമാന സർട്ടിഫിക്കറ്റ്", "യൂണിവേഴ്സിറ്റി രജിസ്ട്രേഷൻ", "ഫീസ് രസീതുകൾ"],
    keywords: ["education", "college", "degree", "distance", "scholarship", "വിദ്യാഭ്യാസം", "കോളേജ്", "ബിരുദം", "സ്കോളർഷിപ്പ്"]
  },
  "equiv-exam": {
    purpose: "തുല്യതാ പരീക്ഷകൾക്ക് തയ്യാറെടുക്കുന്ന ഭിന്നശേഷിക്കാരായ വിദ്യാർത്ഥികൾക്കുള്ള ധനസഹായം.",
    eligibility: ["പത്താം ക്ലാസ് / പ്ലസ് വൺ / പ്ലസ് ടു തുല്യതാ പരീക്ഷയ്ക്ക് രജിസ്റ്റർ ചെയ്തവർ"],
    benefits: [{ level: "ഒറ്റത്തവണ സഹായം", amount: "സർക്കാർ ഉത്തരവ് പ്രകാരം" }],
    documents: ["ഭിന്നശേഷി സർട്ടിഫിക്കറ്റ്", "പരീക്ഷാ രജിസ്ട്രേഷൻ", "സ്ഥാപന സാക്ഷ്യപത്രം"],
    keywords: ["education", "exam", "sslc", "equivalent", "വിദ്യാഭ്യാസം", "പരീക്ഷ", "തുല്യത"]
  },
  vijayamritham: {
    purpose: "പഠനത്തിൽ മികച്ച വിജയം നേടുന്ന ഭിന്നശേഷിക്കാരായ വിദ്യാർത്ഥികളെ ആദരിക്കുന്നതിനുള്ള പുരസ്കാരം.",
    eligibility: ["കുറഞ്ഞത് 40% ഭിന്നശേഷി", "ആദ്യ അവസരത്തിൽ തന്നെ വിജയം", "കേരളത്തിലെ അംഗീകൃത സ്ഥാപനം"],
    benefits: [{ level: "അവാർഡ്", amount: "സർക്കാർ ഉത്തരവ് പ്രകാരം" }],
    documents: ["മാർക്ക് ലിസ്റ്റ്", "യോഗ്യതാ സർട്ടിഫിക്കറ്റ്", "ഭിന്നശേഷി സർട്ടിഫിക്കറ്റ്", "ആധാർ"],
    keywords: ["education", "award", "merit", "excellence", "വിദ്യാഭ്യാസം", "അവാർഡ്", "വിജയം"]
  },
  niramaya: {
    purpose: "നാഷണൽ ട്രസ്റ്റ് ആക്ട് പ്രകാരമുള്ള പ്രത്യേക ഭിന്നശേഷി വിഭാഗങ്ങൾക്കുള്ള സമഗ്ര ആരോഗ്യ ഇൻഷുറൻസ്.",
    eligibility: ["ഓട്ടിസം (Autism)", "സെറിബ്രൽ പാൾസി", "ബൗദ്ധിക വെല്ലുവിളി", "മൾട്ടിപ്പിൾ ഡിസെബിലിറ്റി"],
    benefits: [{ level: "വാർഷിക പരിരക്ഷ", amount: "₹1,00,000 വരെ" }],
    documents: ["ഭിന്നശേഷി രേഖകൾ", "തിരിച്ചറിയൽ രേഖ", "രജിസ്ട്രേഷൻ രേഖകൾ"],
    keywords: ["health", "insurance", "autism", "medical", "treatment", "ആരോഗ്യം", "ഇൻഷുറൻസ്", "ചികിത്സ", "ഓട്ടിസം"]
  },
  "assistive-devices": {
    purpose: "ചലനശേഷിയും സ്വയംപര്യാപ്തതയും മെച്ചപ്പെടുത്തുന്നതിനുള്ള സഹായ ഉപകരണങ്ങളുടെ വിതരണം.",
    eligibility: ["കുറഞ്ഞത് 40% ഭിന്നശേഷി", "വാർഷിക വരുമാനം ₹1,00,000-ൽ താഴെ", "മെഡിക്കൽ ബോർഡ് ശുപാർശ"],
    benefits: [{ level: "ഉപകരണ സഹായം", amount: "വീൽചെയർ, ശ്രവണസഹായി, കൃത്രിമ അവയവങ്ങൾ, വാക്കർ, ക്രച്ചസ്, കാഴ്ച സഹായ ഉപകരണങ്ങൾ" }],
    documents: ["ഭിന്നശേഷി സർട്ടിഫിക്കറ്റ്", "വരുമാന സർട്ടിഫിക്കറ്റ്", "മെഡിക്കൽ ബോർഡ് ശുപാർശ"],
    keywords: ["wheelchair", "hearing aid", "device", "equipment", "walker", "mobility", "ഉപകരണം", "വീൽചെയർ", "ശ്രവണസഹായി", "ചികിത്സ"]
  },
  "relief-fund": {
    purpose: "അടിയന്തര ചികിത്സയ്ക്കും മെഡിക്കൽ ചെലവുകൾക്കുമുള്ള അടിയന്തര ധനസഹായ നിധി.",
    eligibility: ["നിശ്ചിത വരുമാന പരിധിയിലുള്ളവർ (ഗ്രാമ/നഗര മാനദണ്ഡം)"],
    benefits: [{ level: "ഒറ്റത്തവണ സഹായം", amount: "ചികിത്സാ ആവശ്യാനുസരണം" }],
    documents: ["ഭിന്നശേഷി സർട്ടിഫിക്കറ്റ്", "വരുമാന സർട്ടിഫിക്കറ്റ്", "ചികിത്സാ സർട്ടിഫിക്കറ്റ്", "റേഷൻ കാർഡ്"],
    keywords: ["medical", "emergency", "treatment", "relief", "hospital", "ചികിത്സ", "ദുരിതാശ്വാസം", "ആശുപത്രി"]
  },
  "visual-advocate": {
    purpose: "കാഴ്ചപരിമിതിയുള്ള അഭിഭാഷകർക്ക് റീഡർ (വായനാ) സഹായത്തിനുള്ള പ്രതിമാസ ധനസഹായം.",
    eligibility: ["കേരളത്തിൽ പ്രാക്ടീസ് ചെയ്യുന്ന അഭിഭാഷകൻ", "വാർഷിക വരുമാനം ₹1,00,000-ൽ താഴെ", "റീഡർക്ക് എസ്.എസ്.എൽ.സി യോഗ്യത"],
    benefits: [{ level: "പ്രതിമാസ സഹായം", amount: "സർക്കാർ ഉത്തരവ് പ്രകാരം" }],
    documents: ["നേത്രരോഗ വിദഗ്ധന്റെ സർട്ടിഫിക്കറ്റ്", "വരുമാന സർട്ടിഫിക്കറ്റ്", "അഭിഭാഷക യോഗ്യത", "കോടതി സാക്ഷ്യപത്രം"],
    keywords: ["vision", "blind", "advocate", "lawyer", "reader", "കാഴ്ച", "അഭിഭാഷകൻ", "വായന"]
  },
  "matru-jyothi": {
    purpose: "ഭിന്നശേഷിക്കാരായ അമ്മമാർക്ക് പ്രസവാനന്തര പരിചരണത്തിനുള്ള ധനസഹായം.",
    eligibility: ["ഭിന്നശേഷിയുള്ള അമ്മ", "കുടുംബ വാർഷിക വരുമാനം ₹1,00,000-ൽ താഴെ", "കുട്ടിക്ക് 2 വയസ്സാകുന്നത് വരെ ബാധകം"],
    benefits: [{ level: "ഒറ്റത്തവണ സഹായം", amount: "₹2,000" }],
    documents: ["അമ്മയുടെ ഭിന്നശേഷി സർട്ടിഫിക്കറ്റ്", "വരുമാന സർട്ടിഫിക്കറ്റ്", "കുട്ടിയുടെ ജനന സർട്ടിഫിക്കറ്റ്", "ബാങ്ക് വിവരങ്ങൾ"],
    keywords: ["mother", "baby", "child", "family", "post-natal", "അമ്മ", "കുഞ്ഞ്", "കുടുംബം", "മാതൃ"]
  },
  "anpu-veedu": {
    purpose: "പരിചാരകർക്ക് അടിയന്തര സാഹചര്യങ്ങളിൽ മാറിനിൽക്കേണ്ടി വരുമ്പോൾ തീവ്ര ഭിന്നശേഷിക്കാർക്ക് താൽക്കാലിക താമസ സൗകര്യം.",
    eligibility: [
      "തീവ്ര ബൗദ്ധിക വെല്ലുവിളി, ഓട്ടിസം, സെറിബ്രൽ പാൾസി, മൾട്ടിപ്പിൾ ഡിസെബിലിറ്റി",
      "പരിചാരകരുടെ അടിയന്തര സാഹചര്യം (ആശുപത്രി, യാത്ര മുതലായവ)"
    ],
    benefits: [{ level: "താമസ പരിചരണം", amount: "അംഗീകൃത കേന്ദ്രങ്ങളിൽ താൽക്കാലിക താമസം" }],
    documents: ["ഭിന്നശേഷി സർട്ടിഫിക്കറ്റ്", "മെഡിക്കൽ രേഖകൾ", "അടിയന്തര സാഹചര്യം തെളിയിക്കുന്ന രേഖ", "സമ്മതപത്രം"],
    keywords: ["respite", "home", "caregiver", "residential", "family", "rehabilitation", "താമസം", "പരിചരണം", "പുനരധിവാസം"]
  }
};

export const uiStrings = {
  en: {
    brandTitle: "Kerala Social Justice",
    navSchemes: "Schemes",
    navCategories: "Categories",
    navWizard: "Find Scheme",
    navHelp: "Accessibility",
    langToggleLabel: "Switch to Malayalam",
    langButtonText: "മലയാളം",
    heroKicker: "Government of Kerala · Department of Social Justice",
    heroHeadline: "CARE. PROTECTION. EMPOWERMENT.",
    heroMalayalamTag: "പരിരക്ഷയും പുനരധിവാസവും",
    heroSubtitle:
      "Clear, accessible access to 11 state welfare schemes covering education, medical treatment, assistive equipment, and family rehabilitation.",
    heroCtaWizard: "I don't know my scheme. Help me find it",
    heroStatSchemes: "11 Active Schemes",
    heroStatPillars: "3 Support Pillars",
    heroStatBilingual: "English & മലയാളം",
    highContrastLabel: "High Contrast",
    highContrastOn: "High Contrast: On",
    highContrastOff: "High Contrast: Off",
    largeTextLabel: "Large Text",
    searchLabel: "Search welfare schemes",
    searchPlaceholder: "Search schemes in English or Malayalam (e.g., 'വിദ്യാഭ്യാസം', 'Wheelchair')",
    searchClear: "Clear search",
    searchSuggestionsLabel: "Popular searches:",
    searchCount: (n: number) => `${n} ${n === 1 ? "scheme" : "schemes"} found`,
    noResultsTitle: "No matching schemes found",
    noResultsBody: "Try searching with another keyword like 'Education', 'Wheelchair', 'Insurance', or use the Find My Scheme wizard below.",
    resetFilters: "Show all schemes",
    categoriesHeading: "Welfare Pillars",
    categoriesSubheading: "Select a department category to explore eligible support programs.",
    schemesCountLabel: (n: number) => `${n} ${n === 1 ? "Scheme" : "Schemes"}`,
    exploreCategory: "Explore schemes",
    wizardKicker: "Guided Discovery",
    wizardTitle: "Find My Scheme",
    wizardSubtitle: "Answer three simple questions to view welfare schemes tailored to your situation.",
    wizardStepOf: (step: number, total: number) => `Step ${step} of ${total}`,
    wizardBack: "Back",
    wizardReset: "Start Over",
    wizardResultsTitle: (n: number) => `Recommended Schemes (${n})`,
    wizardResultsEmpty: "No exact match for that combination. Showing general support options or reset to try another selection.",
    wizardStep1Q: "1. Who are you?",
    wizardStep2Q: "2. What support do you need?",
    wizardStep3Q: "3. What is your annual family income?",
    catalogKicker: "Complete Directory",
    catalogTitle: "All Welfare Schemes",
    catalogAllTab: "All Schemes",
    benefitHeading: "Financial & In-Kind Benefits",
    eligibilityHeading: "Eligibility Criteria",
    documentsHeading: "Required Documents",
    applyNow: "Apply Now",
    viewDetails: "Checklist & Apply",
    mobileScrollHint: "Swipe horizontally to browse schemes",
    bottomNavHome: "Home",
    bottomNavSearch: "Search",
    bottomNavWizard: "Wizard",
    bottomNavContrast: "Contrast",
    modalClose: "Close details",
    modalReadiness: (checked: number, total: number) => `${checked} of ${total} documents ready`,
    modalChecklistHint: "Check off the documents you already have before submitting:",
    modalWhereToApply: "How to Submit Application",
    modalApplyInstructions:
      "Applications are processed through the Kerala SUNEETHI Online Portal, your nearest Akshaya Kendra, or the District Social Justice Office.",
    modalSubmitDraft: "Generate Application Checklist",
    modalSubmittedTitle: "Application Checklist Ready",
    modalSubmittedDesc:
      "Keep your verified documents ready and visit suneethi.sjd.kerala.gov.in or your nearest Akshaya Kendra with this checklist.",
    footerHelpline: "24x7 Disability & Welfare Helpline: 1800-425-1915",
    footerDept: "Directorate of Social Justice, Vikas Bhavan, Thiruvananthapuram, Kerala",
    footerNote: "Designed for WCAG AA/AAA legibility, screen readers (JAWS/NVDA), and mobile thumb navigation."
  },
  ml: {
    brandTitle: "കേരള സാമൂഹികനീതി",
    navSchemes: "പദ്ധതികൾ",
    navCategories: "വിഭാഗങ്ങൾ",
    navWizard: "പദ്ധതി കണ്ടെത്താം",
    navHelp: "സൗകര്യങ്ങൾ",
    langToggleLabel: "Switch to English",
    langButtonText: "English",
    heroKicker: "കേരള സർക്കാർ · സാമൂഹികനീതി വകുപ്പ്",
    heroHeadline: "പരിരക്ഷയും പുനരധിവാസവും",
    heroMalayalamTag: "CARE. PROTECTION. EMPOWERMENT.",
    heroSubtitle:
      "വിദ്യാഭ്യാസം, ചികിത്സ, സഹായ ഉപകരണങ്ങൾ, കുടുംബ പുനരധിവാസം എന്നിവയ്ക്കായുള്ള 11 സർക്കാർ ക്ഷേമ പദ്ധതികളുടെ ലളിതമായ വിവരശേഖരം.",
    heroCtaWizard: "എനിക്ക് അനുയോജ്യമായ പദ്ധതി കണ്ടെത്താൻ സഹായിക്കൂ",
    heroStatSchemes: "11 സജീവ പദ്ധതികൾ",
    heroStatPillars: "3 പ്രധാന വിഭാഗങ്ങൾ",
    heroStatBilingual: "മലയാളം & English",
    highContrastLabel: "ഉയർന്ന കോൺട്രാസ്റ്റ്",
    highContrastOn: "ഉയർന്ന കോൺട്രാസ്റ്റ്: ഓൺ",
    highContrastOff: "ഉയർന്ന കോൺട്രാസ്റ്റ്: ഓഫ്",
    largeTextLabel: "വലിയ അക്ഷരങ്ങൾ",
    searchLabel: "ക്ഷേമ പദ്ധതികൾ തിരയുക",
    searchPlaceholder: "ഇംഗ്ലീഷിലോ മലയാളത്തിലോ തിരയുക (ഉദാ: 'വിദ്യാഭ്യാസം', 'Wheelchair')",
    searchClear: "തിരയൽ മായ്ക്കുക",
    searchSuggestionsLabel: "പ്രധാന തിരയലുകൾ:",
    searchCount: (n: number) => `${n} പദ്ധതികൾ ലഭ്യമാണ്`,
    noResultsTitle: "അനുയോജ്യമായ പദ്ധതികൾ കണ്ടെത്തിയില്ല",
    noResultsBody: "'വിദ്യാഭ്യാസം', 'വീൽചെയർ', 'ഇൻഷുറൻസ്' എന്നിവ തിരയുക അല്ലെങ്കിൽ താഴെയുള്ള വഴികാട്ടി ഉപയോഗിക്കുക.",
    resetFilters: "എല്ലാ പദ്ധതികളും കാണുക",
    categoriesHeading: "പ്രധാന ക്ഷേമ വിഭാഗങ്ങൾ",
    categoriesSubheading: "സഹായ പദ്ധതികൾ കാണാൻ ഒരു വിഭാഗം തിരഞ്ഞെടുക്കുക.",
    schemesCountLabel: (n: number) => `${n} പദ്ധതികൾ`,
    exploreCategory: "പദ്ധതികൾ കാണുക",
    wizardKicker: "ലളിതമായ വഴികാട്ടി",
    wizardTitle: "എന്റെ പദ്ധതി കണ്ടെത്താം",
    wizardSubtitle: "നിങ്ങൾക്ക് അനുയോജ്യമായ സർക്കാർ പദ്ധതികൾ കണ്ടെത്താൻ മൂന്ന് ലളിതമായ ചോദ്യങ്ങൾക്ക് ഉത്തരം നൽകുക.",
    wizardStepOf: (step: number, total: number) => `ഘട്ടം ${step} / ${total}`,
    wizardBack: "തിരികെ",
    wizardReset: "വീണ്ടും തുടങ്ങുക",
    wizardResultsTitle: (n: number) => `നിങ്ങൾക്ക് അനുയോജ്യമായ പദ്ധതികൾ (${n})`,
    wizardResultsEmpty: "കൃത്യമായ പൊരുത്തം ലഭിച്ചില്ല. മറ്റൊരു വിഭാഗം തിരഞ്ഞെടുത്തു നോക്കുക.",
    wizardStep1Q: "1. നിങ്ങൾ ആരാണ്?",
    wizardStep2Q: "2. എന്ത് സഹായമാണ് ആവശ്യം?",
    wizardStep3Q: "3. കുടുംബത്തിന്റെ വാർഷിക വരുമാനം എത്രയാണ്?",
    catalogKicker: "സമ്പൂർണ്ണ പട്ടിക",
    catalogTitle: "എല്ലാ ക്ഷേമ പദ്ധതികളും",
    catalogAllTab: "എല്ലാ പദ്ധതികളും",
    benefitHeading: "ലഭിക്കുന്ന ആനുകൂല്യങ്ങൾ",
    eligibilityHeading: "യോഗ്യതാ മാനദണ്ഡങ്ങൾ",
    documentsHeading: "ആവശ്യമായ രേഖകൾ",
    applyNow: "അപേക്ഷിക്കുക",
    viewDetails: "രേഖകളും അപേക്ഷയും",
    mobileScrollHint: "കൂടുതൽ പദ്ധതികൾ കാണാൻ വശങ്ങളിലേക്ക് നീക്കുക",
    bottomNavHome: "ഹോം",
    bottomNavSearch: "തിരയുക",
    bottomNavWizard: "വഴികാട്ടി",
    bottomNavContrast: "കോൺട്രാസ്റ്റ്",
    modalClose: "അടയ്ക്കുക",
    modalReadiness: (checked: number, total: number) => `${total}-ൽ ${checked} രേഖകൾ തയ്യാറാണ്`,
    modalChecklistHint: "അപേക്ഷിക്കുന്നതിന് മുൻപ് കൈവശമുള്ള രേഖകൾ അടയാളപ്പെടുത്തുക:",
    modalWhereToApply: "അപേക്ഷ സമർപ്പിക്കേണ്ട വിധം",
    modalApplyInstructions:
      "കേരള സാമൂഹികനീതി വകുപ്പിന്റെ SUNEETHI ഓൺലൈൻ പോർട്ടൽ വഴിയോ, അടുത്തുള്ള അക്ഷയ കേന്ദ്രം വഴിയോ, ജില്ലാ സാമൂഹികനീതി ഓഫീസ് വഴിയോ അപേക്ഷിക്കാം.",
    modalSubmitDraft: "അപേക്ഷാ ചെക്ക്‌ലിസ്റ്റ് തയ്യാറാക്കുക",
    modalSubmittedTitle: "അപേക്ഷാ ചെക്ക്‌ലിസ്റ്റ് തയ്യാറാണ്",
    modalSubmittedDesc:
      "ശരിയാക്കിയ രേഖകളുമായി suneethi.sjd.kerala.gov.in സന്ദർശിക്കുകയോ അടുത്തുള്ള അക്ഷയ കേന്ദ്രത്തെ സമീപിക്കുകയോ ചെയ്യുക.",
    footerHelpline: "24x7 ഭിന്നശേഷി സഹായ ഹെൽപ്പ്‌ലൈൻ: 1800-425-1915",
    footerDept: "സാമൂഹികനീതി ഡയറക്ടറേറ്റ്, വികാസ് ഭവൻ, തിരുവനന്തപുരം, കേരളം",
    footerNote: "സ്ക്രീൻ റീഡറുകൾക്കും (JAWS/NVDA) മൊബൈൽ ഉപയോഗത്തിനും അനുയോജ്യമായി രൂപകൽപ്പന ചെയ്തത്."
  }
} as const;
