export type EdlizCategory =
  | "Antimicrobials"
  | "Malaria, TB & HIV"
  | "Cardiovascular"
  | "Endocrine"
  | "Respiratory & Analgesics"
  | "Obstetrics & Paediatrics"

export interface EdlizMedicine {
  id: string
  name: string
  strengths: string
  category: EdlizCategory
  ven: "V" | "E" | "N"
  level: "C" | "B" | "A" | "S"
  aware?: "Access" | "Watch" | "Reserve"
  edlizSection: string
  indications: string[]
  adultDose: string
  paediatricDose: string
  cautions: string[]
  interactions: string[]
  monitoring: string
}

export const EDLIZ_CATEGORIES: EdlizCategory[] = [
  "Antimicrobials",
  "Malaria, TB & HIV",
  "Cardiovascular",
  "Endocrine",
  "Respiratory & Analgesics",
  "Obstetrics & Paediatrics",
]

export const EDLIZ_MEDICINES: EdlizMedicine[] = [
  {
    id: "artemether-lumefantrine",
    name: "Artemether + Lumefantrine",
    strengths: "20 mg / 120 mg dispersible or standard tablet",
    category: "Malaria, TB & HIV",
    ven: "V",
    level: "C",
    edlizSection: "Malaria (Uncomplicated P. falciparum)",
    indications: [
      "First-line treatment of uncomplicated Plasmodium falciparum malaria",
      "Step-down oral completion after parenteral artesunate in severe malaria",
    ],
    adultDose:
      "Weight >= 35 kg: 4 tablets at 0h, 8h, 24h, 36h, 48h, and 60h (6 doses over 3 days). Take with fatty food or milk.",
    paediatricDose:
      "5 to < 15 kg: 1 tablet per dose; 15 to < 25 kg: 2 tablets per dose; 25 to < 35 kg: 3 tablets per dose (6-dose schedule).",
    cautions: [
      "Avoid in first trimester of pregnancy unless no alternative is available",
      "Use with caution in severe hepatic or renal impairment and QT prolongation",
    ],
    interactions: [
      "Rifampicin and efavirenz reduce lumefantrine plasma exposure",
      "Avoid co-administration with other QT-prolonging drugs (halofantrine, quinine)",
    ],
    monitoring:
      "Confirm malaria with RDT or blood slide prior to dosing; check temperature and parasite clearance if fever persists beyond 48 hours.",
  },
  {
    id: "artesunate-parenteral",
    name: "Artesunate (IV / IM / Rectal)",
    strengths: "60 mg powder for injection; 100 mg rectal capsule",
    category: "Malaria, TB & HIV",
    ven: "V",
    level: "B",
    edlizSection: "Severe Malaria",
    indications: [
      "First-line treatment for severe Plasmodium falciparum malaria",
      "Pre-referral rectal artesunate in children under 6 years at primary clinics",
    ],
    adultDose:
      "2.4 mg/kg IV or IM at 0h, 12h, and 24h, then once daily until oral therapy is tolerated, followed by full 3-day ACT.",
    paediatricDose:
      "Weight < 20 kg: 3.0 mg/kg IV or IM at 0h, 12h, and 24h, then once daily. Pre-referral rectal dose: 10 mg/kg single dose.",
    cautions: [
      "Reconstitute immediately with sodium bicarbonate 5% and dilute before IV bolus",
      "Monitor for post-artesunate delayed haemolysis 1 to 3 weeks post-treatment",
    ],
    interactions: [
      "Avoid concomitant quinine unless transitioning under specialist supervision",
    ],
    monitoring:
      "Blood glucose, haemoglobin, parasitaemia, urine output, and level of consciousness.",
  },
  {
    id: "rhze-fdc",
    name: "RHZE (Rifampicin + Isoniazid + Pyrazinamide + Ethambutol)",
    strengths: "150 mg / 75 mg / 400 mg / 275 mg fixed-dose tablet",
    category: "Malaria, TB & HIV",
    ven: "V",
    level: "C",
    edlizSection: "Tuberculosis (Intensive Phase)",
    indications: [
      "2-month intensive phase for drug-susceptible pulmonary and extrapulmonary TB",
    ],
    adultDose:
      "Weight-banded once daily before breakfast: 30-37 kg (2 tabs), 38-54 kg (3 tabs), 55-70 kg (4 tabs), > 70 kg (5 tabs) for 2 months, then RH for 4 months.",
    paediatricDose:
      "Use paediatric RHZ dispersible FDC (75/50/150 mg) plus ethambutol 15-25 mg/kg/day per National TB weight bands.",
    cautions: [
      "Monitor liver function in baseline hepatic disease, alcohol use, or HIV co-infection",
      "Add pyridoxine 25 mg daily to prevent isoniazid-induced peripheral neuropathy",
    ],
    interactions: [
      "Rifampicin strongly induces CYP450: double dolutegravir to 50 mg twice daily and adjust warfarin, oral contraceptives, and protease inhibitors",
    ],
    monitoring:
      "Baseline weight, sputum smear at month 2 and month 5, visual acuity if ethambutol prolonged, and LFTs if jaundiced or symptomatic.",
  },
  {
    id: "tld-art",
    name: "Tenofovir + Lamivudine + Dolutegravir (TLD)",
    strengths: "300 mg / 300 mg / 50 mg fixed-dose tablet",
    category: "Malaria, TB & HIV",
    ven: "V",
    level: "C",
    edlizSection: "Antiretroviral Therapy (First-Line)",
    indications: [
      "Preferred first-line ART regimen for adults and adolescents >= 30 kg",
    ],
    adultDose:
      "1 tablet orally once daily. With rifampicin-based TB treatment, add an extra dolutegravir 50 mg dose 12 hours after TLD.",
    paediatricDose:
      "For children < 30 kg, use weight-banded abacavir + lamivudine + dispersible dolutegravir 10 mg.",
    cautions: [
      "Avoid tenofovir disoproxil fumarate if creatinine clearance < 50 mL/min",
      "Check hepatitis B status before stopping tenofovir-containing ART",
    ],
    interactions: [
      "Polyvalent cations (calcium, iron, magnesium/aluminium antacids) reduce dolutegravir absorption; separate by 2h before or 6h after",
      "Dolutegravir increases metformin exposure; limit metformin to 1000 mg daily",
    ],
    monitoring:
      "HIV viral load at 6 months, 12 months, and annually; baseline serum creatinine and urine dipstick.",
  },
  {
    id: "amoxicillin",
    name: "Amoxicillin",
    strengths: "250 mg, 500 mg capsule; 250 mg dispersible tablet; 125 mg/5 mL suspension",
    category: "Antimicrobials",
    ven: "V",
    level: "C",
    aware: "Access",
    edlizSection: "Respiratory & Community Bacterial Infections",
    indications: [
      "First-line oral therapy for non-severe community-acquired pneumonia",
      "Acute otitis media, streptococcal pharyngitis, and uncomplicated urinary tract infection in pregnancy",
    ],
    adultDose:
      "500 mg orally every 8 hours for 5 to 7 days (up to 1 g every 8 hours in moderate pneumonia).",
    paediatricDose:
      "IMCI fast-breathing pneumonia: 40 mg/kg orally every 12 hours for 5 days (2-11 months: 250 mg BD; 1-5 years: 500 mg BD).",
    cautions: [
      "Contraindicated in true IgE-mediated penicillin anaphylaxis",
      "Maculopapular rash occurs frequently in infectious mononucleosis",
    ],
    interactions: [
      "May enhance anticoagulant effect of warfarin",
      "Reduced renal clearance of methotrexate",
    ],
    monitoring:
      "Reassess clinical response at 48 hours; escalate to inpatient parenteral therapy if tachypnoea or hypoxia worsens.",
  },
  {
    id: "ceftriaxone",
    name: "Ceftriaxone",
    strengths: "1 g powder for injection",
    category: "Antimicrobials",
    ven: "V",
    level: "B",
    aware: "Watch",
    edlizSection: "Severe Sepsis, Meningitis & STI Protocols",
    indications: [
      "Bacterial meningitis and severe sepsis",
      "Syndromic urethral/cervical discharge (single IM dose with azithromycin or doxycycline)",
      "Severe pelvic inflammatory disease and typhoid fever",
    ],
    adultDose:
      "Sepsis/typhoid: 2 g IV once daily. Bacterial meningitis: 2 g IV every 12 hours. Uncomplicated gonorrhoea: 500 mg IM single dose.",
    paediatricDose:
      "Severe infection: 50-80 mg/kg IV/IM once daily. Meningitis: 100 mg/kg/day IV (max 4 g/day).",
    cautions: [
      "Contraindicated in hyperbilirubinaemic neonates and premature neonates",
      "Never mix in the same IV line with calcium-containing solutions (e.g. Ringer's lactate)",
    ],
    interactions: [
      "Incompatible with calcium-containing IV infusions",
      "May potentiate warfarin anticoagulation",
    ],
    monitoring:
      "Reserve for Watch indications under antimicrobial stewardship; de-escalate once culture results return.",
  },
  {
    id: "gentamicin",
    name: "Gentamicin",
    strengths: "80 mg / 2 mL injection; 20 mg / 2 mL paediatric injection",
    category: "Antimicrobials",
    ven: "V",
    level: "B",
    aware: "Access",
    edlizSection: "Neonatal Sepsis & Severe Gram-Negative Infections",
    indications: [
      "Neonatal sepsis and severe paediatric pneumonia (combined with ampicillin or benzylpenicillin)",
      "Acute pyelonephritis and severe intra-abdominal sepsis",
    ],
    adultDose:
      "5 mg/kg IV or IM once daily (adjust interval in renal impairment).",
    paediatricDose:
      "Neonates < 7 days: 3-5 mg/kg IV/IM once daily; older infants and children: 7.5 mg/kg IV/IM once daily.",
    cautions: [
      "Nephrotoxic and ototoxic; avoid prolonged courses beyond 5-7 days where possible",
      "Use ideal body weight for dosing in obese patients",
    ],
    interactions: [
      "Additive nephrotoxicity with furosemide, vancomycin, or tenofovir",
    ],
    monitoring:
      "Baseline and serial serum creatinine, urine output, and clinical hearing assessment.",
  },
  {
    id: "metronidazole",
    name: "Metronidazole",
    strengths: "200 mg, 400 mg tablet; 500 mg / 100 mL IV infusion",
    category: "Antimicrobials",
    ven: "E",
    level: "C",
    aware: "Access",
    edlizSection: "Anaerobic & Protozoal Infections",
    indications: [
      "Amoebiasis, giardiasis, trichomoniasis, and bacterial vaginosis",
      "Intra-abdominal, pelvic, and dental anaerobic infections",
    ],
    adultDose:
      "Anaerobic infection: 400 mg orally or 500 mg IV every 8 hours. Amoebic dysentery: 800 mg orally every 8 hours for 5 days.",
    paediatricDose:
      "7.5 mg/kg orally or IV every 8 hours (giardiasis: 5 mg/kg every 8 hours for 5 days).",
    cautions: [
      "Advise strict avoidance of alcohol during and for 48 hours after therapy",
    ],
    interactions: [
      "Inhibits warfarin metabolism (monitor INR closely)",
      "Disulfiram-like reaction with ethanol",
    ],
    monitoring:
      "Neurological symptoms (peripheral neuropathy or ataxia) if used longer than 10 days.",
  },
  {
    id: "hydrochlorothiazide",
    name: "Hydrochlorothiazide (HCTZ)",
    strengths: "12.5 mg, 25 mg tablet",
    category: "Cardiovascular",
    ven: "V",
    level: "C",
    edlizSection: "Hypertension (First-Line Step 1)",
    indications: [
      "First-line monotherapy or combination therapy for essential hypertension",
      "Mild fluid overload",
    ],
    adultDose:
      "12.5 mg to 25 mg orally once daily in the morning. Do not exceed 25 mg daily for hypertension.",
    paediatricDose:
      "1-2 mg/kg/day orally in 1-2 divided doses (specialist cardiac/renal guidance).",
    cautions: [
      "Avoid in gout, severe hypokalaemia, hyponatraemia, and anuria",
      "Use cautiously in diabetes and pregnancy",
    ],
    interactions: [
      "Increases lithium toxicity",
      "NSAIDs blunt antihypertensive effect",
      "Risk of hypokalaemia with digoxin or corticosteroids",
    ],
    monitoring:
      "Blood pressure, serum potassium, sodium, creatinine, and fasting glucose.",
  },
  {
    id: "amlodipine",
    name: "Amlodipine",
    strengths: "5 mg, 10 mg tablet",
    category: "Cardiovascular",
    ven: "V",
    level: "C",
    edlizSection: "Hypertension & Stable Angina",
    indications: [
      "Essential hypertension (alone or with HCTZ / enalapril)",
      "Chronic stable angina",
    ],
    adultDose:
      "5 mg orally once daily, increased to 10 mg once daily after 2-4 weeks if blood pressure remains above target.",
    paediatricDose:
      "0.1-0.2 mg/kg once daily (max 5 mg/day) under paediatric guidance.",
    cautions: [
      "Reduce starting dose in severe hepatic impairment",
      "Avoid in cardiogenic shock and severe aortic stenosis",
    ],
    interactions: [
      "Simvastatin dose should not exceed 20 mg/day when combined with amlodipine",
    ],
    monitoring:
      "Resting blood pressure, heart rate, and peripheral ankle oedema.",
  },
  {
    id: "enalapril",
    name: "Enalapril",
    strengths: "5 mg, 10 mg, 20 mg tablet",
    category: "Cardiovascular",
    ven: "V",
    level: "C",
    edlizSection: "Hypertension, Heart Failure & Diabetic Nephropathy",
    indications: [
      "Hypertension, especially in diabetes mellitus or chronic kidney disease",
      "Heart failure with reduced ejection fraction",
    ],
    adultDose:
      "Hypertension: 5-20 mg orally once daily (up to 40 mg/day). Heart failure: start 2.5 mg once daily and titrate gradually to 10 mg twice daily.",
    paediatricDose:
      "0.1 mg/kg/day orally, titrated up to 0.5 mg/kg/day under specialist care.",
    cautions: [
      "Contraindicated in pregnancy (teratogenic) and history of angioedema",
      "Avoid in bilateral renal artery stenosis",
    ],
    interactions: [
      "Hyperkalaemia risk with spironolactone or potassium supplements",
      "NSAIDs + diuretic + ACEi increases acute kidney injury risk",
    ],
    monitoring:
      "Serum creatinine and potassium 1-2 weeks after initiation or dose increase; dry cough.",
  },
  {
    id: "metformin",
    name: "Metformin",
    strengths: "500 mg, 850 mg tablet",
    category: "Endocrine",
    ven: "V",
    level: "C",
    edlizSection: "Type 2 Diabetes Mellitus (First-Line)",
    indications: [
      "First-line oral therapy for type 2 diabetes mellitus",
    ],
    adultDose:
      "Start 500 mg orally once or twice daily with meals; titrate by 500 mg weekly to max 2000 mg/day (1000 mg/day max if co-administered with dolutegravir).",
    paediatricDose:
      "Children >= 10 years: start 500 mg once daily, max 2000 mg/day.",
    cautions: [
      "Contraindicated if eGFR < 30 mL/min/1.73m2, acute hypoxia, severe sepsis, or decompensated heart failure (lactic acidosis risk)",
      "Hold temporarily before iodinated contrast if renal function is impaired",
    ],
    interactions: [
      "Dolutegravir increases metformin levels; cap metformin at 1000 mg/day",
      "Alcohol increases lactic acidosis risk",
    ],
    monitoring:
      "HbA1c every 3-6 months, annual serum creatinine/eGFR, and vitamin B12 on long-term use.",
  },
  {
    id: "salbutamol",
    name: "Salbutamol",
    strengths: "100 mcg/actuation MDI; 5 mg/mL nebuliser solution",
    category: "Respiratory & Analgesics",
    ven: "V",
    level: "C",
    edlizSection: "Acute & Chronic Asthma / COPD",
    indications: [
      "Reliever therapy in asthma and COPD",
      "Acute severe bronchospasm (via spacer or nebuliser)",
    ],
    adultDose:
      "Relief: 100-200 mcg (1-2 puffs) inhaled PRN. Acute exacerbation: 4-10 puffs via spacer every 20 min for 1h, or 5 mg nebulised.",
    paediatricDose:
      "Acute wheeze: 2-6 puffs via spacer (100 mcg/puff) or 2.5 mg nebulised (< 5 years).",
    cautions: [
      "Excessive SABA use (> 2 canisters/year) indicates need for inhaled corticosteroid controller",
      "Caution in thyrotoxicosis and tachyarrhythmias",
    ],
    interactions: [
      "Non-selective beta-blockers antagonize bronchodilation",
      "Hypokalaemia additive with loop/thiazide diuretics and corticosteroids",
    ],
    monitoring:
      "Respiratory rate, SpO2, peak expiratory flow, heart rate, and serum potassium in repeated nebulisation.",
  },
  {
    id: "paracetamol",
    name: "Paracetamol",
    strengths: "500 mg tablet; 120 mg/5 mL syrup; 10 mg/mL IV",
    category: "Respiratory & Analgesics",
    ven: "V",
    level: "C",
    edlizSection: "Pain & Fever Management",
    indications: [
      "Mild to moderate pain and pyrexia",
      "Step 1 analgesic in WHO pain ladder",
    ],
    adultDose:
      "500 mg to 1000 mg orally every 4-6 hours as required (maximum 4 g in 24 hours).",
    paediatricDose:
      "10-15 mg/kg orally every 4-6 hours (maximum 60 mg/kg/day in 4 divided doses).",
    cautions: [
      "Reduce maximum daily dose in severe hepatic impairment or chronic malnutrition",
      "Check total dose across fixed-dose combinations to avoid accidental hepatotoxicity",
    ],
    interactions: [
      "Prolonged regular use can enhance anticoagulant effect of warfarin",
    ],
    monitoring:
      "In suspected overdose, check serum paracetamol level at 4 hours and liver transaminases; treat with N-acetylcysteine.",
  },
  {
    id: "oxytocin",
    name: "Oxytocin",
    strengths: "10 IU / 1 mL ampoule",
    category: "Obstetrics & Paediatrics",
    ven: "V",
    level: "C",
    edlizSection: "Active Management of Third Stage & PPH",
    indications: [
      "Prevention of postpartum haemorrhage (active management of third stage of labour)",
      "Treatment of uterine atony and postpartum haemorrhage",
    ],
    adultDose:
      "PPH prevention: 10 IU IM immediately after delivery of anterior shoulder or baby. PPH treatment: 10 IU IM + 20-40 IU in 1 L normal saline IV infusion.",
    paediatricDose: "Not indicated in paediatric patients.",
    cautions: [
      "Store refrigerated at 2-8 C to preserve potency",
      "Never give rapid undiluted IV bolus (causes severe hypotension)",
    ],
    interactions: [
      "Concomitant prostaglandins or vasopressors increase risk of uterine hyperstimulation or hypertension",
    ],
    monitoring:
      "Uterine tone, vaginal blood loss, maternal blood pressure, and heart rate.",
  },
  {
    id: "magnesium-sulphate",
    name: "Magnesium Sulphate",
    strengths: "50% w/v (500 mg/mL) 10 mL ampoule",
    category: "Obstetrics & Paediatrics",
    ven: "V",
    level: "C",
    edlizSection: "Pre-eclampsia with Severe Features & Eclampsia",
    indications: [
      "Prevention and treatment of eclamptic seizures in pregnancy and postpartum",
    ],
    adultDose:
      "Loading (Pritchard): 4 g IV over 10-15 min (diluted to 20%) PLUS 10 g IM (5 g into each buttock). Maintenance: 5 g IM every 4 hours into alternate buttocks for 24h after last fit or delivery.",
    paediatricDose:
      "Specialist acute severe asthma or hypomagnesaemia protocols only.",
    cautions: [
      "Keep calcium gluconate 10% (10 mL IV) at bedside as antidote for magnesium toxicity",
      "Reduce or hold maintenance doses in oliguria (< 30 mL/h)",
    ],
    interactions: [
      "Potentiates neuromuscular blockade and hypotension with nifedipine",
    ],
    monitoring:
      "Before EVERY maintenance dose check: respiratory rate >= 16/min, patellar reflexes present, and urine output >= 30 mL/hour.",
  },
  {
    id: "ors-zinc",
    name: "Oral Rehydration Salts (Low-Osmolarity) + Zinc",
    strengths: "ORS 20.5 g sachet (1 L); Zinc sulphate 20 mg dispersible tablet",
    category: "Obstetrics & Paediatrics",
    ven: "V",
    level: "C",
    edlizSection: "Acute Diarrhoea & Dehydration (IMCI)",
    indications: [
      "Prevention and treatment of dehydration in acute watery diarrhoea (Plan A and Plan B)",
    ],
    adultDose:
      "200-400 mL ORS after each loose stool (or 75 mL/kg over 4 hours in some dehydration).",
    paediatricDose:
      "ORS Plan B: 75 mL/kg over 4 hours. Zinc: < 6 months 10 mg once daily for 10 days; >= 6 months 20 mg once daily for 10 days.",
    cautions: [
      "Use clean boiled and cooled water; discard unused ORS after 24 hours",
      "Severe dehydration (Plan C) requires immediate IV Ringer's lactate",
    ],
    interactions: [
      "Zinc can chelate oral quinolones and tetracyclines if taken simultaneously",
    ],
    monitoring:
      "Skin turgor, sunken eyes, urine output, ability to drink, and weight every 4 hours.",
  },
]
