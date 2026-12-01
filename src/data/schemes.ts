export interface Category {
  id: "education" | "treatment" | "family";
  nameEn: string;
  nameMl: string;
  icon: "GraduationCap" | "Stethoscope" | "Heart";
}

export interface SchemeBenefit {
  level: string;
  amount: string;
}

export interface Scheme {
  id: string;
  category: "education" | "treatment" | "family";
  nameEn: string;
  nameMl: string;
  purpose: string;
  eligibility: string[];
  benefits: SchemeBenefit[];
  documents: string[];
}

export const categories: Category[] = [
  { id: "education", nameEn: "Education & Welfare", nameMl: "വിദ്യാഭ്യാസവും ക്ഷേമവും", icon: "GraduationCap" },
  { id: "treatment", nameEn: "Treatment & Devices", nameMl: "ചികിത്സയും സഹായ ഉപകരണങ്ങളും", icon: "Stethoscope" },
  { id: "family", nameEn: "Family & Rehabilitation", nameMl: "കുടുംബസഹായവും പുനരധിവാസവും", icon: "Heart" }
];

export const schemes: Scheme[] = [
  // CATEGORY 1: EDUCATION
  {
    id: "vidyajyothi",
    category: "education",
    nameEn: "Vidyajyothi",
    nameMl: "വിദ്യാജ്യോതി",
    purpose: "Financial assistance for study materials and uniforms for students with disabilities.",
    eligibility: [
      "Minimum 40% disability",
      "BPL category preferred",
      "Studying in School, HSE, or Higher Education"
    ],
    benefits: [
      { level: "Classes 9, 10", amount: "₹1,000 + ₹1,500 (Uniform)" },
      { level: "Plus One/Two, ITI, Polytechnic", amount: "₹2,000 + ₹1,500 (Uniform)" },
      { level: "Degree/Diploma/PG", amount: "₹3,000" }
    ],
    documents: ["Disability Certificate", "Institution Head Certification", "Student ID", "Bank Details"]
  },
  {
    id: "vidyakiranam",
    category: "education",
    nameEn: "Vidyakiranam",
    nameMl: "വിദ്യാകിരണം",
    purpose: "Financial assistance for children of parents with disabilities.",
    eligibility: [
      "At least one parent with minimum 40% disability",
      "BPL Family",
      "Studying in recognized institution"
    ],
    benefits: [
      { level: "Classes 1-5", amount: "₹300/month" },
      { level: "Classes 6-10", amount: "₹500/month" },
      { level: "Plus One/Two, ITI", amount: "₹750/month" },
      { level: "Degree/PG/Polytechnic", amount: "₹1,000/month" }
    ],
    documents: ["Parent's Disability Certificate", "BPL Proof", "Study Certificate", "Bank Details", "ID Proof"]
  },
  {
    id: "higher-edu-scholarship",
    category: "education",
    nameEn: "Higher Education Scholarship",
    nameMl: "ഉന്നത വിദ്യാഭ്യാസ സ്കോളർഷിപ്പ്",
    purpose: "Assistance for distance education, open university, or private registration.",
    eligibility: ["Annual family income ≤ ₹1,00,000", "Pursuing higher education via distance/open mode"],
    benefits: [{ level: "Reimbursement", amount: "Max ₹10,000" }],
    documents: ["Disability Certificate", "Income Certificate", "University Registration", "Fee Receipts"]
  },
  {
    id: "equiv-exam",
    category: "education",
    nameEn: "Equivalent Exam Assistance",
    nameMl: "തത്തുല്യ പരീക്ഷാ സഹായം",
    purpose: "Financial support for students with disabilities preparing for equivalent exams.",
    eligibility: ["Registered candidates for 10th/Plus One/Plus Two equivalent exams"],
    benefits: [{ level: "One-time", amount: "TBD (Official Order)" }],
    documents: ["Disability Certificate", "Exam Registration", "Institution Certificate"]
  },
  {
    id: "vijayamritham",
    category: "education",
    nameEn: "Vijayamritham",
    nameMl: "വിജയാമൃതം",
    purpose: "Encourage and honor students with disabilities achieving academic excellence.",
    eligibility: ["Minimum 40% disability", "Passed in first attempt", "Kerala recognized institution"],
    benefits: [{ level: "Award", amount: "TBD (Official Order)" }],
    documents: ["Mark List", "Qualification Certificate", "Disability Certificate", "Aadhaar"]
  },

  // CATEGORY 2: TREATMENT & DEVICES
  {
    id: "niramaya",
    category: "treatment",
    nameEn: "Niramaya Health Insurance",
    nameMl: "നിരാമയ ആരോഗ്യ ഇൻഷുറൻസ്",
    purpose: "Health insurance coverage for specified disability categories under National Trust Act.",
    eligibility: ["Autism", "Cerebral Palsy", "Intellectual Disability", "Multiple Disability"],
    benefits: [{ level: "Annual Coverage", amount: "Up to ₹1,00,000" }],
    documents: ["Disability Documents", "ID Proof", "Registration Documents"]
  },
  {
    id: "assistive-devices",
    category: "treatment",
    nameEn: "Assistive Device Distribution",
    nameMl: "സഹായ ഉപകരണ വിതരണം",
    purpose: "Provide assistive devices to improve mobility and independent living.",
    eligibility: ["Min 40% disability", "Annual family income ≤ ₹1,00,000", "Medical Board certification required"],
    benefits: [{ level: "In-Kind", amount: "Wheelchair, Hearing Aid, Artificial Limbs, Walker, Crutches, Vision Aids" }],
    documents: ["Disability Certificate", "Income Certificate", "Medical Board Recommendation"]
  },
  {
    id: "relief-fund",
    category: "treatment",
    nameEn: "Disability Relief Fund",
    nameMl: "ദുരിതാശ്വാസ നിധി",
    purpose: "Financial relief for medical treatment and emergencies.",
    eligibility: ["Must meet published income criteria (Rural/Urban)"],
    benefits: [{ level: "One-time", amount: "Based on emergency" }],
    documents: ["Disability Certificate", "Income Certificate", "Treatment Certificate", "Ration Card"]
  },
  {
    id: "visual-advocate",
    category: "treatment",
    nameEn: "Visual Advocate Assistance",
    nameMl: "കാഴ്ചപരിമിതി അഭിഭാഷക സഹായം",
    purpose: "Provide reader assistance to visually impaired advocates.",
    eligibility: ["Practicing advocate in Kerala", "Annual family income ≤ ₹1,00,000", "Reader must have SSLC"],
    benefits: [{ level: "Monthly", amount: "TBD (Official Order)" }],
    documents: ["Ophthalmologist Certificate", "Income Certificate", "Advocate Qualification", "Court Certificate"]
  },

  // CATEGORY 3: FAMILY & REHABILITATION
  {
    id: "matru-jyothi",
    category: "family",
    nameEn: "Matru Jyothi",
    nameMl: "മാതൃജ്യോതി",
    purpose: "Financial assistance for mothers with disabilities during post-natal period.",
    eligibility: ["Mother with disability", "Annual family income ≤ ₹1,00,000", "Applies until child is 2 years old"],
    benefits: [{ level: "One-time", amount: "₹2,000" }],
    documents: ["Mother's Disability Certificate", "Income Certificate", "Child's Birth Certificate", "Bank Details"]
  },
  {
    id: "anpu-veedu",
    category: "family",
    nameEn: "Anpu Veedu (Respite Home)",
    nameMl: "അൻപ് വീട്",
    purpose: "Temporary residential care for persons with severe disabilities when caregivers are unavailable.",
    eligibility: ["Severe intellectual disabilities, ASD, Cerebral Palsy, Multiple Disabilities", "Caregiver emergency (hospital, travel, etc.)"],
    benefits: [{ level: "Residential Care", amount: "Temporary stay at empanelled institutions" }],
    documents: ["Disability Certificate", "Medical Records", "Caregiver Emergency Proof", "Consent Forms"]
  }
];
