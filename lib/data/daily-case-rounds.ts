export interface DailyCaseRound {
  id: string
  specialty: string
  title: string
  patient: string
  vitals: string
  vignette: string
  clue: string
  diagnosisOptions: string[]
  correctDiagnosisIndex: number
  managementQuestion: string
  managementOptions: string[]
  correctManagementIndex: number
  explanation: string
  edlizLinkLabel: string
}

export const DAILY_CASE_ROUNDS: DailyCaseRound[] = [
  {
    id: "round-malaria-severe",
    specialty: "Infectious Disease",
    title: "Fever and Altered Sensorium After Rural Travel",
    patient: "28-year-old male",
    vitals: "BP 94/60 mmHg, HR 118 bpm, Temp 39.2 C, RR 24/min, SpO2 97%",
    vignette:
      "Presents to a district hospital with 3 days of high-grade fever, rigors, and progressive confusion over the past 6 hours. Returned 5 days ago from Zambezi Valley. Blood glucose is 2.6 mmol/L.",
    clue:
      "Rapid diagnostic test is strongly positive for P. falciparum, haemoglobin is 7.2 g/dL, and there is scleral icterus.",
    diagnosisOptions: [
      "Severe Plasmodium falciparum malaria",
      "Typhoid encephalopathy",
      "Acute viral hepatitis",
      "Community-acquired meningitis",
    ],
    correctDiagnosisIndex: 0,
    managementQuestion:
      "Per Zimbabwe EDLIZ 8th Edition, what is the immediate first-line antimicrobial treatment?",
    managementOptions: [
      "IV Artesunate 2.4 mg/kg at 0h, 12h, and 24h plus IV dextrose",
      "Oral Artemether + Lumefantrine 4 tablets immediately",
      "Oral Quinine sulphate 600 mg every 8 hours",
      "IM Ceftriaxone 2 g once daily alone",
    ],
    correctManagementIndex: 0,
    explanation:
      "Hypoglycaemia, altered consciousness, and anaemia with P. falciparum positivity define severe malaria. EDLIZ recommends immediate parenteral artesunate (2.4 mg/kg IV/IM at 0h, 12h, 24h) and correction of hypoglycaemia, stepping down to a full 3-day oral ACT once able to swallow.",
    edlizLinkLabel: "Review Artesunate in Medliz",
  },
  {
    id: "round-eclampsia-preeclampsia",
    specialty: "Obstetrics",
    title: "Headache and Visual Blurring at 34 Weeks Gestation",
    patient: "23-year-old primigravida at 34 weeks",
    vitals: "BP 172/114 mmHg, HR 96 bpm, Temp 36.8 C, RR 18/min, SpO2 99%",
    vignette:
      "Presents with severe frontal headache, epigastric pain, and flashing lights for 4 hours. Urine dipstick shows 3+ proteinuria. Deep tendon reflexes are brisk with 3 beats of clonus.",
    clue:
      "Serum ALT is elevated at 140 U/L and platelets are 88 x 10^9/L.",
    diagnosisOptions: [
      "Pre-eclampsia with severe features",
      "Chronic essential hypertension",
      "Acute fatty liver of pregnancy",
      "Gestational thrombocytopenia",
    ],
    correctDiagnosisIndex: 0,
    managementQuestion:
      "Which agent is first-line in EDLIZ to prevent eclamptic seizures in this patient?",
    managementOptions: [
      "Magnesium sulphate (4 g IV loading + 10 g IM Pritchard regimen)",
      "Diazepam 10 mg IV bolus followed by infusion",
      "Phenytoin 15 mg/kg IV loading",
      "Oral nifedipine alone without anticonvulsant",
    ],
    correctManagementIndex: 0,
    explanation:
      "Severe hypertension with proteinuria, neurological symptoms, and epigastric pain indicates pre-eclampsia with severe features. EDLIZ mandates magnesium sulphate (Pritchard regimen) for seizure prophylaxis alongside cautious blood pressure lowering.",
    edlizLinkLabel: "Review Magnesium Sulphate in Medliz",
  },
  {
    id: "round-paed-pneumonia",
    specialty: "Paediatrics",
    title: "Fast Breathing and Cough in an Infant",
    patient: "14-month-old child (10 kg)",
    vitals: "HR 136 bpm, Temp 38.4 C, RR 52/min, SpO2 96% on room air",
    vignette:
      "Brought to a primary health care clinic with 2 days of cough and fever. The child is alert, breastfeeding well, and has no lower chest wall indrawing, stridor, or general danger signs.",
    clue:
      "Respiratory rate is 52 breaths/min (above the >= 40/min threshold for 12-59 months), with clear air entry bilaterally.",
    diagnosisOptions: [
      "Non-severe pneumonia (IMCI classification)",
      "Severe pneumonia requiring urgent referral",
      "Acute epiglottitis",
      "Congestive heart failure",
    ],
    correctDiagnosisIndex: 0,
    managementQuestion:
      "What is the EDLIZ / IMCI first-line antibiotic and schedule for this 10 kg child?",
    managementOptions: [
      "Oral Amoxicillin 40 mg/kg twice daily for 5 days",
      "Oral Ciprofloxacin 15 mg/kg twice daily for 7 days",
      "Oral Azithromycin single dose only",
      "IV Gentamicin and Benzylpenicillin for 10 days",
    ],
    correctManagementIndex: 0,
    explanation:
      "Fast breathing without chest indrawing or danger signs classifies as non-severe pneumonia under IMCI and EDLIZ. First-line treatment is high-dose oral amoxicillin (40 mg/kg every 12 hours for 5 days) with 48-hour follow-up.",
    edlizLinkLabel: "Review Amoxicillin in Medliz",
  },
  {
    id: "round-tb-hiv-interaction",
    specialty: "Internal Medicine",
    title: "Newly Diagnosed Pulmonary TB on First-Line ART",
    patient: "36-year-old female",
    vitals: "BP 112/72 mmHg, HR 92 bpm, Temp 37.9 C, RR 20/min, Weight 52 kg",
    vignette:
      "Currently taking TLD (Tenofovir 300 mg / Lamivudine 300 mg / Dolutegravir 50 mg) once daily with suppressed viral load. Today sputum GeneXpert confirms rifampicin-sensitive Mycobacterium tuberculosis.",
    clue:
      "She is starting the 2-month intensive phase with RHZE (Rifampicin, Isoniazid, Pyrazinamide, Ethambutol).",
    diagnosisOptions: [
      "Rifampicin-induced CYP/UGT1A1 induction lowering dolutegravir",
      "Tenofovir-induced acute lactic acidosis",
      "Ethambutol-mediated ART malabsorption",
      "Isoniazid-induced viral rebound",
    ],
    correctDiagnosisIndex: 0,
    managementQuestion:
      "How must her ART dosing be adjusted when co-administered with rifampicin-containing RHZE?",
    managementOptions: [
      "Continue TLD once daily and add Dolutegravir 50 mg 12 hours later",
      "Stop TLD until the 2-month intensive phase finishes",
      "Halve the RHZE tablet count to avoid interaction",
      "Switch immediately to monotherapy with Lamivudine",
    ],
    correctManagementIndex: 0,
    explanation:
      "Rifampicin induces UGT1A1 and CYP3A4, significantly reducing dolutegravir trough concentrations. EDLIZ and national HIV/TB guidelines recommend adding an extra 50 mg dolutegravir tablet 12 hours after the daily TLD dose throughout rifampicin therapy.",
    edlizLinkLabel: "Review TLD and RHZE in Medliz",
  },
  {
    id: "round-htn-pregnancy",
    specialty: "Cardiovascular",
    title: "Hypertension Management and Teratogenicity Check",
    patient: "31-year-old female",
    vitals: "BP 154/96 mmHg, HR 78 bpm, Temp 36.6 C, BMI 26 kg/m2",
    vignette:
      "Diagnosed with essential hypertension 6 months ago and controlled on Enalapril 10 mg once daily. Attends clinic today after a positive home urine pregnancy test at 7 weeks gestation.",
    clue:
      "No proteinuria on dipstick, no headache, and no visual symptoms.",
    diagnosisOptions: [
      "ACE inhibitor exposure in early pregnancy requiring immediate switch",
      "Eclampsia requiring emergency caesarean section",
      "White-coat hypertension requiring no follow-up",
      "Renal artery stenosis crisis",
    ],
    correctDiagnosisIndex: 0,
    managementQuestion:
      "What is the immediate medication action per EDLIZ guidelines?",
    managementOptions: [
      "Stop Enalapril immediately and switch to a pregnancy-safe agent such as Methyldopa or Nifedipine",
      "Double Enalapril to 20 mg daily for tighter control",
      "Add Hydrochlorothiazide 25 mg while keeping Enalapril",
      "Continue Enalapril until the third trimester",
    ],
    correctManagementIndex: 0,
    explanation:
      "ACE inhibitors such as enalapril are contraindicated throughout pregnancy due to fetal renal dysplasia, oligohydramnios, and teratogenicity. Stop immediately and transition to methyldopa or modified-release nifedipine.",
    edlizLinkLabel: "Review Enalapril in Medliz",
  },
]
