export interface DailyCaseRound {
  id: string
  caseNumber: number
  specialty: string
  difficulty: "foundation" | "moderate" | "challenging"
  diagnosis: string
  aliases: string[]
  clues: [string, string, string, string, string, string]
  edlizManagement: string
  edlizLinkLabel: string
}

export interface ConnectionsGroup {
  category: string
  items: [string, string, string, string]
  level: 1 | 2 | 3 | 4
}

export interface ClinicalConnectionsPuzzle {
  id: string
  puzzleNumber: number
  title: string
  groups: [ConnectionsGroup, ConnectionsGroup, ConnectionsGroup, ConnectionsGroup]
}

export const DIAGNOSIS_DICTIONARY: string[] = [
  "Acute appendicitis",
  "Acute asthma exacerbation",
  "Acute cholecystitis",
  "Acute heart failure",
  "Acute kidney injury",
  "Acute lymphoblastic leukaemia",
  "Acute myeloid leukaemia",
  "Acute pancreatitis",
  "Acute pericarditis",
  "Acute pyelonephritis",
  "Addisonian crisis",
  "Amoebic liver abscess",
  "Anaphylaxis",
  "Aortic dissection",
  "Aplastic anaemia",
  "Bacterial meningitis",
  "Bell palsy",
  "Bipolar disorder",
  "Bronchiolitis",
  "Cardiac tamponade",
  "Cerebral malaria",
  "Chronic myeloid leukaemia",
  "Community-acquired pneumonia",
  "Congestive cardiac failure",
  "Crohn disease",
  "Cryptococcal meningitis",
  "Deep vein thrombosis",
  "Dengue fever",
  "Diabetic ketoacidosis",
  "Eclampsia",
  "Ectopic pregnancy",
  "Endocarditis",
  "Epiglottitis",
  "Febrile neutropenia",
  "Gastro-oesophageal reflux disease",
  "Gestational diabetes",
  "Gout",
  "Graves disease",
  "Guillain-Barre syndrome",
  "Haemolytic uraemic syndrome",
  "Hepatic encephalopathy",
  "Hepatitis A",
  "Hodgkin lymphoma",
  "Hyperosmolar hyperglycaemic state",
  "Hypertensive emergency",
  "Hypoglycaemia",
  "Immune thrombocytopenia",
  "Infective endocarditis",
  "Iron deficiency anaemia",
  "Ischaemic stroke",
  "Kawasaki disease",
  "Kwashiorkor",
  "Malignant hyperthermia",
  "Meningococcal septicaemia",
  "Myasthenia gravis",
  "Myocardial infarction",
  "Nephrotic syndrome",
  "Oesophageal varices",
  "Osteomyelitis",
  "Pelvic inflammatory disease",
  "Peptic ulcer disease",
  "Placenta praevia",
  "Placental abruption",
  "Pneumocystis pneumonia",
  "Pneumothorax",
  "Postpartum haemorrhage",
  "Pre-eclampsia with severe features",
  "Pulmonary embolism",
  "Pulmonary tuberculosis",
  "Rheumatic fever",
  "Rheumatoid arthritis",
  "Schistosomiasis",
  "Sepsis",
  "Severe Plasmodium falciparum malaria",
  "Sickle cell vaso-occlusive crisis",
  "Status epilepticus",
  "Subarachnoid haemorrhage",
  "Systemic lupus erythematosus",
  "Tension pneumothorax",
  "Tetanus",
  "Thrombotic thrombocytopenic purpura",
  "Thyroid storm",
  "Toxic megacolon",
  "Typhoid fever",
  "Ulcerative colitis",
  "Urolithiasis",
  "Viral hepatitis",
]

export const DAILY_CASE_ROUNDS: DailyCaseRound[] = [
  {
    id: "round-169-aml",
    caseNumber: 169,
    specialty: "haematology",
    difficulty: "moderate",
    diagnosis: "Acute myeloid leukaemia",
    aliases: ["aml", "acute myeloid leukemia", "acute myelogenous leukaemia"],
    clues: [
      "A 28-year-old woman presents to her clinic with progressive fatigue, exertional breathlessness, and spontaneous bruising over the past three weeks.",
      "She also reports bleeding gums when brushing her teeth and two episodes of epistaxis. She has no significant past medical history and takes no regular medications.",
      "On examination she is pale with scattered petechiae over both shins, gingival hypertrophy, and mild sternal tenderness. Temp 37.8 C, HR 104 bpm, BP 114/72 mmHg.",
      "FBC shows Hb 7.4 g/dL, platelets 22 x 10^9/L, and WCC 48 x 10^9/L with circulating blasts.",
      "Peripheral blood smear demonstrates numerous myeloblasts containing cytoplasmic Auer rods.",
      "Bone marrow biopsy confirms >= 20% myeloblasts positive for myeloperoxidase (MPO) on flow cytometry.",
    ],
    edlizManagement:
      "Stabilise cytopenias (crossmatched platelets/packed red cells as indicated), treat suspected neutropenic sepsis empirically with broad-spectrum IV antibiotics, avoid IM injections, and refer urgently to a central hospital haematology/oncology unit.",
    edlizLinkLabel: "Review Ceftriaxone in Medliz",
  },
  {
    id: "round-170-severe-malaria",
    caseNumber: 170,
    specialty: "infectious disease",
    difficulty: "moderate",
    diagnosis: "Severe Plasmodium falciparum malaria",
    aliases: ["severe malaria", "cerebral malaria", "falciparum malaria"],
    clues: [
      "A 28-year-old man is brought to a district hospital with 3 days of high-grade fever, rigors, and worsening confusion over the last 6 hours.",
      "He returned 5 days ago from working near the Zambezi Valley and did not take chemoprophylaxis.",
      "Observations: Temp 39.2 C, HR 118 bpm, BP 94/60 mmHg, RR 24/min, SpO2 97%. GCS is 12/15 with scleral icterus.",
      "Point-of-care capillary blood glucose is 2.5 mmol/L and haemoglobin is 7.2 g/dL.",
      "Malaria rapid diagnostic test (RDT) is strongly positive for P. falciparum.",
      "Thick and thin blood films confirm heavy P. falciparum parasitaemia with ring trophozoites and schizonts.",
    ],
    edlizManagement:
      "Zimbabwe EDLIZ 8th Edition mandates immediate IV Artesunate 2.4 mg/kg at 0h, 12h, and 24h (3.0 mg/kg if < 20 kg) plus IV 10% dextrose for hypoglycaemia, followed by a full 3-day oral Artemether + Lumefantrine course once able to swallow.",
    edlizLinkLabel: "Review Artesunate in Medliz",
  },
  {
    id: "round-171-preeclampsia",
    caseNumber: 171,
    specialty: "obstetrics",
    difficulty: "moderate",
    diagnosis: "Pre-eclampsia with severe features",
    aliases: ["severe pre-eclampsia", "preeclampsia", "pre-eclampsia"],
    clues: [
      "A 23-year-old primigravida at 34 weeks gestation presents with a severe frontal headache and flashing lights for 4 hours.",
      "She also notes new right upper quadrant and epigastric pain since last night, plus sudden facial and ankle swelling.",
      "BP is 172/114 mmHg on two readings 15 minutes apart, HR 96 bpm, Temp 36.8 C, with brisk patellar reflexes and 3 beats of clonus.",
      "Urine dipstick shows 3+ proteinuria.",
      "Bloods show platelets 88 x 10^9/L and serum ALT 142 U/L.",
      "Fetal CTG is reactive; diagnosis fits hypertensive disorder of pregnancy with end-organ involvement before seizure onset.",
    ],
    edlizManagement:
      "Per Zimbabwe EDLIZ, administer Magnesium Sulphate (Pritchard regimen: 4 g IV loading + 10 g IM) to prevent eclamptic seizures, lower severe BP cautiously, monitor reflexes/respirations/urine output, and plan urgent delivery.",
    edlizLinkLabel: "Review Magnesium Sulphate in Medliz",
  },
  {
    id: "round-172-dka",
    caseNumber: 172,
    specialty: "endocrinology",
    difficulty: "foundation",
    diagnosis: "Diabetic ketoacidosis",
    aliases: ["dka", "ketoacidosis"],
    clues: [
      "A 19-year-old student presents with 24 hours of abdominal pain, persistent vomiting, and marked drowsiness.",
      "His family reports increased thirst and polyuria over the past 2 weeks alongside unintentional weight loss.",
      "He is dehydrated with dry mucous membranes, HR 122 bpm, BP 98/64 mmHg, RR 28/min with deep sighing Kussmaul breathing, and a sweet fruity odour on his breath.",
      "Capillary blood glucose reads 26.4 mmol/L.",
      "Urine dipstick shows 4+ glucose and 3+ ketones.",
      "Venous blood gas confirms pH 7.14, HCO3- 9 mmol/L, and raised anion gap.",
    ],
    edlizManagement:
      "Resuscitate with isotonic 0.9% NaCl IV fluids first, start fixed-rate IV soluble insulin infusion once potassium is checked (>= 3.3 mmol/L), replace potassium proactively, and search for precipitating infection.",
    edlizLinkLabel: "Review EDLIZ Protocols in Medliz",
  },
  {
    id: "round-173-tb-meningitis",
    caseNumber: 173,
    specialty: "infectious disease",
    difficulty: "challenging",
    diagnosis: "Bacterial meningitis",
    aliases: ["meningococcal meningitis", "acute bacterial meningitis", "meningitis"],
    clues: [
      "A 20-year-old university student presents with 12 hours of severe headache, neck pain, and photophobia.",
      "His roommate noticed he became drowsy and confused this morning after complaining of fever overnight.",
      "Temp 39.4 C, HR 116 bpm, BP 96/62 mmHg. Neck stiffness, Kernig sign, and Brudzinski sign are positive.",
      "Skin inspection reveals scattered non-blanching petechial spots on the trunk and lower limbs.",
      "Blood cultures are drawn immediately without delaying empiric antimicrobials.",
      "CSF analysis (once stabilised) shows turbid fluid, WCC 1,800/mm3 (92% neutrophils), protein 2.4 g/L, and glucose 1.1 mmol/L.",
    ],
    edlizManagement:
      "Administer IV Ceftriaxone 2 g immediately (do not delay for imaging/LP if unstable), give IV fluids for shock, and follow EDLIZ contact chemoprophylaxis and notification protocols.",
    edlizLinkLabel: "Review Ceftriaxone in Medliz",
  },
  {
    id: "round-174-pe",
    caseNumber: 174,
    specialty: "respiratory",
    difficulty: "moderate",
    diagnosis: "Pulmonary embolism",
    aliases: ["pe", "acute pulmonary embolism"],
    clues: [
      "A 46-year-old woman develops sudden-onset dyspnoea and sharp right-sided pleuritic chest pain.",
      "Ten days ago she underwent an emergency laparotomy and has remained mostly bedbound.",
      "Temp 37.3 C, HR 118 bpm, BP 108/70 mmHg, RR 26/min, SpO2 89% on room air. Chest auscultation is clear.",
      "Her left calf is 4 cm larger in circumference than her right calf and tender on palpation.",
      "ECG shows sinus tachycardia with an S1Q3T3 pattern; chest radiograph is essentially normal.",
      "CT pulmonary angiogram confirms a large filling defect in the right main pulmonary artery.",
    ],
    edlizManagement:
      "Provide supplemental oxygen, initiate therapeutic anticoagulation immediately (low-molecular-weight heparin or unfractionated heparin bridged to warfarin/DOAC), and assess haemodynamic stability for thrombolysis.",
    edlizLinkLabel: "Review Anticoagulation in Medliz",
  },
]

export const CLINICAL_CONNECTIONS_PUZZLES: ClinicalConnectionsPuzzle[] = [
  {
    id: "conn-edliz-1",
    puzzleNumber: 1,
    title: "Zimbabwe Clinical & EDLIZ Connections",
    groups: [
      {
        category: "EDLIZ First-Line TB Intensive Phase (RHZE)",
        items: ["Rifampicin", "Isoniazid", "Pyrazinamide", "Ethambutol"],
        level: 1,
      },
      {
        category: "First-Line Hypertension Classes in EDLIZ",
        items: ["Hydrochlorothiazide", "Amlodipine", "Enalapril", "Atenolol"],
        level: 2,
      },
      {
        category: "Severe Malaria Defining Features",
        items: ["Hypoglycaemia", "Convulsions", "Severe anaemia", "Acidosis"],
        level: 3,
      },
      {
        category: "Pritchard Magnesium Sulphate Monitoring Checks",
        items: ["Patellar reflex", "Respiratory rate", "Urine output", "Calcium gluconate"],
        level: 4,
      },
    ],
  },
  {
    id: "conn-clinical-2",
    puzzleNumber: 2,
    title: "Ward Round & OSCE Connections",
    groups: [
      {
        category: "WHO AWaRe Access Antibiotics",
        items: ["Amoxicillin", "Gentamicin", "Metronidazole", "Benzylpenicillin"],
        level: 1,
      },
      {
        category: "Beck Triad + Pulsus Paradoxus (Tamponade)",
        items: ["Hypotension", "Raised JVP", "Muffled heart sounds", "Pulsus paradoxus"],
        level: 2,
      },
      {
        category: "Causes of Postpartum Haemorrhage (4 Ts)",
        items: ["Tone (atony)", "Trauma", "Tissue (retained)", "Thrombin"],
        level: 3,
      },
      {
        category: "TLD Fixed-Dose ART Components + TB Booster",
        items: ["Tenofovir", "Lamivudine", "Dolutegravir", "Extra 50 mg DTG"],
        level: 4,
      },
    ],
  },
]
