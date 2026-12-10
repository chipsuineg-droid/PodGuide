// Clerking order used by the brainstorm tool.
// Follows the standard Zimbabwean ward clerking sequence:
// particulars, complaints, history, systems, background, examination,
// summary, differentials, investigations, management and follow up.

export const CLERKING_SECTION_KEYS = [
  "particulars",
  "presenting_complaint",
  "hpc",
  "systems_review",
  "past_history",
  "drugs_allergies",
  "obs_gynae",
  "paediatric",
  "family_history",
  "social_history",
  "general_exam",
  "vitals",
  "systemic_exam",
] as const

export type ClerkingSectionKey = (typeof CLERKING_SECTION_KEYS)[number]

export type ClerkingGroup = "History" | "Examination"

export interface ClerkingSectionMeta {
  key: ClerkingSectionKey
  title: string
  group: ClerkingGroup
  covers: string
}

export const CLERKING_SECTIONS: ClerkingSectionMeta[] = [
  {
    key: "particulars",
    title: "Particulars",
    group: "History",
    covers: "Age, sex, occupation, residence, marital status, religion, informant and reliability",
  },
  {
    key: "presenting_complaint",
    title: "Presenting complaints",
    group: "History",
    covers: "Each complaint in the patient's own words, with duration, in chronological order",
  },
  {
    key: "hpc",
    title: "History of presenting complaint",
    group: "History",
    covers: "Full characterisation of each complaint (SOCRATES for pain), associated symptoms, relevant negatives, treatment sought so far",
  },
  {
    key: "systems_review",
    title: "Review of systems",
    group: "History",
    covers: "General, cardiovascular, respiratory, gastrointestinal, genitourinary, nervous, musculoskeletal, skin and endocrine enquiry",
  },
  {
    key: "past_history",
    title: "Past medical and surgical history",
    group: "History",
    covers: "Chronic illness, HIV status and ART, TB, hypertension, diabetes, asthma, epilepsy, previous admissions, operations, transfusions",
  },
  {
    key: "drugs_allergies",
    title: "Drug history and allergies",
    group: "History",
    covers: "Current and recent medicines, adherence, traditional and herbal remedies, over the counter drugs, allergies and reactions",
  },
  {
    key: "obs_gynae",
    title: "Obstetric and gynaecological history",
    group: "History",
    covers: "LMP, gravidity and parity, menstrual pattern, contraception, cervical screening (females of reproductive age)",
  },
  {
    key: "paediatric",
    title: "Birth, immunisation, nutrition and development",
    group: "History",
    covers: "Antenatal and birth history, EPI immunisation status, feeding and growth, milestones (children)",
  },
  {
    key: "family_history",
    title: "Family history",
    group: "History",
    covers: "Similar illness, TB contacts, hereditary conditions, health of parents, siblings and children",
  },
  {
    key: "social_history",
    title: "Social history",
    group: "History",
    covers: "Smoking, alcohol, substance use, occupation and exposures, housing, water and sanitation, travel, sexual history, support",
  },
  {
    key: "general_exam",
    title: "General examination",
    group: "Examination",
    covers: "General appearance, pallor, jaundice, cyanosis, clubbing, oedema, lymphadenopathy, dehydration, wasting",
  },
  {
    key: "vitals",
    title: "Vital signs",
    group: "Examination",
    covers: "Temperature, pulse, blood pressure, respiratory rate, SpO2, glucose, weight and MUAC where relevant",
  },
  {
    key: "systemic_exam",
    title: "Systemic examination",
    group: "Examination",
    covers: "The system most related to the complaint first (inspection, palpation, percussion, auscultation), then the other systems",
  },
]

export const CLERKING_TITLE: Record<ClerkingSectionKey, string> = Object.fromEntries(
  CLERKING_SECTIONS.map((s) => [s.key, s.title])
) as Record<ClerkingSectionKey, string>
