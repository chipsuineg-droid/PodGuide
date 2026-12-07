import type { MCQQuestion } from "../mcq-bank"

export const PHARMACOLOGY_QUESTIONS: MCQQuestion[] = [
  {
    "id": "pharm-sba-001",
    "stem": "What is the pharmacological definition of Bioavailability (F)?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Bioavailability (F) is 100% for intravenous administration and varies for oral routes due to incomplete absorption and first-pass hepatic metabolism.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-001-a",
        "text": "The fraction of an administered dose of unchanged drug that reaches the systemic circulation",
        "is_correct": true
      },
      {
        "id": "pharm-sba-001-c",
        "text": "The calculated volume of distribution divided by the systemic clearance rate determined experimentally",
        "is_correct": false
      },
      {
        "id": "pharm-sba-001-d",
        "text": "The exact time required for the measured plasma concentration of a therapeutic agent to halve",
        "is_correct": false
      },
      {
        "id": "pharm-sba-001-e",
        "text": "The overall percentage of circulating drug reversibly bound to plasma albumin and globulins",
        "is_correct": false
      },
      {
        "id": "pharm-sba-001-b",
        "text": "The rate at which a administered drug is metabolized by hepatic cytochrome P450 enzymes",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-002",
    "stem": "Which anatomical route of drug administration bypasses the portal circulation and avoids first-pass hepatic metabolism?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Sublingual and transdermal drugs enter systemic venous drainage directly, bypassing the hepatic portal vein and avoiding first-pass metabolism.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-002-d",
        "text": "Continuous jejunostomy tube infusion",
        "is_correct": false
      },
      {
        "id": "pharm-sba-002-a",
        "text": "Sublingual, transdermal, and intravenous",
        "is_correct": true
      },
      {
        "id": "pharm-sba-002-c",
        "text": "Standard gastrostomy enteral feeding tube",
        "is_correct": false
      },
      {
        "id": "pharm-sba-002-b",
        "text": "Conventional oral swallowed solid tablets",
        "is_correct": false
      },
      {
        "id": "pharm-sba-002-e",
        "text": "Oral liquid pharmaceutical elixirs",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-003",
    "stem": "A lipid-soluble drug that is extensively sequestered in adipose tissues will exhibit which pharmacokinetic property?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Lipophilic drugs (e.g. Amiodarone, Chloroquine) distribute widely into peripheral tissues, giving very large apparent Vd values exceeding total body water.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-003-d",
        "text": "Complete absence of penetration across the intact blood-brain barrier",
        "is_correct": false
      },
      {
        "id": "pharm-sba-003-b",
        "text": "A remarkably small apparent volume of distribution below five liters",
        "is_correct": false
      },
      {
        "id": "pharm-sba-003-e",
        "text": "Total restriction exclusively to the intravascular plasma compartment",
        "is_correct": false
      },
      {
        "id": "pharm-sba-003-c",
        "text": "Immediate instantaneous complete renal elimination without reabsorption",
        "is_correct": false
      },
      {
        "id": "pharm-sba-003-a",
        "text": "A very large apparent volume of distribution",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-004",
    "stem": "What distinguishes Zero-Order elimination kinetics from First-Order elimination kinetics?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "First-order kinetics eliminate a constant fraction (constant t1/2); zero-order kinetics (e.g. ethanol, high-dose aspirin, phenytoin) eliminate a fixed amount/hour.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-004-a",
        "text": "Zero-order eliminates a constant amount of drug per unit time",
        "is_correct": true
      },
      {
        "id": "pharm-sba-004-e",
        "text": "Zero-order pharmacokinetics exclusively applies to volatile inhaled anesthetic gases",
        "is_correct": false
      },
      {
        "id": "pharm-sba-004-b",
        "text": "Zero-order elimination removes a constant percentage of drug per unit time",
        "is_correct": false
      },
      {
        "id": "pharm-sba-004-c",
        "text": "Zero-order elimination kinetics consistently demonstrates a constant pharmacological half-life",
        "is_correct": false
      },
      {
        "id": "pharm-sba-004-d",
        "text": "Zero-order systemic clearance remains entirely independent of the administered dose",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-005",
    "stem": "What does the Therapeutic Index (TI) measure, and what does a low therapeutic index signify?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Therapeutic Index = TD50/ED50. Narrow TI drugs (Warfarin, Digoxin, Lithium, Gentamicin, Theophylline) require therapeutic drug monitoring.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-005-c",
        "text": "The specific binding affinity of a pharmacological ligand for its target receptor",
        "is_correct": false
      },
      {
        "id": "pharm-sba-005-d",
        "text": "The quantitative degree of oral absorption across the intestinal mucosal barrier",
        "is_correct": false
      },
      {
        "id": "pharm-sba-005-b",
        "text": "The total time required to reach a stable steady-state plasma concentration",
        "is_correct": false
      },
      {
        "id": "pharm-sba-005-e",
        "text": "The maximal clinical efficacy achieved by administration of a full agonist",
        "is_correct": false
      },
      {
        "id": "pharm-sba-005-a",
        "text": "Ratio of median toxic dose to median effective dose",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-006",
    "stem": "How does a reversible Competitive Antagonist alter the agonist log concentration-response curve?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Competitive antagonists compete for the same receptor site; increasing agonist concentration overcomes the block, shifting the curve right (parallel shift).",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-006-b",
        "text": "Depresses the maximal response without shifting the effective concentration fifty",
        "is_correct": false
      },
      {
        "id": "pharm-sba-006-e",
        "text": "Converts the full agonist directly into an atypical inverse agonist",
        "is_correct": false
      },
      {
        "id": "pharm-sba-006-d",
        "text": "Permanently abolishes all downstream cellular receptor activation pathways",
        "is_correct": false
      },
      {
        "id": "pharm-sba-006-c",
        "text": "Shifts the concentration-response curve to the left and increases efficacy",
        "is_correct": false
      },
      {
        "id": "pharm-sba-006-a",
        "text": "Shifts the curve to the right without reducing maximal efficacy",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-007",
    "stem": "Which of the following medications is a potent INDUCER of hepatic Cytochrome P450 enzymes (e.g. CYP3A4)?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Rifampicin, phenytoin, carbamazepine, and St John's wort induce CYPs, accelerating metabolism of oral contraceptives, warfarin, and cyclosporine.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-007-d",
        "text": "Fluconazole and oral Isoniazid combination therapy",
        "is_correct": false
      },
      {
        "id": "pharm-sba-007-b",
        "text": "Cimetidine, Ketoconazole, and fresh Grapefruit juice",
        "is_correct": false
      },
      {
        "id": "pharm-sba-007-a",
        "text": "Rifampicin, Carbamazepine, Phenytoin, and St John's Wort",
        "is_correct": true
      },
      {
        "id": "pharm-sba-007-e",
        "text": "Intravenous Amiodarone and oral Diltiazem hydrochloride",
        "is_correct": false
      },
      {
        "id": "pharm-sba-007-c",
        "text": "Erythromycin base and clarithromycin macrolide antibiotics",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-008",
    "stem": "Which of the following substances is a potent INHIBITOR of Cytochrome P450 (CYP3A4) enzymes, leading to toxic elevation of co-administered statins?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Grapefruit juice (furanocoumarins) and macrolides/azoles inhibit CYP3A4, raising levels of statins, calcineurin inhibitors, and antiarrhythmics.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-008-d",
        "text": "Standard dietary botanical St John's wort extract supplements",
        "is_correct": false
      },
      {
        "id": "pharm-sba-008-c",
        "text": "Chronic heavy tobacco cigarette smoking habits",
        "is_correct": false
      },
      {
        "id": "pharm-sba-008-e",
        "text": "Ethanol consumption in chronic dependent alcoholics",
        "is_correct": false
      },
      {
        "id": "pharm-sba-008-b",
        "text": "Systemic Rifampicin and long-acting Phenobarbital",
        "is_correct": false
      },
      {
        "id": "pharm-sba-008-a",
        "text": "Grapefruit juice, Clarithromycin, Ketoconazole, and Ciprofloxacin",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-009",
    "stem": "For a drug following first-order elimination kinetics, how many elimination half-lives (t1/2) are required to reach steady-state concentration (~95%)?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Steady state is achieved when rate of input equals rate of output, requiring 4 to 5 half-lives (50% at 1 t1/2, 75% at 2, 87.5% at 3, 93.75% at 4, 96.8% at 5).",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-009-a",
        "text": "4 to 5 elimination half-lives",
        "is_correct": true
      },
      {
        "id": "pharm-sba-009-b",
        "text": "1 half-life",
        "is_correct": false
      },
      {
        "id": "pharm-sba-009-c",
        "text": "2 half-lives",
        "is_correct": false
      },
      {
        "id": "pharm-sba-009-d",
        "text": "10 to 12 half-lives",
        "is_correct": false
      },
      {
        "id": "pharm-sba-009-e",
        "text": "Steady state is reached instantaneously after the first oral dose",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-010",
    "stem": "How is the Loading Dose of a drug calculated to rapidly achieve target steady-state plasma concentration?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Loading dose fills the volume of distribution: Loading Dose = (Target Cp x Vd) / F.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-010-d",
        "text": "Loading Dose calculated as bioavailability divided by glomerular filtration rate",
        "is_correct": false
      },
      {
        "id": "pharm-sba-010-a",
        "text": "Target plasma concentration multiplied by volume of distribution",
        "is_correct": true
      },
      {
        "id": "pharm-sba-010-e",
        "text": "Loading Dose estimated from elimination half-life and plasma protein binding percentage",
        "is_correct": false
      },
      {
        "id": "pharm-sba-010-b",
        "text": "Loading Dose determined by target plasma concentration multiplied by systemic clearance",
        "is_correct": false
      },
      {
        "id": "pharm-sba-010-c",
        "text": "Loading Dose calculated as total systemic clearance divided by drug half-life",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-011",
    "stem": "How is the Maintenance Dose rate of a drug calculated to sustain steady-state plasma concentration?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Maintenance dosing replaces drug lost through clearance: Dosing rate = (Target Cp x CL) / F.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-011-a",
        "text": "Target plasma concentration multiplied by systemic clearance",
        "is_correct": true
      },
      {
        "id": "pharm-sba-011-b",
        "text": "Maintenance Dose Rate equals target plasma concentration multiplied by volume of distribution",
        "is_correct": false
      },
      {
        "id": "pharm-sba-011-e",
        "text": "Maintenance Dose Rate calculated as oral bioavailability multiplied by glomerular filtration rate",
        "is_correct": false
      },
      {
        "id": "pharm-sba-011-c",
        "text": "Maintenance Dose Rate determined by volume of distribution divided by elimination half-life",
        "is_correct": false
      },
      {
        "id": "pharm-sba-011-d",
        "text": "Maintenance Dose Rate estimated as administered total dose divided by area under curve",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-012",
    "stem": "What chemical modifications characterize Phase I hepatic drug metabolism?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Phase I introduces polar groups (-OH, -NH2, -SH) via CYPs; Phase II couples polar conjugates (glucuronate, sulfate) for renal/biliary excretion.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-012-a",
        "text": "Oxidation, reduction, and hydrolysis reactions",
        "is_correct": true
      },
      {
        "id": "pharm-sba-012-b",
        "text": "Glucuronidation, sulfation, and glutathione conjugation reactions characteristic of phase two",
        "is_correct": false
      },
      {
        "id": "pharm-sba-012-c",
        "text": "Acetylation and methylation processes occurring within intracellular lipid stores",
        "is_correct": false
      },
      {
        "id": "pharm-sba-012-d",
        "text": "Complete direct exocytosis into biliary canaliculi without any chemical alterations",
        "is_correct": false
      },
      {
        "id": "pharm-sba-012-e",
        "text": "Polymerization into larger pharmacologically inert circulating biological macromolecules",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-013",
    "stem": "Which of the following antihypertensive agents is an inactive prodrug that requires hepatic esterase cleavage to form its active diacid metabolite?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Enalapril is an ethyl ester prodrug with superior oral bioavailability, hydrolyzed in the liver to the active ACE inhibitor enalaprilat.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-013-d",
        "text": "Amlodipine besylate calcium channel blocker",
        "is_correct": false
      },
      {
        "id": "pharm-sba-013-e",
        "text": "Losartan potassium angiotensin receptor antagonist",
        "is_correct": false
      },
      {
        "id": "pharm-sba-013-b",
        "text": "Lisinopril active parent pharmaceutical molecule",
        "is_correct": false
      },
      {
        "id": "pharm-sba-013-c",
        "text": "Captopril active parent pharmacological compound",
        "is_correct": false
      },
      {
        "id": "pharm-sba-013-a",
        "text": "Enalapril",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-014",
    "stem": "In receptor pharmacology, what is the fundamental difference between Drug Efficacy and Drug Potency?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Efficacy (Emax) reflects intrinsic receptor activation capacity; Potency (EC50) reflects affinity and receptor reserve.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-014-a",
        "text": "Efficacy is maximal response; potency is concentration for 50 percent effect",
        "is_correct": true
      },
      {
        "id": "pharm-sba-014-b",
        "text": "Efficacy and pharmacological potency represent completely identical interchangeable clinical synonyms",
        "is_correct": false
      },
      {
        "id": "pharm-sba-014-c",
        "text": "Potency defines the maximal possible response whereas efficacy represents required dose",
        "is_correct": false
      },
      {
        "id": "pharm-sba-014-e",
        "text": "Clinical efficacy depends entirely upon systemic gastrointestinal oral bioavailability parameters",
        "is_correct": false
      },
      {
        "id": "pharm-sba-014-d",
        "text": "Potency is measured as a percentage while efficacy is quantified in milligrams",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-015",
    "stem": "Which intracellular second-messenger cascade is activated when a drug stimulates a Gs-coupled receptor (e.g. beta-1 adrenergic receptor)?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Gs couples to adenylyl cyclase, raising cAMP and activating PKA; Gi inhibits adenylyl cyclase; Gq activates phospholipase C (IP3/DAG/Ca2+).",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-015-a",
        "text": "Stimulation of adenylyl cyclase, increasing cyclic AMP and activating protein kinase A",
        "is_correct": true
      },
      {
        "id": "pharm-sba-015-d",
        "text": "Opening of cellular chloride ion channels causing rapid membrane hyperpolarization",
        "is_correct": false
      },
      {
        "id": "pharm-sba-015-c",
        "text": "Activation of phospholipase C generating inositol trisphosphate and diacylglycerol",
        "is_correct": false
      },
      {
        "id": "pharm-sba-015-e",
        "text": "Direct enzymatic cleavage of intrinsic cell surface receptor tyrosine kinase domains",
        "is_correct": false
      },
      {
        "id": "pharm-sba-015-b",
        "text": "Inhibition of adenylyl cyclase enzyme activity resulting in lowered cyclic AMP",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-016",
    "stem": "Which of the following drugs requires routine Therapeutic Drug Monitoring (TDM) due to zero-order saturable pharmacokinetics within its clinical range?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Phenytoin exhibits Michaelis-Menten (saturable) kinetics: small dose increases produce disproportionately large plasma surges, risking severe toxicity.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-016-a",
        "text": "Phenytoin",
        "is_correct": true
      },
      {
        "id": "pharm-sba-016-b",
        "text": "Penicillin V",
        "is_correct": false
      },
      {
        "id": "pharm-sba-016-c",
        "text": "Paracetamol at therapeutic doses",
        "is_correct": false
      },
      {
        "id": "pharm-sba-016-e",
        "text": "Atorvastatin",
        "is_correct": false
      },
      {
        "id": "pharm-sba-016-d",
        "text": "Amoxicillin",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-017",
    "stem": "If a drug is freely filtered at the glomerulus, neither reabsorbed nor secreted by the renal tubules, what does its renal clearance equal?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Inulin is freely filtered with zero tubular secretion or reabsorption; its clearance is the gold standard measurement of GFR (~120-125 mL/min).",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-017-c",
        "text": "Total effective renal plasma flow measured via para-aminohippuric acid clearance",
        "is_correct": false
      },
      {
        "id": "pharm-sba-017-d",
        "text": "Zero net renal clearance across the entire urinary excretory tract",
        "is_correct": false
      },
      {
        "id": "pharm-sba-017-b",
        "text": "Total estimated renal blood flow derived from indicator dilution curves",
        "is_correct": false
      },
      {
        "id": "pharm-sba-017-a",
        "text": "Glomerular filtration rate",
        "is_correct": true
      },
      {
        "id": "pharm-sba-017-e",
        "text": "Exactly double the calculated physiological hepatic drug clearance rate",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-018",
    "stem": "What happens when a highly protein-bound drug (e.g. Warfarin, 99% bound) is displaced by another drug (e.g. Phenylbutazone or Sulfonamides)?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "General Pharmacology",
    "programme": "both",
    "explanation": "Displacement increases the free active fraction; for narrow-index drugs like warfarin, this precipitates bleeding until clearance re-equilibrates.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-018-d",
        "text": "Complete permanent conversion of the administered therapeutic agent into an inactive prodrug",
        "is_correct": false
      },
      {
        "id": "pharm-sba-018-c",
        "text": "Immediate precipitous drop in overall renal and hepatic drug excretion rates",
        "is_correct": false
      },
      {
        "id": "pharm-sba-018-a",
        "text": "Transient increase in free active drug concentration, risking toxicity",
        "is_correct": true
      },
      {
        "id": "pharm-sba-018-e",
        "text": "Zero measurable change in any downstream physiological or pharmacological effect",
        "is_correct": false
      },
      {
        "id": "pharm-sba-018-b",
        "text": "Permanent chemical inactivation of the newly displaced therapeutic compound",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-019",
    "stem": "An agricultural worker presents with miosis, salivation, bronchorrhoea, bradycardia, and fasciculations. What is the mechanism of Pralidoxime (2-PAM)?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Atropine blocks muscarinic receptors; Pralidoxime regenerates acetylcholinesterase at both muscarinic and nicotinic neuromuscular synapses.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-019-a",
        "text": "Reactivates acetylcholinesterase by hydrolyzing the organophosphate bond",
        "is_correct": true
      },
      {
        "id": "pharm-sba-019-b",
        "text": "Competitively blocks peripheral muscarinic acetylcholine receptors similar to atropine",
        "is_correct": false
      },
      {
        "id": "pharm-sba-019-c",
        "text": "Directly stimulates smooth muscle and cardiac adrenergic beta-two receptors",
        "is_correct": false
      },
      {
        "id": "pharm-sba-019-d",
        "text": "Inhibits physiological presynaptic vesicle acetylcholine exocytosis and release",
        "is_correct": false
      },
      {
        "id": "pharm-sba-019-e",
        "text": "Permanently blocks postsynaptic nicotinic receptors at the neuromuscular junction",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-020",
    "stem": "What constellation of clinical findings characterizes acute Anticholinergic / Atropine poisoning?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Atropine competitively blocks muscarinic receptors: mydriasis, cycloplegia, dry mouth, hot flushed skin, tachycardia, and urinary retention.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-020-b",
        "text": "Miosis, excessive salivation, frequent urination, watery diarrhea, and profound bradycardia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-020-a",
        "text": "Blind as a bat, dry as a bone, red as a beet, hot as a hare, mad as a hatter",
        "is_correct": true
      },
      {
        "id": "pharm-sba-020-e",
        "text": "Profuse generalized sweating, spontaneous lacrimation, and severe pulmonary bronchorrhea",
        "is_correct": false
      },
      {
        "id": "pharm-sba-020-d",
        "text": "Severe muscular tremors, generalized hyperreflexia, and acute secretory diarrhea",
        "is_correct": false
      },
      {
        "id": "pharm-sba-020-c",
        "text": "Dangerous hypothermia, pinpoint pupils, and profound central respiratory depression",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-021",
    "stem": "Why is Neostigmine, a quaternary ammonium anticholinesterase, preferred over Physostigmine for treating peripheral myasthenia gravis?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Quaternary amines (Neostigmine, Pyridostigmine) do not penetrate the blood-brain barrier; tertiary amines (Physostigmine) cross into the CNS.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-021-e",
        "text": "It is routinely administered safely as a volatile compressed inhaled gas",
        "is_correct": false
      },
      {
        "id": "pharm-sba-021-b",
        "text": "It exhibits zero pharmacological effect on nicotinic neuromuscular junction receptors",
        "is_correct": false
      },
      {
        "id": "pharm-sba-021-c",
        "text": "It readily crosses the blood-brain barrier rapidly to stimulate cognitive memory",
        "is_correct": false
      },
      {
        "id": "pharm-sba-021-a",
        "text": "Its charged structure prevents CNS entry",
        "is_correct": true
      },
      {
        "id": "pharm-sba-021-d",
        "text": "It permanently destroys circulating acetylcholinesterase enzymes via covalent binding",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-022",
    "stem": "At low therapeutic doses (0.01-0.05 mcg/kg/min), which adrenergic receptor does Adrenaline (Epinephrine) predominantly stimulate to produce bronchodilation and peripheral vasodilation?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Adrenaline has high affinity for beta-2 receptors at low doses (vasodilation, bronchodilation); at higher doses, alpha-1 vasoconstriction predominates.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-022-c",
        "text": "Alpha-2 adrenergic receptors",
        "is_correct": false
      },
      {
        "id": "pharm-sba-022-b",
        "text": "Alpha-1 adrenergic receptors",
        "is_correct": false
      },
      {
        "id": "pharm-sba-022-d",
        "text": "Muscarinic M3 receptors",
        "is_correct": false
      },
      {
        "id": "pharm-sba-022-a",
        "text": "Beta-2 adrenergic receptors",
        "is_correct": true
      },
      {
        "id": "pharm-sba-022-e",
        "text": "Dopamine D1 receptors",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-023",
    "stem": "What is the single most important, life-saving first-line medication for acute systemic Anaphylaxis?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "IM adrenaline into the vastus lateralis rapidly reverses airway obstruction (beta-2) and hypotension/shock (alpha-1); antihistamines and steroids are second-line.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-023-a",
        "text": "Intramuscular adrenaline into the anterolateral mid-thigh",
        "is_correct": true
      },
      {
        "id": "pharm-sba-023-b",
        "text": "Intravenous hydrocortisone sodium succinate one hundred milligrams administered alone",
        "is_correct": false
      },
      {
        "id": "pharm-sba-023-c",
        "text": "Oral chlorphenamine maleate four milligram rapidly dissolving antihistamine tablet",
        "is_correct": false
      },
      {
        "id": "pharm-sba-023-d",
        "text": "Inhaled salbutamol nebulizer solution administered alone without concurrent adrenaline",
        "is_correct": false
      },
      {
        "id": "pharm-sba-023-e",
        "text": "Intravenous broad-spectrum cephalosporin antibiotics for suspected infection",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-024",
    "stem": "What is the primary mechanism and advantage of Tamsulosin in treating Benign Prostatic Hyperplasia?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Tamsulosin selectively targets alpha-1A subtype receptors in the prostate/urethra, relieving outflow obstruction with less systemic vasodilation.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-024-b",
        "text": "Non-selective alpha blockade causing severe reflex tachycardia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-024-c",
        "text": "Direct inhibition of 5-alpha-reductase lowering prostate volume",
        "is_correct": false
      },
      {
        "id": "pharm-sba-024-d",
        "text": "Stimulation of beta-3 receptors on the detrusor muscle",
        "is_correct": false
      },
      {
        "id": "pharm-sba-024-e",
        "text": "Irreversible alkylation of androgen receptors",
        "is_correct": false
      },
      {
        "id": "pharm-sba-024-a",
        "text": "Selective antagonism of Alpha-1A adrenergic receptors",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-025",
    "stem": "Which of the following beta-adrenergic receptor antagonists is Cardioselective (predominantly blocks Beta-1 receptors over Beta-2)?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Bisoprolol, metoprolol, and atenolol selectively block cardiac beta-1 receptors at standard doses, with less bronchospasm risk than non-selective blockers.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-025-d",
        "text": "Pindolol and Acebutolol (with intrinsic sympathomimetic activity)",
        "is_correct": false
      },
      {
        "id": "pharm-sba-025-a",
        "text": "Bisoprolol, Atenolol, and Metoprolol",
        "is_correct": true
      },
      {
        "id": "pharm-sba-025-b",
        "text": "Propranolol, Timolol, and Nadolol (non-selective beta-1 and beta-2)",
        "is_correct": false
      },
      {
        "id": "pharm-sba-025-c",
        "text": "Carvedilol and Labetalol (combined alpha and beta blockers)",
        "is_correct": false
      },
      {
        "id": "pharm-sba-025-e",
        "text": "Sotalol (with class III potassium-blocking properties)",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-026",
    "stem": "In which of the following conditions is non-selective beta-blocker therapy (e.g. Propranolol) strictly contraindicated?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Beta-2 blockade causes life-threatening bronchospasm in asthmatics; beta-1 blockade worsens high-grade AV nodal conduction block.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-026-e",
        "text": "Thyrotoxicosis with sinus tachycardia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-026-c",
        "text": "Compensated heart failure with reduced ejection fraction",
        "is_correct": false
      },
      {
        "id": "pharm-sba-026-d",
        "text": "Essential hypertension",
        "is_correct": false
      },
      {
        "id": "pharm-sba-026-a",
        "text": "Severe bronchial asthma and second- or third-degree atrioventricular heart block",
        "is_correct": true
      },
      {
        "id": "pharm-sba-026-b",
        "text": "Chronic stable angina pectoris",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-027",
    "stem": "What is the mechanism of action of Clonidine in lowering systemic arterial blood pressure?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Clonidine activates presynaptic alpha-2 receptors in the nucleus tractus solitarius, inhibiting sympathetic vasomotor tone.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-027-c",
        "text": "Peripheral beta-1 receptor antagonist in the heart",
        "is_correct": false
      },
      {
        "id": "pharm-sba-027-e",
        "text": "Direct inhibitor of renin secretion",
        "is_correct": false
      },
      {
        "id": "pharm-sba-027-b",
        "text": "Direct competitive antagonist of vascular alpha-1 receptors",
        "is_correct": false
      },
      {
        "id": "pharm-sba-027-a",
        "text": "Centrally-acting Alpha-2 adrenergic receptor agonist",
        "is_correct": true
      },
      {
        "id": "pharm-sba-027-d",
        "text": "Calcium channel blocker in arteriolar smooth muscle",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-028",
    "stem": "What life-threatening clinical phenomenon occurs if Clonidine is abruptly stopped without tapering?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Sudden clonidine withdrawal causes unopposed sympathetic rebound with hypertensive crisis; must be tapered gradually over days.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-028-a",
        "text": "Severe rebound hypertensive crisis",
        "is_correct": true
      },
      {
        "id": "pharm-sba-028-b",
        "text": "Severe profound circulatory collapse and shock",
        "is_correct": false
      },
      {
        "id": "pharm-sba-028-d",
        "text": "Permanent destruction of autonomic ganglia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-028-e",
        "text": "Irreversible bronchial spasm",
        "is_correct": false
      },
      {
        "id": "pharm-sba-028-c",
        "text": "Persistent hypokalemia and metabolic alkalosis",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-029",
    "stem": "What is the mechanism and route of Ipratropium bromide in the treatment of acute asthma and COPD?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Ipratropium is an inhaled quaternary anticholinergic, blocking M3 receptors on bronchial smooth muscle and submucosal glands.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-029-b",
        "text": "Beta-2 adrenergic agonist stimulating adenylyl cyclase",
        "is_correct": false
      },
      {
        "id": "pharm-sba-029-d",
        "text": "Cysteinyl leukotriene receptor antagonist",
        "is_correct": false
      },
      {
        "id": "pharm-sba-029-c",
        "text": "Phosphodiesterase inhibitor increasing cGMP",
        "is_correct": false
      },
      {
        "id": "pharm-sba-029-a",
        "text": "Inhaled muscarinic receptor antagonist",
        "is_correct": true
      },
      {
        "id": "pharm-sba-029-e",
        "text": "Mast cell stabilizer preventing histamine release",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-030",
    "stem": "What is the pharmacological action of Bethanechol in non-obstructive postoperative urinary retention?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Bethanechol is a muscarinic choline ester resistant to cholinesterase that selectively stimulates detrusor M3 receptors.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-030-e",
        "text": "Direct muscarinic agonist that stimulates detrusor muscle contraction",
        "is_correct": true
      },
      {
        "id": "pharm-sba-030-d",
        "text": "Loop diuretic agent that significantly increases renal tubular urine production",
        "is_correct": false
      },
      {
        "id": "pharm-sba-030-c",
        "text": "Anticholinergic blocking agent that relaxes the bladder dome smooth musculature",
        "is_correct": false
      },
      {
        "id": "pharm-sba-030-b",
        "text": "Alpha-1 adrenergic agonist that constricts the bladder neck and internal sphincter",
        "is_correct": false
      },
      {
        "id": "pharm-sba-030-a",
        "text": "Nicotinic competitive antagonist that paralyzes the urethral sphincter complex",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-031",
    "stem": "How does topical Pilocarpine lower intraocular pressure in acute angle-closure glaucoma?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Pilocarpine induces miosis and ciliary contraction, opening the iridocorneal angle and facilitating aqueous outflow via the canal of Schlemm.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-031-b",
        "text": "Contracts the pupillary sphincter and ciliary muscle, opening the drainage angle",
        "is_correct": true
      },
      {
        "id": "pharm-sba-031-a",
        "text": "Paralyzes the ciliary muscle via strong cycloplegia causing significant mydriasis",
        "is_correct": false
      },
      {
        "id": "pharm-sba-031-c",
        "text": "Inhibits carbonic anhydrase enzymes located within the active ciliary processes",
        "is_correct": false
      },
      {
        "id": "pharm-sba-031-d",
        "text": "Reduces regional blood flow to the choroidal vascular plexus and iris stroma",
        "is_correct": false
      },
      {
        "id": "pharm-sba-031-e",
        "text": "Directly binds and enzymatically destroys excess accumulated vitreous humor",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-032",
    "stem": "What is the mechanism of action of Succinylcholine as a depolarizing neuromuscular blocker?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Succinylcholine depolarizes the motor endplate persistently (not degraded by acetylcholinesterase), causing refractory inactivation of sodium channels.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-032-e",
        "text": "Persistent agonism of nicotinic receptors",
        "is_correct": true
      },
      {
        "id": "pharm-sba-032-d",
        "text": "Competitive non-depolarizing antagonism of postsynaptic nicotinic receptors",
        "is_correct": false
      },
      {
        "id": "pharm-sba-032-c",
        "text": "Direct inhibition of voltage-gated calcium channels located within the T-tubules",
        "is_correct": false
      },
      {
        "id": "pharm-sba-032-b",
        "text": "Inhibition of acetylcholinesterase enzymes at the presynaptic terminal junction",
        "is_correct": false
      },
      {
        "id": "pharm-sba-032-a",
        "text": "Permanent blockade of ryanodine receptors on the sarcoplasmic reticulum membrane",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-033",
    "stem": "Which anaesthetic combination triggers Malignant Hyperthermia, and what is the specific antidote?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Malignant hyperthermia is caused by RYR1 mutations triggering uncontrolled calcium release; Dantrolene blocks ryanodine receptors.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-033-a",
        "text": "Volatile halogenated anaesthetics and succinylcholine; treated with dantrolene",
        "is_correct": true
      },
      {
        "id": "pharm-sba-033-b",
        "text": "Propofol combined with intravenous fentanyl infusions; treated with naloxone",
        "is_correct": false
      },
      {
        "id": "pharm-sba-033-c",
        "text": "Ketamine combined with intravenous midazolam drips; treated with flumazenil",
        "is_correct": false
      },
      {
        "id": "pharm-sba-033-e",
        "text": "Bupivacaine combined with systemic lidocaine toxicity; treated with intralipid",
        "is_correct": false
      },
      {
        "id": "pharm-sba-033-d",
        "text": "Nitrous oxide administered in high concentrations; treated with intravenous atropine",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-034",
    "stem": "How is non-depolarizing neuromuscular blockade pharmacologically reversed at the end of surgery?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Neostigmine raises ACh to displace blockers; atropine prevents muscarinic bradycardia/salivation; Sugammadex selectively encapsulates rocuronium.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-034-e",
        "text": "Neostigmine with antimuscarinic or sugammadex encapsulation",
        "is_correct": true
      },
      {
        "id": "pharm-sba-034-a",
        "text": "Succinylcholine administration to stimulate remaining receptors",
        "is_correct": false
      },
      {
        "id": "pharm-sba-034-b",
        "text": "High-dose intravenous magnesium sulfate infusion therapy",
        "is_correct": false
      },
      {
        "id": "pharm-sba-034-c",
        "text": "Intravenous adrenaline bolus injection for cardiovascular support",
        "is_correct": false
      },
      {
        "id": "pharm-sba-034-d",
        "text": "Continuous dantrolene sodium infusion to relax skeletal muscle",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-035",
    "stem": "What is the primary receptor mechanism of Dobutamine when used for inotropic support in acute decompensated heart failure?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Dobutamine is a synthetic inotrope acting predominantly on cardiac beta-1 receptors to augment stroke volume and cardiac output.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-035-a",
        "text": "Potent beta-1 adrenergic agonist increasing myocardial contractility",
        "is_correct": true
      },
      {
        "id": "pharm-sba-035-b",
        "text": "Alpha-1 adrenergic agonist causing profound peripheral arterial vasoconstriction",
        "is_correct": false
      },
      {
        "id": "pharm-sba-035-c",
        "text": "Dopamine D2 receptor antagonist located within the renal vascular bed",
        "is_correct": false
      },
      {
        "id": "pharm-sba-035-e",
        "text": "Muscarinic M2 receptor agonist causing a reduction in heart rate",
        "is_correct": false
      },
      {
        "id": "pharm-sba-035-d",
        "text": "Beta-2 receptor antagonist causing significant coronary artery vasoconstriction",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-036",
    "stem": "Why is Noradrenaline the first-line vasopressor of choice in distributive septic shock?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Autonomic Pharmacology",
    "programme": "both",
    "explanation": "Noradrenaline restores vascular tone via strong alpha-1 stimulation while supporting cardiac output via modest beta-1 agonism.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-036-a",
        "text": "Potent alpha-1 vasoconstriction",
        "is_correct": true
      },
      {
        "id": "pharm-sba-036-b",
        "text": "Pure beta-2 receptor stimulation causing profound splanchnic vasodilation",
        "is_correct": false
      },
      {
        "id": "pharm-sba-036-d",
        "text": "Direct inhibition of circulating bacterial endotoxin release in blood",
        "is_correct": false
      },
      {
        "id": "pharm-sba-036-c",
        "text": "Pure cholinergic stimulation of the efferent vagus nerve fibers",
        "is_correct": false
      },
      {
        "id": "pharm-sba-036-e",
        "text": "Inhibition of inducible nitric oxide synthases within the renal parenchyma",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-037",
    "stem": "In diabetic nephropathy with albuminuria, why are ACE Inhibitors renoprotective beyond their blood pressure-lowering effect?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "Angiotensin II selectively constricts efferent arterioles; ACEi dilate efferent arterioles, reducing glomerular hyperfiltration and slowing CKD.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-037-d",
        "text": "They selectively dilate the efferent arteriole",
        "is_correct": true
      },
      {
        "id": "pharm-sba-037-a",
        "text": "They constrict the afferent arteriole to collapse glomerular filtration entirely",
        "is_correct": false
      },
      {
        "id": "pharm-sba-037-e",
        "text": "They permanently inhibit podocyte slit diaphragm structural proteins",
        "is_correct": false
      },
      {
        "id": "pharm-sba-037-b",
        "text": "They increase renal tubular reabsorption capacity for filtered glucose",
        "is_correct": false
      },
      {
        "id": "pharm-sba-037-c",
        "text": "They stimulate systemic renin release to raise systemic perfusion pressure",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-038",
    "stem": "What biochemical mediator accumulates in the respiratory tract to cause the characteristic dry, intractable cough seen in 10-20% of patients taking ACE inhibitors?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "ACE (kininase II) metabolizes bradykinin; its inhibition leads to bradykinin and substance P accumulation, provoking bronchial irritation.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-038-d",
        "text": "Bradykinin and substance P",
        "is_correct": true
      },
      {
        "id": "pharm-sba-038-a",
        "text": "Histamine released abnormally from pulmonary mucosal mast cell stores",
        "is_correct": false
      },
      {
        "id": "pharm-sba-038-b",
        "text": "Angiotensin II overproduction leading to local bronchoconstrictor tone",
        "is_correct": false
      },
      {
        "id": "pharm-sba-038-e",
        "text": "Leukotrienes C4 and D4 synthesized by airway inflammatory cells",
        "is_correct": false
      },
      {
        "id": "pharm-sba-038-c",
        "text": "Prostaglandin I2 deficiency causing localized airway hyperreactivity",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-039",
    "stem": "Why are Angiotensin Receptor Blockers an excellent alternative in patients who develop ACE inhibitor-induced cough?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "ARBs competitively block AT1 receptors without affecting kininase II (ACE), effectively avoiding bradykinin-mediated cough and angioedema.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-039-d",
        "text": "They block AT1 receptors without inhibiting kininase",
        "is_correct": true
      },
      {
        "id": "pharm-sba-039-e",
        "text": "They stimulate kininase II enzyme activity to destroy all circulating bradykinin",
        "is_correct": false
      },
      {
        "id": "pharm-sba-039-a",
        "text": "They directly bind and destroy histamine receptors in the respiratory tree",
        "is_correct": false
      },
      {
        "id": "pharm-sba-039-c",
        "text": "They inhibit the renin enzyme upstream in the renin-angiotensin cascade",
        "is_correct": false
      },
      {
        "id": "pharm-sba-039-b",
        "text": "They lack any physiological effect on systemic arterial blood pressure",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-040",
    "stem": "What is the primary mechanism and characteristic adverse effect of Amlodipine in systemic hypertension?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "Dihydropyridines (Amlodipine) selectively relax vascular smooth muscle; precapillary dilatation causes fluid extravasation and ankle edema.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-040-a",
        "text": "Inhibition of L-type calcium channels",
        "is_correct": true
      },
      {
        "id": "pharm-sba-040-b",
        "text": "Direct blockade of cardiac pacemaker channels causing severe bronchospasm",
        "is_correct": false
      },
      {
        "id": "pharm-sba-040-d",
        "text": "Inhibition of renal tubular sodium reabsorption causing severe hypercalcemia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-040-c",
        "text": "Direct stimulation of central alpha-2 receptors causing profound sedation",
        "is_correct": false
      },
      {
        "id": "pharm-sba-040-e",
        "text": "Inhibition of peripheral aldosterone receptors causing severe gynecomastia",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-041",
    "stem": "Why should Verapamil NEVER be combined with a Beta-blocker in the management of cardiovascular disease?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "Verapamil and beta-blockers both depress SA node automaticity and AV nodal conduction; combination risks profound asystole or AV block.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-041-e",
        "text": "Synergistic inotropic and chronotropic depression",
        "is_correct": true
      },
      {
        "id": "pharm-sba-041-c",
        "text": "They chemically neutralize each other when mixed together in the bloodstream",
        "is_correct": false
      },
      {
        "id": "pharm-sba-041-a",
        "text": "They precipitate acute hypertensive crisis via reflex alpha-1 stimulation",
        "is_correct": false
      },
      {
        "id": "pharm-sba-041-b",
        "text": "They induce acute massive pulmonary thromboembolism from deep veins",
        "is_correct": false
      },
      {
        "id": "pharm-sba-041-d",
        "text": "They cause irreversible hemolytic anemia through immune-mediated hemolysis",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-042",
    "stem": "In which segment of the nephron and on which transporter do Thiazide diuretics exert their primary action?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "Thiazides inhibit the Na+/Cl- cotransporter in the early distal tubule, promoting moderate natriuresis and mild calcium retention.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-042-d",
        "text": "Inhibition of the Na+/Cl- cotransporter in the early distal convoluted tubule",
        "is_correct": true
      },
      {
        "id": "pharm-sba-042-a",
        "text": "Inhibition of the Na+/K+/2Cl- cotransporter in the thick ascending limb",
        "is_correct": false
      },
      {
        "id": "pharm-sba-042-e",
        "text": "Blockade of epithelial sodium channels located within the collecting duct",
        "is_correct": false
      },
      {
        "id": "pharm-sba-042-b",
        "text": "Inhibition of carbonic anhydrase enzymes in the proximal convoluted tubule",
        "is_correct": false
      },
      {
        "id": "pharm-sba-042-c",
        "text": "Antagonism of vasopressin V2 receptors in the medullary collecting duct",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-043",
    "stem": "Where does Furosemide act in the nephron, and what recognized dose-dependent toxicity can occur with rapid high-dose intravenous administration?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "Loop diuretics inhibit NKCC2 in the thick ascending limb; can cause ototoxicity by disrupting endolymph ion transport in the inner ear stria vascularis.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-043-a",
        "text": "Inhibits NKCC2 in the thick ascending limb of Henle's loop; ototoxicity",
        "is_correct": true
      },
      {
        "id": "pharm-sba-043-b",
        "text": "Inhibits sodium-glucose cotransporter 2 in the proximal tubule; ketoacidosis",
        "is_correct": false
      },
      {
        "id": "pharm-sba-043-e",
        "text": "Inhibits epithelial sodium channels in the distal tubule; hyperkalemia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-043-c",
        "text": "Inhibits adrenal aldosterone synthesis in the zona glomerulosa; atrophy",
        "is_correct": false
      },
      {
        "id": "pharm-sba-043-d",
        "text": "Inhibits aquaporin-2 water channel insertion in the duct; diabetes insipidus",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-044",
    "stem": "What is the mechanism of Spironolactone, and why does it cause painful gynecomastia in up to 10% of treated males?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "Spironolactone is a non-selective mineralocorticoid antagonist that blocks androgen receptors, causing gynecomastia; Eplerenone avoids this.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-044-b",
        "text": "Mineralocorticoid receptor antagonist; blocks androgen receptors and enzymes",
        "is_correct": true
      },
      {
        "id": "pharm-sba-044-a",
        "text": "Direct physiological stimulator of estrogen synthesis within the liver",
        "is_correct": false
      },
      {
        "id": "pharm-sba-044-c",
        "text": "Direct inhibitor of testosterone synthesis within the testicular Leydig cells",
        "is_correct": false
      },
      {
        "id": "pharm-sba-044-d",
        "text": "Direct agonist of prolactin receptors located within human breast tissue",
        "is_correct": false
      },
      {
        "id": "pharm-sba-044-e",
        "text": "Inhibitor of hepatic estrogen conjugation leading to systemic accumulation",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-045",
    "stem": "What enzyme do Statins competitively inhibit, and what serious muscle complication requires serum Creatine Kinase monitoring?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "Statins inhibit HMG-CoA reductase, upregulating hepatic LDL receptors; myopathy and rhabdomyolysis are serious rare toxicities.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-045-c",
        "text": "HMG-CoA reductase",
        "is_correct": true
      },
      {
        "id": "pharm-sba-045-e",
        "text": "Lipoprotein lipase enzyme pathway in capillary beds; acute pancreatitis",
        "is_correct": false
      },
      {
        "id": "pharm-sba-045-d",
        "text": "Cholesterol ester transfer protein plasma carriers; acute hepatitis",
        "is_correct": false
      },
      {
        "id": "pharm-sba-045-a",
        "text": "Proprotein convertase subtilisin/kexin type 9; severe thrombocytopenia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-045-b",
        "text": "Acyl-CoA cholesterol acyltransferase in the gut wall; osteomalacia",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-046",
    "stem": "What is the cellular target of Digoxin, and which electrolyte abnormality markedly POTENTIATES Digoxin toxicity and lethal arrhythmias?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "Digoxin inhibits Na+/K+-ATPase, raising intracellular Ca2+ (inotropic); K+ competes with digoxin for binding, so hypokalemia exacerbates toxicity.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-046-b",
        "text": "Inhibition of the Na+/K+-ATPase pump",
        "is_correct": true
      },
      {
        "id": "pharm-sba-046-d",
        "text": "Inhibition of sarcoplasmic reticulum calcium release; severe hypercalcemia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-046-e",
        "text": "Stimulation of myocardial beta-1 adrenergic receptors; severe hyperkalemia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-046-a",
        "text": "Blockade of voltage-gated potassium channels; profound hyponatremia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-046-c",
        "text": "Inhibition of myocardial phosphodiesterase-3; isolated hypomagnesemia",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-047",
    "stem": "What cellular mechanism explains the rapid development of pharmacological tolerance to continuous organic nitrates?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "Nitrates require intracellular sulfhydryl donors to generate NO; continuous delivery depletes sulfhydryl pools, necessitating a nitrate-free window.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-047-c",
        "text": "Depletion of intracellular sulfhydryl groups required for bioactivation",
        "is_correct": true
      },
      {
        "id": "pharm-sba-047-e",
        "text": "Permanent downregulation of vascular smooth muscle guanylyl cyclase",
        "is_correct": false
      },
      {
        "id": "pharm-sba-047-d",
        "text": "Rapid neutralizing antibody formation directed against the nitrate molecule",
        "is_correct": false
      },
      {
        "id": "pharm-sba-047-b",
        "text": "Induction of Cytochrome P450 metabolizing enzymes located in the lungs",
        "is_correct": false
      },
      {
        "id": "pharm-sba-047-a",
        "text": "Exhaustion of extracellular calcium stores in vascular smooth muscle",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-048",
    "stem": "Which of the following recognized organ toxicities is characteristically associated with long-term therapy with the Class III antiarrhythmic Amiodarone?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "Amiodarone contains iodine and accumulates in tissues, risking pulmonary toxicity (fibrosis), thyroid disorders, and vortex keratopathy.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-048-a",
        "text": "Pulmonary fibrosis, thyroid dysfunction, corneal deposits, and blue-grey skin",
        "is_correct": true
      },
      {
        "id": "pharm-sba-048-b",
        "text": "Aplastic anemia, acute pancreatitis, and generalized skeletal osteoporosis",
        "is_correct": false
      },
      {
        "id": "pharm-sba-048-c",
        "text": "Nephrotic syndrome, bilateral sensorineural deafness, and patchy alopecia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-048-e",
        "text": "Severe ulcerative colitis and multiple distinct colonic stricture formations",
        "is_correct": false
      },
      {
        "id": "pharm-sba-048-d",
        "text": "Type 1 diabetes mellitus and primary autoimmune hypoadrenalism conditions",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-049",
    "stem": "What is the primary mechanism of SGLT2 inhibitors in reducing heart failure hospitalizations and CKD progression?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "SGLT2 inhibitors increase distal sodium delivery to macula densa, restoring tubuloglomerular feedback and reducing cardiac preload and afterload.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-049-d",
        "text": "Inhibition of SGLT2 in the proximal tubule promoting diuresis and feedback",
        "is_correct": true
      },
      {
        "id": "pharm-sba-049-c",
        "text": "Direct stimulation of myocardial beta-1 adrenergic receptors for inotropy",
        "is_correct": false
      },
      {
        "id": "pharm-sba-049-b",
        "text": "Competitive antagonism of cardiac endothelin receptors in the myocardium",
        "is_correct": false
      },
      {
        "id": "pharm-sba-049-e",
        "text": "Inhibition of myocardial sodium-hydrogen exchanger-1 to lower intracellular calcium",
        "is_correct": false
      },
      {
        "id": "pharm-sba-049-a",
        "text": "Direct stimulation of pancreatic beta-cell insulin release and storage",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-050",
    "stem": "What are the two complementary pharmacological mechanisms combined in Sacubitril/Valsartan for heart failure with reduced ejection fraction?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "Sacubitril inhibits neprilysin (elevating beneficial ANP/BNP/bradykinin), while valsartan blocks AT1 receptors to prevent adverse angiotensin effects.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-050-a",
        "text": "Neprilysin inhibition plus angiotensin II type 1 receptor blockade",
        "is_correct": true
      },
      {
        "id": "pharm-sba-050-b",
        "text": "Angiotensin-converting enzyme inhibition plus selective beta-blockade",
        "is_correct": false
      },
      {
        "id": "pharm-sba-050-c",
        "text": "Mineralocorticoid receptor antagonism plus high-ceiling loop diuresis",
        "is_correct": false
      },
      {
        "id": "pharm-sba-050-d",
        "text": "Direct renin enzyme inhibition plus L-type calcium channel blockade",
        "is_correct": false
      },
      {
        "id": "pharm-sba-050-e",
        "text": "Phosphodiesterase-5 inhibition plus selective endothelin receptor antagonism",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-051",
    "stem": "What is the mechanism of action of Warfarin, and how does it differ from Direct Oral Anticoagulants like Apixaban?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "Warfarin inhibits vitamin K epoxide reductase (VKORC1); Apixaban/Rivaroxaban directly inhibit Factor Xa; Dabigatran directly inhibits thrombin (Factor IIa).",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-051-d",
        "text": "Warfarin inhibits VKORC1 to block clotting factors; apixaban inhibits factor Xa",
        "is_correct": true
      },
      {
        "id": "pharm-sba-051-e",
        "text": "Warfarin directly inhibits factor Xa; apixaban inhibits thrombin directly",
        "is_correct": false
      },
      {
        "id": "pharm-sba-051-a",
        "text": "Warfarin binds circulating antithrombin III; apixaban activates protein C",
        "is_correct": false
      },
      {
        "id": "pharm-sba-051-b",
        "text": "Warfarin lyses existing fibrin thrombi; apixaban prevents platelet aggregation",
        "is_correct": false
      },
      {
        "id": "pharm-sba-051-c",
        "text": "Warfarin inhibits ADP P2Y12 receptors on platelets; apixaban inhibits VKORC1",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-052",
    "stem": "Why can administration of Warfarin without initial heparin bridging paradoxically trigger a transient pro-thrombotic state and skin necrosis?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "Protein C (anticoagulant) has a short half-life (~6 hours) and falls faster than prothrombin (t1/2 ~60 hours), creating a transient hypercoagulable state.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-052-a",
        "text": "Rapid early depletion of protein C and protein S with shorter half-lives",
        "is_correct": true
      },
      {
        "id": "pharm-sba-052-b",
        "text": "Direct cytotoxic damage mediated to cutaneous capillary endothelial cells",
        "is_correct": false
      },
      {
        "id": "pharm-sba-052-e",
        "text": "Immediate massive activation of circulating platelet aggregation pathways",
        "is_correct": false
      },
      {
        "id": "pharm-sba-052-d",
        "text": "Sudden release of tissue factor from damaged subcutaneous keratinocytes",
        "is_correct": false
      },
      {
        "id": "pharm-sba-052-c",
        "text": "Profound systemic hypercalcemia inducing generalized intravascular clotting",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-053",
    "stem": "Why do poor metabolizers of Cytochrome P450 2C19 or patients taking Omeprazole have reduced antiplatelet efficacy with Clopidogrel?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "Clopidogrel is a prodrug bioactivated by CYP2C19; CYP2C19 loss-of-function alleles or PPI inhibition (omeprazole) impair active metabolite formation.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-053-d",
        "text": "Clopidogrel is a prodrug requiring hepatic CYP2C19 oxidation for activation",
        "is_correct": true
      },
      {
        "id": "pharm-sba-053-a",
        "text": "CYP2C19 directly degrades active clopidogrel into inactive toxic compounds",
        "is_correct": false
      },
      {
        "id": "pharm-sba-053-b",
        "text": "Omeprazole binds clopidogrel molecules in the stomach, preventing absorption",
        "is_correct": false
      },
      {
        "id": "pharm-sba-053-e",
        "text": "CYP2C19 directly inhibits platelet ADP P2Y12 receptors without metabolism",
        "is_correct": false
      },
      {
        "id": "pharm-sba-053-c",
        "text": "Clopidogrel requires normal gastric acid secretion for intestinal activation",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-054",
    "stem": "What is the precise biochemical mechanism of tissue plasminogen activator in the emergency management of ischemic stroke and STEMI?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Cardiovascular Drugs",
    "programme": "both",
    "explanation": "Alteplase is a recombinant tPA that selectively activates fibrin-bound plasminogen into plasmin, enzymatic digestor of the fibrin mesh.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-054-e",
        "text": "Binds fibrin and converts trapped plasminogen into active plasmin for lysis",
        "is_correct": true
      },
      {
        "id": "pharm-sba-054-d",
        "text": "Directly activates circulating antithrombin III to inhibit thrombin and factor Xa",
        "is_correct": false
      },
      {
        "id": "pharm-sba-054-c",
        "text": "Irreversibly acetylates platelet cyclooxygenase-1 to stop thromboxane A2",
        "is_correct": false
      },
      {
        "id": "pharm-sba-054-b",
        "text": "Directly cleaves and blocks the glycoprotein IIb/IIIa surface receptor complex",
        "is_correct": false
      },
      {
        "id": "pharm-sba-054-a",
        "text": "Competitively inhibits vitamin K-dependent carboxylation of clotting proteins",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-055",
    "stem": "What is the bactericidal target of beta-lactam antibiotics (penicillins, cephalosporins, carbapenems)?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "Beta-lactams are structural analogs of D-Ala-D-Ala, acylating active-site serines of transpeptidases (PBPs), causing cell wall lysis.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-055-e",
        "text": "RNA polymerase inhibiting mRNA transcription",
        "is_correct": false
      },
      {
        "id": "pharm-sba-055-d",
        "text": "Dihydropteroate synthase inhibiting folic acid synthesis",
        "is_correct": false
      },
      {
        "id": "pharm-sba-055-c",
        "text": "DNA gyrase (topoisomerase II) preventing DNA replication",
        "is_correct": false
      },
      {
        "id": "pharm-sba-055-b",
        "text": "30S ribosomal subunit inhibiting protein translation",
        "is_correct": false
      },
      {
        "id": "pharm-sba-055-a",
        "text": "Penicillin-Binding Proteins",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-056",
    "stem": "Why is Clavulanic Acid or Tazobactam combined with Amoxicillin or Piperacillin?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "Clavulanate, sulbactam, and tazobactam inactivate class A beta-lactamases, restoring penicillin antimicrobial spectrum against resistant strains.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-056-c",
        "text": "They increase renal tubular reabsorption of penicillins",
        "is_correct": false
      },
      {
        "id": "pharm-sba-056-b",
        "text": "They stimulate bacterial autolysins directly",
        "is_correct": false
      },
      {
        "id": "pharm-sba-056-a",
        "text": "They are suicide inhibitors of bacterial beta-lactamase enzymes",
        "is_correct": true
      },
      {
        "id": "pharm-sba-056-e",
        "text": "They facilitate penetration across the intact blood-brain barrier",
        "is_correct": false
      },
      {
        "id": "pharm-sba-056-d",
        "text": "They prevent fungal superinfections in the gut",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-057",
    "stem": "What is the genetic and molecular mechanism conferring Methicillin resistance in Methicillin-Resistant Staphylococcus aureus (MRSA)?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "mecA encodes PBP2a, which has very low affinity for beta-lactams; MRSA is intrinsically resistant to all penicillins and cephalosporins (except ceftaroline).",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-057-d",
        "text": "Mutation in DNA gyrase conferring fluoroquinolone resistance",
        "is_correct": false
      },
      {
        "id": "pharm-sba-057-e",
        "text": "Thickened capsule preventing antibiotic entry",
        "is_correct": false
      },
      {
        "id": "pharm-sba-057-a",
        "text": "Acquisition of the mecA gene encoding an altered Penicillin-Binding Protein",
        "is_correct": true
      },
      {
        "id": "pharm-sba-057-b",
        "text": "Hyperproduction of TEM-1 plasmid beta-lactamase enzymes",
        "is_correct": false
      },
      {
        "id": "pharm-sba-057-c",
        "text": "Efflux pump over-expression pumping penicillins out of the cell",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-058",
    "stem": "Which mechanism describes the antibacterial action of Vancomycin and its characteristic infusion-related adverse reaction?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "Vancomycin binds D-Ala-D-Ala, sterically blocking transglycosylases; rapid IV infusion releases histamine causing Red Man syndrome (slow infusion to >1h).",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-058-d",
        "text": "Inhibits topoisomerase IV leading to spontaneous Achilles tendon rupture in elderly patients",
        "is_correct": false
      },
      {
        "id": "pharm-sba-058-a",
        "text": "Binds directly to the D-Ala-D-Ala terminus of peptidoglycan precursors",
        "is_correct": true
      },
      {
        "id": "pharm-sba-058-e",
        "text": "Inhibits fungal ergosterol synthesis leading to severe hypokalemia and metabolic acidosis",
        "is_correct": false
      },
      {
        "id": "pharm-sba-058-b",
        "text": "Inhibits transpeptidases directly and causes severe aplastic anemia during maintenance therapy",
        "is_correct": false
      },
      {
        "id": "pharm-sba-058-c",
        "text": "Inhibits 50S ribosomal subunits leading to irreversible gray baby syndrome in pediatric patients",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-059",
    "stem": "What are the two major dose-limiting toxicities associated with high trough concentrations of Gentamicin?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "Aminoglycosides accumulate in renal proximal tubules (nephrotoxicity, usually reversible) and endolymph (ototoxicity, frequently irreversible).",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-059-d",
        "text": "Severe peripheral neuropathy and acute necrotizing pancreatitis requiring surgical intervention",
        "is_correct": false
      },
      {
        "id": "pharm-sba-059-b",
        "text": "Hepatotoxicity and severe pulmonary fibrosis associated with long-term cumulative exposure",
        "is_correct": false
      },
      {
        "id": "pharm-sba-059-a",
        "text": "Nephrotoxicity and ototoxicity",
        "is_correct": true
      },
      {
        "id": "pharm-sba-059-c",
        "text": "Bone marrow aplasia and Coombs-positive hemolytic anemia requiring immediate blood transfusion",
        "is_correct": false
      },
      {
        "id": "pharm-sba-059-e",
        "text": "Hypothyroidism and blue-grey skin pigmentation secondary to drug deposition in dermal tissues",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-060",
    "stem": "Which ribosomal subunit do Macrolides bind to, and why does Erythromycin stimulate gastrointestinal motility?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "Macrolides bind 50S rRNA blocking translocation; erythromycin binds motilin receptors, stimulating migrating motor complexes (used as a prokinetic).",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-060-a",
        "text": "Binds to the 50S ribosomal subunit",
        "is_correct": true
      },
      {
        "id": "pharm-sba-060-d",
        "text": "Binds DNA topoisomerase and inhibits gastric gastrin release through vagal nerve blockade",
        "is_correct": false
      },
      {
        "id": "pharm-sba-060-b",
        "text": "Binds 30S ribosomal subunit and strongly stimulates central serotonin 5-HT3 receptors",
        "is_correct": false
      },
      {
        "id": "pharm-sba-060-c",
        "text": "Binds bacterial RNA polymerase and blocks peripheral muscarinic M3 receptors in the gut",
        "is_correct": false
      },
      {
        "id": "pharm-sba-060-e",
        "text": "Binds peptidoglycan monomers and directly stimulates pancreatic secretin receptors",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-061",
    "stem": "What bacterial enzymes do Fluoroquinolones inhibit, and what FDA black box musculoskeletal warning do they carry?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "Fluoroquinolones inhibit bacterial topoisomerases; can induce chondrotoxicity and tendon rupture (Achilles), especially in elderly and patients on steroids.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-061-a",
        "text": "Inhibit bacterial DNA gyrase and topoisomerase IV",
        "is_correct": true
      },
      {
        "id": "pharm-sba-061-e",
        "text": "Inhibit human RNA polymerase enzymes and increase risk of avascular femoral head necrosis",
        "is_correct": false
      },
      {
        "id": "pharm-sba-061-b",
        "text": "Inhibit 50S peptidyl transferase enzymes and carry a severe risk of rhabdomyolysis",
        "is_correct": false
      },
      {
        "id": "pharm-sba-061-d",
        "text": "Inhibit bacterial cell wall transpeptidase enzymes and carry a high risk of acute gout",
        "is_correct": false
      },
      {
        "id": "pharm-sba-061-c",
        "text": "Inhibit bacterial dihydrofolate reductase enzymes and carry a risk of osteonecrosis",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-062",
    "stem": "Why are Tetracyclines contraindicated in pregnant women and children under 8 years of age?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "Tetracyclines bind divalent cations (Ca2+), depositing in growing bones and developing dentition, producing permanent discoloration and enamel hypoplasia.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-062-b",
        "text": "They cause acute maternal and fetal liver rupture through mitochondrial toxicity pathways",
        "is_correct": false
      },
      {
        "id": "pharm-sba-062-a",
        "text": "They chelate calcium and deposit in developing bones and teeth",
        "is_correct": true
      },
      {
        "id": "pharm-sba-062-c",
        "text": "They trigger severe congenital sensorineural deafness via irreversible cochlear damage",
        "is_correct": false
      },
      {
        "id": "pharm-sba-062-d",
        "text": "They induce neonatal aplastic anemia in all exposed infants within the first week of life",
        "is_correct": false
      },
      {
        "id": "pharm-sba-062-e",
        "text": "They cause premature closure of the fetal ductus arteriosus through prostaglandin inhibition",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-063",
    "stem": "Why do neonates and premature infants develop fatal Gray Baby Syndrome when given Chloramphenicol?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "Neonates have immature glucuronidation (UGT2B7) and low GFR, accumulating chloramphenicol, which poisons mitochondrial ribosomes causing shock.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-063-e",
        "text": "Congenital absence of plasma pseudocholinesterase causes prolonged systemic neuromuscular blockade",
        "is_correct": false
      },
      {
        "id": "pharm-sba-063-c",
        "text": "Deficiency of glucose-6-phosphate dehydrogenase in erythrocytes triggers massive hemolysis",
        "is_correct": false
      },
      {
        "id": "pharm-sba-063-b",
        "text": "Immediate direct destruction of neonatal bone marrow stem cells leads to profound pancytopenia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-063-d",
        "text": "Inability of neonatal ribosomes to synthesize circulating albumin causes severe fluid overload",
        "is_correct": false
      },
      {
        "id": "pharm-sba-063-a",
        "text": "Deficiency of hepatic UDP-glucuronosyltransferase and immature renal clearance",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-064",
    "stem": "What is the antimicrobial spectrum of Metronidazole, and what unpleasant reaction occurs when ingested with alcohol?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "Metronidazole is reduced to toxic free radicals in anaerobes/protozoa; inhibits aldehyde dehydrogenase, causing a disulfiram ethanol reaction.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-064-a",
        "text": "Active against obligate anaerobes and protozoa",
        "is_correct": true
      },
      {
        "id": "pharm-sba-064-c",
        "text": "Active against all respiratory viral pathogens and causes acute drug-induced renal failure",
        "is_correct": false
      },
      {
        "id": "pharm-sba-064-e",
        "text": "Active against systemic fungal infections and causes severe symptomatic hypoglycaemia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-064-b",
        "text": "Active exclusively against aerobic Gram-positive bacilli and causes severe hyperthermia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-064-d",
        "text": "Active against atypical mycobacteria and causes severe drug-induced agranulocytosis",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-065",
    "stem": "What is the pharmacological rationale for combining Trimethoprim and Sulfamethoxazole?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "Sulfamethoxazole blocks dihydropteroate synthase; trimethoprim blocks dihydrofolate reductase; sequential inhibition yields bactericidal synergy.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-065-d",
        "text": "Sulfamethoxazole activates Trimethoprim in the bloodstream through rapid enzymatic cleavage",
        "is_correct": false
      },
      {
        "id": "pharm-sba-065-a",
        "text": "Synergistic sequential blockade of bacterial folate synthesis",
        "is_correct": true
      },
      {
        "id": "pharm-sba-065-b",
        "text": "Sulfamethoxazole opens cell wall pores to facilitate intracellular Trimethoprim entry",
        "is_correct": false
      },
      {
        "id": "pharm-sba-065-e",
        "text": "Trimethoprim protects Sulfamethoxazole from premature beta-lactamase enzymatic degradation",
        "is_correct": false
      },
      {
        "id": "pharm-sba-065-c",
        "text": "Trimethoprim prevents rapid renal tubular excretion of active Sulfamethoxazole molecules",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-066",
    "stem": "Which first-line anti-tuberculosis drug is correctly matched with its mechanism and characteristic adverse effect?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "Isoniazid inhibits mycolic acid synthesis and depletes pyridoxine (causing neuropathy); Rifampicin colors fluids orange; Ethambutol causes optic neuritis.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-066-c",
        "text": "Ethambutol inhibits RNA polymerase and causes orange-red discoloration of body fluids",
        "is_correct": false
      },
      {
        "id": "pharm-sba-066-a",
        "text": "Isoniazid inhibits mycolic acid synthesis",
        "is_correct": true
      },
      {
        "id": "pharm-sba-066-b",
        "text": "Rifampicin inhibits arabinosyl transferase and causes severe optic neuritis",
        "is_correct": false
      },
      {
        "id": "pharm-sba-066-e",
        "text": "Streptomycin inhibits bacterial cell wall synthesis and causes gout and hyperuricaemia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-066-d",
        "text": "Pyrazinamide inhibits folate synthesis and causes severe ototoxicity and vestibular ataxia",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-067",
    "stem": "A patient on quadruple therapy for pulmonary tuberculosis develops decreased visual acuity and loss of red-green color discrimination. Which drug is responsible?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "Ethambutol causes retrobulbar optic neuritis; patients must be educated to report decreased visual acuity or loss of red-green discrimination immediately.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-067-d",
        "text": "Pyrazinamide",
        "is_correct": false
      },
      {
        "id": "pharm-sba-067-c",
        "text": "Rifampicin",
        "is_correct": false
      },
      {
        "id": "pharm-sba-067-b",
        "text": "Isoniazid",
        "is_correct": false
      },
      {
        "id": "pharm-sba-067-a",
        "text": "Ethambutol",
        "is_correct": true
      },
      {
        "id": "pharm-sba-067-e",
        "text": "Pyridoxine",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-068",
    "stem": "What is the cellular target of Amphotericin B compared to Azole antifungals?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "Amphotericin B binds ergosterol directly, opening lethal ion pores; Azoles inhibit CYP51 (14-alpha-demethylase), depleting membrane ergosterol.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-068-e",
        "text": "Amphotericin B binds chitin while azoles directly destroy fungal ribosomes",
        "is_correct": false
      },
      {
        "id": "pharm-sba-068-d",
        "text": "Amphotericin B inhibits squalene epoxidase while azoles form cell wall pores",
        "is_correct": false
      },
      {
        "id": "pharm-sba-068-c",
        "text": "Amphotericin B inhibits fungal DNA replication while azoles inhibit fungal microtubules",
        "is_correct": false
      },
      {
        "id": "pharm-sba-068-b",
        "text": "Amphotericin B inhibits 14-alpha-demethylase while azoles bind beta-glucan synthase",
        "is_correct": false
      },
      {
        "id": "pharm-sba-068-a",
        "text": "Amphotericin B binds to fungal ergosterol; azoles inhibit 14-alpha-demethylase",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-069",
    "stem": "What is the fungal cell wall target of the Echinocandin class of antifungals?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "Echinocandins inhibit beta-(1,3)-D-glucan synthesis, unique to fungal cell walls, providing excellent activity against Candida and Aspergillus with low toxicity.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-069-d",
        "text": "Inhibition of fungal squalene epoxidase enzymes located in the cytoplasm",
        "is_correct": false
      },
      {
        "id": "pharm-sba-069-e",
        "text": "Blockade of fungal RNA polymerase transcription during active cell division",
        "is_correct": false
      },
      {
        "id": "pharm-sba-069-c",
        "text": "Direct binding to fungal ergosterol molecules embedded in the plasma membrane",
        "is_correct": false
      },
      {
        "id": "pharm-sba-069-b",
        "text": "Inhibition of fungal Cytochrome P450 enzymes located in the mitochondria",
        "is_correct": false
      },
      {
        "id": "pharm-sba-069-a",
        "text": "Inhibition of beta-(1,3)-D-glucan synthase",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-070",
    "stem": "Why does Acyclovir selectively kill Herpes Simplex Virus and Varicella Zoster Virus infected cells while sparing healthy host cells?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "Viral thymidine kinase monophosphorylates acyclovir ~200 times faster than host enzymes; cellular kinases complete phosphorylation to active acyclovir-triphosphate.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-070-e",
        "text": "Host cells lack all forms of intracellular DNA polymerase enzymes required for replication",
        "is_correct": false
      },
      {
        "id": "pharm-sba-070-c",
        "text": "Healthy host cells possess enzymes that rapidly degrade acyclovir into inert water and salts",
        "is_correct": false
      },
      {
        "id": "pharm-sba-070-a",
        "text": "It requires initial monophosphorylation by viral-specific thymidine kinase",
        "is_correct": true
      },
      {
        "id": "pharm-sba-070-d",
        "text": "It binds selectively to human cell membranes and actively repels viral entry",
        "is_correct": false
      },
      {
        "id": "pharm-sba-070-b",
        "text": "It can only penetrate into viral capsids through specific viral envelope pores",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-071",
    "stem": "Which antiretroviral medication belongs to the Integrase Strand Transfer Inhibitor class recommended as a core component of first-line antiretroviral therapy?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "Dolutegravir inhibits HIV integrase, preventing proviral DNA integration into the host genome; high genetic barrier to resistance and rapid viral suppression.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-071-b",
        "text": "Tenofovir and Emtricitabine",
        "is_correct": false
      },
      {
        "id": "pharm-sba-071-a",
        "text": "Dolutegravir",
        "is_correct": true
      },
      {
        "id": "pharm-sba-071-c",
        "text": "Efavirenz and Nevirapine",
        "is_correct": false
      },
      {
        "id": "pharm-sba-071-e",
        "text": "Maraviroc",
        "is_correct": false
      },
      {
        "id": "pharm-sba-071-d",
        "text": "Darunavir and Atazanavir",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-072",
    "stem": "What is the pharmacological rationale for combining an Artemisinin derivative with a long-acting partner antimalarial?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Antimicrobials",
    "programme": "both",
    "explanation": "ACT pairs a fast-acting artemisinin (rapid reduction in parasite load) with a slowly eliminated partner to mop up remaining parasites and prevent resistance.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-072-a",
        "text": "Rapid parasite biomass clearance by artemisinin and residual parasite eradication by the partner drug",
        "is_correct": true
      },
      {
        "id": "pharm-sba-072-b",
        "text": "Artemether protects lumefantrine from rapid renal elimination and hepatic breakdown",
        "is_correct": false
      },
      {
        "id": "pharm-sba-072-d",
        "text": "Artemether is exclusively active against dormant liver hypnozoites established by plasmodium",
        "is_correct": false
      },
      {
        "id": "pharm-sba-072-c",
        "text": "Lumefantrine is an inactive prodrug that requires artemether to function as an antimalarial",
        "is_correct": false
      },
      {
        "id": "pharm-sba-072-e",
        "text": "Lumefantrine acts as a potent antiemetic to prevent vomiting induced by artemisinin derivatives",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-073",
    "stem": "How do Benzodiazepines exert their sedative, anxiolytic, and anticonvulsant effects at the GABA-A receptor?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "Benzodiazepines increase chloride channel opening frequency; Barbiturates increase opening duration (more toxic in overdose, no ceiling effect).",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-073-a",
        "text": "Increase the frequency of chloride channel opening in the presence of GABA",
        "is_correct": true
      },
      {
        "id": "pharm-sba-073-b",
        "text": "Direct agonists that open the chloride channel in the complete absence of GABA",
        "is_correct": false
      },
      {
        "id": "pharm-sba-073-c",
        "text": "Increase the duration of channel opening through direct barbiturate-like binding sites",
        "is_correct": false
      },
      {
        "id": "pharm-sba-073-d",
        "text": "Competitive antagonists of the excitatory NMDA glutamate receptor complex",
        "is_correct": false
      },
      {
        "id": "pharm-sba-073-e",
        "text": "Direct inhibitors of voltage-gated sodium channels located on inhibitory interneurons",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-074",
    "stem": "What is the specific competitive antagonist used to reverse central nervous system depression in acute Benzodiazepine overdose?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "Flumazenil reverses benzodiazepine sedation; must be used cautiously in dependent patients to avoid precipitating acute withdrawal seizures.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-074-a",
        "text": "Flumazenil",
        "is_correct": true
      },
      {
        "id": "pharm-sba-074-b",
        "text": "Naloxone",
        "is_correct": false
      },
      {
        "id": "pharm-sba-074-c",
        "text": "N-acetylcysteine",
        "is_correct": false
      },
      {
        "id": "pharm-sba-074-e",
        "text": "Physostigmine",
        "is_correct": false
      },
      {
        "id": "pharm-sba-074-d",
        "text": "Atropine sulfate",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-075",
    "stem": "What is the mechanism of action of SSRIs, and what is the typical therapeutic lag before clinical antidepressant onset?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "SSRIs block SERT, increasing synaptic 5-HT; therapeutic benefit takes 2-4 weeks due to desensitization of 5-HT1A autoreceptors and BDNF expression.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-075-d",
        "text": "Selective inhibition of dopamine reuptake transporter with immediate clinical symptom onset",
        "is_correct": false
      },
      {
        "id": "pharm-sba-075-e",
        "text": "Blockade of vesicular monoamine transporter-2 leading to rapid depletion of monoamines",
        "is_correct": false
      },
      {
        "id": "pharm-sba-075-a",
        "text": "Selectively inhibit the presynaptic serotonin transporter",
        "is_correct": true
      },
      {
        "id": "pharm-sba-075-b",
        "text": "Direct agonist at postsynaptic 5-HT1A receptors with instantaneous onset within 30 minutes",
        "is_correct": false
      },
      {
        "id": "pharm-sba-075-c",
        "text": "Irreversible inhibition of monoamine oxidase-A requiring at least 6 months for initial onset",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-076",
    "stem": "A patient taking Sertraline and Tramadol presents with agitation, hyperthermia, profuse diaphoresis, hyperreflexia, and inducible ocular and ankle clonus. What is the diagnosis and management?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "Serotonin toxicity is characterized by neuromuscular excitation (clonus, hyperreflexia), autonomic instability, and altered mental status (Hunter criteria).",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-076-c",
        "text": "Anticholinergic toxicity treated with Physostigmine and supportive cooling measures",
        "is_correct": false
      },
      {
        "id": "pharm-sba-076-d",
        "text": "Malignant Hyperthermia treated with Dantrolene sodium alone and aggressive hydration",
        "is_correct": false
      },
      {
        "id": "pharm-sba-076-e",
        "text": "Opioid withdrawal treated with Methadone maintenance and symptomatic antiemetics",
        "is_correct": false
      },
      {
        "id": "pharm-sba-076-b",
        "text": "Neuroleptic malignant syndrome treated with Bromocriptine and Dantrolene combination",
        "is_correct": false
      },
      {
        "id": "pharm-sba-076-a",
        "text": "Serotonin syndrome treated by discontinuing serotonergic agents and administering cyproheptadine",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-077",
    "stem": "In acute overdose of Tricyclic Antidepressants, what is the primary cause of fatal cardiac arrhythmias and widened QRS complexes on ECG?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "TCAs block cardiac sodium channels, slowing phase 0 depolarization and widening QRS (>100 ms); IV Sodium Bicarbonate overcomes blockade by raising pH and Na+.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-077-e",
        "text": "Stimulation of potassium efflux channels treated successfully with intravenous amiodarone infusion",
        "is_correct": false
      },
      {
        "id": "pharm-sba-077-d",
        "text": "Blockade of muscarinic receptors treated effectively with high-dose intravenous atropine",
        "is_correct": false
      },
      {
        "id": "pharm-sba-077-b",
        "text": "Blockade of L-type calcium channels treated effectively with intravenous calcium chloride",
        "is_correct": false
      },
      {
        "id": "pharm-sba-077-c",
        "text": "Massive direct stimulation of cardiac beta-1 receptors treated with intravenous propranolol",
        "is_correct": false
      },
      {
        "id": "pharm-sba-077-a",
        "text": "Blockade of cardiac fast voltage-gated sodium channels",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-078",
    "stem": "What pharmacological receptor mechanism distinguishes Second-Generation Antipsychotics from First-Generation agents?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "Atypical antipsychotics combine 5-HT2A and D2 antagonism, reducing extrapyramidal side effects and hyperprolactinemia compared to typical high-potency D2 blockers.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-078-a",
        "text": "Combined potent Serotonin 5-HT2A and moderate D2 antagonism",
        "is_correct": true
      },
      {
        "id": "pharm-sba-078-b",
        "text": "Pure D2 receptor agonism with zero effect on serotonin receptors",
        "is_correct": false
      },
      {
        "id": "pharm-sba-078-c",
        "text": "Direct permanent destruction of striatal dopaminergic projection tracts",
        "is_correct": false
      },
      {
        "id": "pharm-sba-078-d",
        "text": "Exclusive and irreversible inhibition of central monoamine oxidase-B",
        "is_correct": false
      },
      {
        "id": "pharm-sba-078-e",
        "text": "Pure GABA-A receptor allosteric agonism across all cortical circuits",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-079",
    "stem": "A 22-year-old male develops painful involuntary spasm of the neck muscles and oculogyric crisis 24 hours after receiving intramuscular Haloperidol. What is the appropriate treatment?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "Acute dystonic reactions result from sudden dopamine D2 blockade tipping striatal dopamine/ACh balance; anticholinergics (procyclidine) rapidly restore balance.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-079-d",
        "text": "Administer intravenous sodium bicarbonate and monitor closely",
        "is_correct": false
      },
      {
        "id": "pharm-sba-079-b",
        "text": "Increase the haloperidol dose immediately to suppress the spasm",
        "is_correct": false
      },
      {
        "id": "pharm-sba-079-e",
        "text": "Perform immediate electroconvulsive therapy under general anesthesia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-079-a",
        "text": "Administer an intravenous or intramuscular anticholinergic agent",
        "is_correct": true
      },
      {
        "id": "pharm-sba-079-c",
        "text": "Administer high-dose oral bromocriptine to stimulate dopamine receptors",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-080",
    "stem": "A patient on high-dose Haloperidol develops severe 'lead-pipe' muscle rigidity, hyperthermia, autonomic instability, altered consciousness, and elevated CK. What is the treatment?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "NMS is a life-threatening idiosyncratic reaction to dopamine D2 blockade featuring lead-pipe rigidity, hyperthermia, and rhabdomyolysis; treated with bromocriptine/dantrolene.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-080-c",
        "text": "Administer oral cyproheptadine for suspected serotonin excess",
        "is_correct": false
      },
      {
        "id": "pharm-sba-080-b",
        "text": "Administer high-dose intramuscular haloperidol to regain control",
        "is_correct": false
      },
      {
        "id": "pharm-sba-080-d",
        "text": "Administer oral fluoxetine and paracetamol for fever reduction",
        "is_correct": false
      },
      {
        "id": "pharm-sba-080-e",
        "text": "Wait for seven days for spontaneous resolution of symptoms",
        "is_correct": false
      },
      {
        "id": "pharm-sba-080-a",
        "text": "Stop antipsychotic, provide supportive cooling, and administer dantrolene",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-081",
    "stem": "What unique therapeutic role does Clozapine hold in schizophrenia, and which life-threatening adverse effect mandates regular blood count monitoring?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "Clozapine is the only proven agent for treatment-resistant schizophrenia, but carries ~1% risk of agranulocytosis, requiring strict ANC registry monitoring.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-081-d",
        "text": "Treatment for unipolar depression; severe polycythemia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-081-e",
        "text": "Treatment for treatment-resistant insomnia; severe hemolytic jaundice",
        "is_correct": false
      },
      {
        "id": "pharm-sba-081-c",
        "text": "Therapy for acute bipolar mania; irreversible thrombocytosis",
        "is_correct": false
      },
      {
        "id": "pharm-sba-081-b",
        "text": "First-line agent for simple mild anxiety; severe aplastic anemia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-081-a",
        "text": "Gold-standard for resistant schizophrenia; agranulocytosis",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-082",
    "stem": "A bipolar patient taking Lithium is prescribed a thiazide diuretic for hypertension and develops coarse tremor, ataxia, confusion, and vomiting. What is the mechanism of toxicity?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "Lithium is handled like sodium by the proximal tubule; volume depletion or thiazides/NSAIDs/ACEi enhance proximal reabsorption, precipitating lithium toxicity.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-082-d",
        "text": "Thiazides inhibit blood-brain barrier transport mechanisms of lithium",
        "is_correct": false
      },
      {
        "id": "pharm-sba-082-b",
        "text": "Thiazides directly displace lithium from circulating plasma albumin binding sites",
        "is_correct": false
      },
      {
        "id": "pharm-sba-082-a",
        "text": "Sodium depletion stimulates compensatory proximal tubular lithium reabsorption",
        "is_correct": true
      },
      {
        "id": "pharm-sba-082-c",
        "text": "Thiazides stimulate hepatic cytochrome CYP3A4 metabolism of lithium",
        "is_correct": false
      },
      {
        "id": "pharm-sba-082-e",
        "text": "Lithium directly binds and destroys thiazide molecules in the nephron",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-083",
    "stem": "What is the primary cellular mechanism of action of classic antiepileptic drugs such as Carbamazepine and Lamotrigine?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "Carbamazepine and lamotrigine bind preferentially to inactivated Na+ channels, prolonging recovery and selectively blunting rapid repetitive epileptic firing.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-083-d",
        "text": "Inhibition of glutamate storage in presynaptic neuronal vesicles",
        "is_correct": false
      },
      {
        "id": "pharm-sba-083-c",
        "text": "Direct activation of central inhibitory gamma-aminobutyric acid receptors",
        "is_correct": false
      },
      {
        "id": "pharm-sba-083-e",
        "text": "Direct opening of neuronal potassium leak channels across the membrane",
        "is_correct": false
      },
      {
        "id": "pharm-sba-083-b",
        "text": "Blockade of low-threshold T-type calcium channels in the thalamus",
        "is_correct": false
      },
      {
        "id": "pharm-sba-083-a",
        "text": "Prolongation of inactivated state of voltage-gated sodium channels",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-084",
    "stem": "What major congenital structural malformation is associated with maternal exposure to Sodium Valproate during the first trimester of pregnancy?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "Valproate is strongly teratogenic, causing a 10-fold increase in neural tube defects and neurodevelopmental delay; contraindicated in women of childbearing potential.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-084-a",
        "text": "Neural tube defects including spina bifida",
        "is_correct": true
      },
      {
        "id": "pharm-sba-084-b",
        "text": "Transposition of the great cardiac arteries exclusively",
        "is_correct": false
      },
      {
        "id": "pharm-sba-084-d",
        "text": "Agenesis of the corpus callosum with severe limb reduction",
        "is_correct": false
      },
      {
        "id": "pharm-sba-084-e",
        "text": "Severe generalized cystic fibrosis in all exposed fetuses",
        "is_correct": false
      },
      {
        "id": "pharm-sba-084-c",
        "text": "Congenital cataracts and bilateral sensorineural deafness",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-085",
    "stem": "At which G-protein coupled receptor do full opioid agonists act to produce analgesia, respiratory depression, and euphoria?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "Mu opioid receptor activation inhibits adenylyl cyclase (Gi), closes presynaptic Ca2+ channels (reducing glutamate/Substance P release), and hyperpolarizes postsynaptic neurons via K+ efflux.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-085-b",
        "text": "Kappa opioid receptors located throughout the central nervous system",
        "is_correct": false
      },
      {
        "id": "pharm-sba-085-d",
        "text": "NMDA glutamate receptors located on postsynaptic neuronal membranes",
        "is_correct": false
      },
      {
        "id": "pharm-sba-085-e",
        "text": "Alpha-2 adrenergic receptors located in the locus coeruleus",
        "is_correct": false
      },
      {
        "id": "pharm-sba-085-a",
        "text": "Mu opioid receptors coupled to inhibitory G-proteins",
        "is_correct": true
      },
      {
        "id": "pharm-sba-085-c",
        "text": "Delta opioid receptors located within the limbic pain pathways",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-086",
    "stem": "A patient presents comatose with pinpoint pupils and a respiratory rate of 4 breaths/minute following an overdose. What is the specific competitive antidote?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "The classic opioid toxidrome is coma, respiratory depression, and pinpoint pupils; Naloxone rapidly reverses respiratory arrest.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-086-e",
        "text": "Intravenous sodium bicarbonate acting as a cardiac membrane stabilizer",
        "is_correct": false
      },
      {
        "id": "pharm-sba-086-a",
        "text": "Intravenous naloxone",
        "is_correct": true
      },
      {
        "id": "pharm-sba-086-d",
        "text": "Oral N-acetylcysteine acting as a direct hepatic glutathione donor",
        "is_correct": false
      },
      {
        "id": "pharm-sba-086-c",
        "text": "Intramuscular neostigmine acting as a peripheral anticholinesterase",
        "is_correct": false
      },
      {
        "id": "pharm-sba-086-b",
        "text": "Intravenous flumazenil acting as a specific competitive receptor antagonist",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-087",
    "stem": "Why is Levodopa always co-administered with a peripheral Dopa-Decarboxylase Inhibitor such as Carbidopa?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "Levodopa crosses the BBB via amino acid transporters; carbidopa blocks peripheral conversion, increasing brain bioavailability from 1% to 10% and mitigating nausea/tachycardia.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-087-d",
        "text": "Carbidopa prevents monoamine oxidase-B from destroying dopamine in the brain",
        "is_correct": false
      },
      {
        "id": "pharm-sba-087-b",
        "text": "Carbidopa accelerates hepatic clearance of circulating dopamine metabolites",
        "is_correct": false
      },
      {
        "id": "pharm-sba-087-a",
        "text": "It prevents peripheral conversion of levodopa to dopamine",
        "is_correct": true
      },
      {
        "id": "pharm-sba-087-e",
        "text": "Carbidopa acts as a powerful central dopaminergic receptor agonist drug",
        "is_correct": false
      },
      {
        "id": "pharm-sba-087-c",
        "text": "Carbidopa directly binds and stimulates striatal dopamine D2 receptors",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-088",
    "stem": "What is the pharmacological role of Catechol-O-Methyltransferase inhibitors in managing Parkinson's disease with motor fluctuations?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "Entacapone prevents peripheral conversion of levodopa to 3-OMD, prolonging on-time and decreasing wearing-off fluctuations in advanced Parkinson's.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-088-a",
        "text": "Inhibits peripheral levodopa metabolism to extend its plasma half-life",
        "is_correct": true
      },
      {
        "id": "pharm-sba-088-b",
        "text": "Directly stimulates central dopamine D2 receptors located in the caudate nucleus",
        "is_correct": false
      },
      {
        "id": "pharm-sba-088-c",
        "text": "Inhibits central acetylcholinesterase enzymes located throughout the cerebral cortex",
        "is_correct": false
      },
      {
        "id": "pharm-sba-088-d",
        "text": "Blocks central NMDA glutamate receptors to prevent neurotoxic excitotoxicity",
        "is_correct": false
      },
      {
        "id": "pharm-sba-088-e",
        "text": "Reverses abnormal striatal Lewy body alpha-synuclein protein aggregation",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-089",
    "stem": "What is the precise electrophysiological mechanism of action of local anaesthetics?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "Local anesthetics enter axons in uncharged form, become protonated, and plug open/inactivated voltage-gated Na+ channels from the intracellular side.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-089-a",
        "text": "Block voltage-gated sodium channels from inside the axonal membrane",
        "is_correct": true
      },
      {
        "id": "pharm-sba-089-b",
        "text": "Open potassium leak channels causing permanent neuronal hyperpolarization",
        "is_correct": false
      },
      {
        "id": "pharm-sba-089-d",
        "text": "Inhibit acetylcholine synthesis within sensory nerve supporting Schwann cells",
        "is_correct": false
      },
      {
        "id": "pharm-sba-089-e",
        "text": "Block presynaptic calcium channels exclusively in somatic motor neurons",
        "is_correct": false
      },
      {
        "id": "pharm-sba-089-c",
        "text": "Directly destroy the lipid myelin sheath surrounding sensory nerve fibers",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-090",
    "stem": "In inhalation general anaesthesia, what is the definition and significance of Minimum Alveolar Concentration?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "CNS Pharmacology",
    "programme": "both",
    "explanation": "MAC is the standard measure of inhalational anesthetic potency; 1.2-1.3 MAC prevents movement in 95% of patients; lower MAC indicates higher oil:gas solubility and higher potency.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-090-a",
        "text": "Concentration preventing movement in 50% of patients",
        "is_correct": true
      },
      {
        "id": "pharm-sba-090-d",
        "text": "The rate of hepatic metabolism of the inhaled anesthetic gas per hour",
        "is_correct": false
      },
      {
        "id": "pharm-sba-090-b",
        "text": "The maximum concentration that can be safely breathed without cardiac arrest",
        "is_correct": false
      },
      {
        "id": "pharm-sba-090-c",
        "text": "The concentration that causes complete and permanent memory loss in patients",
        "is_correct": false
      },
      {
        "id": "pharm-sba-090-e",
        "text": "The concentration required to induce complete peripheral muscle relaxation",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-091",
    "stem": "What is the fundamental enzyme target of Non-Steroidal Anti-inflammatory Drugs, and what mediates their anti-inflammatory versus ulcerogenic effects?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "Constitutive COX-1 generates cytoprotective mucosal prostaglandins (PGE2, PGI2); inducible COX-2 generates inflammatory prostaglandins at sites of tissue injury.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-091-a",
        "text": "Cyclooxygenase inhibition; anti-inflammatory via COX-2 and ulcers via COX-1",
        "is_correct": true
      },
      {
        "id": "pharm-sba-091-e",
        "text": "Direct inhibition of gastric mucosal proton pump H+/K+-ATPase",
        "is_correct": false
      },
      {
        "id": "pharm-sba-091-b",
        "text": "Inhibition of 5-lipoxygenase; anti-inflammatory via leukotrienes and ulcers via thromboxane",
        "is_correct": false
      },
      {
        "id": "pharm-sba-091-d",
        "text": "Competitive blockade of histamine H2 receptors located in the stomach lining",
        "is_correct": false
      },
      {
        "id": "pharm-sba-091-c",
        "text": "Inhibition of cellular phospholipase A2; anti-inflammatory via arachidonate depletion",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-092",
    "stem": "Why do selective COX-2 inhibitors carry an increased risk of myocardial infarction and thrombotic cardiovascular events?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "COX-2 in endothelium synthesizes anti-thrombotic PGI2; platelet COX-1 synthesizes pro-thrombotic TXA2; selective COX-2 inhibition tips balance toward thrombosis.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-092-a",
        "text": "They suppress prostacyclin while leaving platelet thromboxane unopposed",
        "is_correct": true
      },
      {
        "id": "pharm-sba-092-b",
        "text": "They directly bind and rupture vulnerable coronary atherosclerotic plaques",
        "is_correct": false
      },
      {
        "id": "pharm-sba-092-e",
        "text": "They cause severe coronary vasospasm through abnormal muscarinic receptor activation",
        "is_correct": false
      },
      {
        "id": "pharm-sba-092-c",
        "text": "They stimulate massive systemic release of tissue plasminogen activator inhibitor",
        "is_correct": false
      },
      {
        "id": "pharm-sba-092-d",
        "text": "They permanently inactivate all endothelial nitric oxide synthases in the heart",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-093",
    "stem": "How does low-dose aspirin exert its permanent antiplatelet effect for the lifespan of the circulating platelet?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "Platelets lack nuclei and cannot resynthesize COX-1; a single dose of aspirin irreversibly inactivates COX-1 for the remainder of the platelet's 7-10 day lifespan.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-093-c",
        "text": "Irreversible blockade of the glycoprotein IIb/IIIa receptor complex on platelets",
        "is_correct": false
      },
      {
        "id": "pharm-sba-093-e",
        "text": "Direct proteolytic degradation of circulating plasma fibrinogen molecules",
        "is_correct": false
      },
      {
        "id": "pharm-sba-093-a",
        "text": "Irreversible acetylation of platelet cyclooxygenase-1 serine residue",
        "is_correct": true
      },
      {
        "id": "pharm-sba-093-b",
        "text": "Reversible competitive inhibition of the adenosine diphosphate P2Y12 receptor",
        "is_correct": false
      },
      {
        "id": "pharm-sba-093-d",
        "text": "Stimulation of protective prostacyclin synthesis in vascular endothelial cells",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-094",
    "stem": "What is the molecular mechanism by which glucocorticoids exert their profound anti-inflammatory and immunosuppressive actions?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "Steroid-receptor complexes transrepress NF-kB (shutting down IL-1, IL-6, TNF) and upregulate annexin A1 (lipocortin), which inhibits Phospholipase A2.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-094-d",
        "text": "Stimulate the rapid synthesis of arachidonic acid from membrane phospholipids",
        "is_correct": false
      },
      {
        "id": "pharm-sba-094-a",
        "text": "Transrepress pro-inflammatory transcription factors and induce lipocortin-1",
        "is_correct": true
      },
      {
        "id": "pharm-sba-094-c",
        "text": "Inhibit voltage-gated calcium channels located on the surface of T-lymphocytes",
        "is_correct": false
      },
      {
        "id": "pharm-sba-094-e",
        "text": "Permanently destroy circulating CD4+ helper T-cells within one hour of dosing",
        "is_correct": false
      },
      {
        "id": "pharm-sba-094-b",
        "text": "Directly bind and neutralize circulating pro-inflammatory cytokines in blood",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-095",
    "stem": "Why must systemic corticosteroid therapy taken for more than three weeks never be abruptly discontinued?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "Chronic steroid therapy suppresses CRH and ACTH, causing adrenocortical atrophy; gradual tapering allows the dormant adrenal cortex time to recover endogenous cortisol synthesis.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-095-d",
        "text": "Abrupt withdrawal permanently paralyzes the smooth muscle of the gastrointestinal tract",
        "is_correct": false
      },
      {
        "id": "pharm-sba-095-e",
        "text": "Abrupt withdrawal causes spontaneous and catastrophic rupture of the splenic capsule",
        "is_correct": false
      },
      {
        "id": "pharm-sba-095-a",
        "text": "It suppresses the hypothalamic-pituitary-adrenal axis",
        "is_correct": true
      },
      {
        "id": "pharm-sba-095-c",
        "text": "Abrupt withdrawal triggers massive immediate osteoporosis within twenty-four hours",
        "is_correct": false
      },
      {
        "id": "pharm-sba-095-b",
        "text": "Abrupt withdrawal causes immediate and irreversible toxic liver failure",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-096",
    "stem": "What is the mechanism of low-dose weekly methotrexate as the anchor conventional synthetic disease-modifying antirheumatic drug in rheumatoid arthritis?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "At low weekly doses in RA, methotrexate's anti-inflammatory action is mediated by AICAR inhibition and extracellular adenosine release (co-prescribed with folic acid).",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-096-a",
        "text": "Inhibition of enzymes leading to extracellular adenosine accumulation",
        "is_correct": true
      },
      {
        "id": "pharm-sba-096-b",
        "text": "Direct competitive blockade of tumor necrosis factor-alpha cell surface receptors",
        "is_correct": false
      },
      {
        "id": "pharm-sba-096-e",
        "text": "Direct inhibition of cyclooxygenase-1 enzymes located within synovial joint spaces",
        "is_correct": false
      },
      {
        "id": "pharm-sba-096-c",
        "text": "Complete and permanent ablation of bone marrow B-lymphocyte precursor cells",
        "is_correct": false
      },
      {
        "id": "pharm-sba-096-d",
        "text": "Inhibition of bacterial protein synthesis within the gastrointestinal microbiome",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-097",
    "stem": "Which of the following biological agents is a monoclonal antibody that binds and neutralizes both soluble and transmembrane tumour necrosis factor-alpha?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "Infliximab and adalimumab are monoclonal antibodies neutralizing TNF-alpha, transforming the management of severe RA, ankylosing spondylitis, and IBD.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-097-e",
        "text": "Abatacept acting as a fusion protein blocking T-cell co-stimulation pathways",
        "is_correct": false
      },
      {
        "id": "pharm-sba-097-c",
        "text": "Tocilizumab acting by targeting and blocking the interleukin-6 receptor",
        "is_correct": false
      },
      {
        "id": "pharm-sba-097-d",
        "text": "Anakinra acting as a recombinant interleukin-1 receptor antagonist protein",
        "is_correct": false
      },
      {
        "id": "pharm-sba-097-b",
        "text": "Rituximab acting by targeting the CD20 cell surface antigen on B-cells",
        "is_correct": false
      },
      {
        "id": "pharm-sba-097-a",
        "text": "Infliximab",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-098",
    "stem": "Why must all patients undergo screening for latent tuberculosis prior to initiating anti-TNF therapy?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "TNF-alpha maintains tuberculous granuloma architecture; anti-TNF agents trigger granuloma breakdown, risking disseminated miliary TB or tuberculous meningitis.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-098-d",
        "text": "Anti-TNF agents cause severe hypersensitivity reactions in the presence of BCG vaccination histories and prior exposure",
        "is_correct": false
      },
      {
        "id": "pharm-sba-098-a",
        "text": "TNF-alpha is critical for granuloma integrity and its blockade causes reactivation of dormant mycobacteria",
        "is_correct": true
      },
      {
        "id": "pharm-sba-098-b",
        "text": "Anti-TNF agents directly stimulate the intracellular replication and rapid growth of Mycobacterium tuberculosis organisms",
        "is_correct": false
      },
      {
        "id": "pharm-sba-098-e",
        "text": "Anti-TNF agents are chemically synthesized directly from live tuberculosis cultures used in commercial pharmaceutical production",
        "is_correct": false
      },
      {
        "id": "pharm-sba-098-c",
        "text": "Anti-TNF agents neutralize all circulating antituberculous antibodies required for the suppression of latent infection reservoirs",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-099",
    "stem": "What is the molecular target and mechanism of rituximab in autoimmune disorders and B-cell lymphomas?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "Rituximab targets CD20 on pre-B and mature B-cells (sparing plasma cells which lack CD20), eliminating pathogenic antibody-producing B-cell clones.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-099-b",
        "text": "Targeting the CD3 complex on T-lymphocytes causing rapid T-cell apoptosis and profound peripheral immunosuppression",
        "is_correct": false
      },
      {
        "id": "pharm-sba-099-a",
        "text": "Chimeric monoclonal antibody targeting the CD20 antigen on mature B-lymphocytes",
        "is_correct": true
      },
      {
        "id": "pharm-sba-099-c",
        "text": "Targeting the CD4 coreceptor preventing viral attachment and subsequent host cell entry during active infection",
        "is_correct": false
      },
      {
        "id": "pharm-sba-099-e",
        "text": "Targeting the HER2/neu epidermal growth factor receptor to inhibit downstream signaling pathways in malignant cells",
        "is_correct": false
      },
      {
        "id": "pharm-sba-099-d",
        "text": "Targeting the CD117 (c-KIT) tyrosine kinase receptor to downregulate aberrant cellular proliferation in stromal tissues",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-100",
    "stem": "How does colchicine relieve pain and inflammation in acute gouty arthritis?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "Colchicine arrests microtubule assembly, preventing neutrophils from migrating into joints and phagocytosing urate crystals, aborting the gout flare.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-100-e",
        "text": "Directly antagonizes peripheral opioid receptors located within the affected synovial joints to reduce local pain signaling",
        "is_correct": false
      },
      {
        "id": "pharm-sba-100-d",
        "text": "Inhibits xanthine oxidase enzymes throughout the body, effectively blocking the hepatic synthesis of uric acid crystals",
        "is_correct": false
      },
      {
        "id": "pharm-sba-100-c",
        "text": "Inhibits renal tubular reabsorption of uric acid to produce a profound uricosuric action and lower serum concentrations",
        "is_correct": false
      },
      {
        "id": "pharm-sba-100-b",
        "text": "Directly dissolves monosodium urate crystals accumulated within the synovial fluid of the inflamed articular cavity",
        "is_correct": false
      },
      {
        "id": "pharm-sba-100-a",
        "text": "Binds tubulin and prevents microtubule polymerization",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-101",
    "stem": "What is the enzymatic target of allopurinol and febuxostat in the long-term management of hyperuricaemia?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "Allopurinol (purine analog) and Febuxostat (non-purine) inhibit xanthine oxidase, lowering serum urate below the saturation threshold (<360 umol/L).",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-101-d",
        "text": "Inhibition of purine biosynthesis pathways occurring within rapidly dividing bone marrow and lymphoid progenitor cells",
        "is_correct": false
      },
      {
        "id": "pharm-sba-101-a",
        "text": "Inhibition of xanthine oxidase",
        "is_correct": true
      },
      {
        "id": "pharm-sba-101-e",
        "text": "Direct stimulation of intestinal uric acid excretion pathways to reduce the total systemic body burden of urate",
        "is_correct": false
      },
      {
        "id": "pharm-sba-101-b",
        "text": "Inhibition of specific renal URAT1 uric acid transporters located along the apical membrane of proximal tubular cells",
        "is_correct": false
      },
      {
        "id": "pharm-sba-101-c",
        "text": "Enzymatic degradation of circulating uric acid into soluble allantoin via the exogenous administration of rasburicase",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-102",
    "stem": "In patients of Han Chinese, Korean, or Thai descent, screening for which genetic allele is recommended before prescribing Allopurinol to prevent fatal Stevens-Johnson syndrome?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "HLA-B*58:01 strongly predisposes to Severe Cutaneous Adverse Reactions (SCAR, SJS/TEN) with allopurinol; screening is recommended in high-risk populations.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-102-e",
        "text": "HLA-DQ2/DQ8 allele",
        "is_correct": false
      },
      {
        "id": "pharm-sba-102-d",
        "text": "HLA-B*57:01 allele (screened prior to Abacavir)",
        "is_correct": false
      },
      {
        "id": "pharm-sba-102-a",
        "text": "HLA-B*58:01 allele",
        "is_correct": true
      },
      {
        "id": "pharm-sba-102-b",
        "text": "HLA-B*27 allele",
        "is_correct": false
      },
      {
        "id": "pharm-sba-102-c",
        "text": "HLA-DR4 allele",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-103",
    "stem": "How does probenecid lower serum uric acid in chronic gout, and why is adequate fluid intake mandatory?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "Probenecid is a uricosuric drug inhibiting URAT1 in proximal tubules; increased urinary urate concentration risks nephrolithiasis unless well hydrated.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-103-b",
        "text": "Inhibits hepatic xanthine oxidase while high fluid intake significantly accelerates the overall metabolic clearance rates",
        "is_correct": false
      },
      {
        "id": "pharm-sba-103-c",
        "text": "Stimulates renal calcium excretion while aggressive fluid replacement successfully prevents dangerous systemic hypocalcaemia",
        "is_correct": false
      },
      {
        "id": "pharm-sba-103-a",
        "text": "Inhibits URAT1 transporters in the proximal tubule",
        "is_correct": true
      },
      {
        "id": "pharm-sba-103-e",
        "text": "Directly binds circulating uric acid molecules in the bloodstream, allowing high fluid intake to flush them rapidly",
        "is_correct": false
      },
      {
        "id": "pharm-sba-103-d",
        "text": "Inhibits intestinal purine absorption while increased fluid consumption improves the overall systemic drug bioavailability",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-104",
    "stem": "What is the biochemical mechanism of severe hepatocellular necrosis following toxic paracetamol overdose?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "Toxic paracetamol doses saturate glucuronidation; CYP2E1 forms NAPQI; when glutathione drops <30%, NAPQI binds hepatocellular proteins causing centrilobular necrosis.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-104-e",
        "text": "Direct inhibition of mitochondrial oxidative phosphorylation enzymes located within skeletal muscle and hepatic tissues",
        "is_correct": false
      },
      {
        "id": "pharm-sba-104-a",
        "text": "Saturation of normal pathways shunts metabolism to CYP2E1",
        "is_correct": true
      },
      {
        "id": "pharm-sba-104-c",
        "text": "Immediate and massive inhibition of renal cyclooxygenase enzymes leading to acute tubular injury and secondary failure",
        "is_correct": false
      },
      {
        "id": "pharm-sba-104-b",
        "text": "Direct chemical acid burn applied to the gastric mucosa causing extensive tissue destruction and subsequent perforation",
        "is_correct": false
      },
      {
        "id": "pharm-sba-104-d",
        "text": "Metabolism of paracetamol into concentrated hydrochloric acid within the biliary tree causing chemical cholangitis",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-105",
    "stem": "What is the mechanism of N-acetylcysteine as the specific antidote for acute paracetamol overdose?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "NAC replenishes intracellular glutathione stores and directly conjugates with NAPQI, preventing fatal hepatic necrosis when given within 8-10 hours.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-105-a",
        "text": "Acts as a sulfhydryl donor and glutathione precursor",
        "is_correct": true
      },
      {
        "id": "pharm-sba-105-b",
        "text": "Competitively inhibits cytochrome P450 2E1 enzymes in hepatocytes to completely stop all downstream hepatic drug metabolism",
        "is_correct": false
      },
      {
        "id": "pharm-sba-105-c",
        "text": "Directly binds and neutralizes unmetabolized paracetamol molecules remaining inside the lumen of the upper gastrointestinal tract",
        "is_correct": false
      },
      {
        "id": "pharm-sba-105-d",
        "text": "Stimulates active renal tubular secretion of unmetabolized paracetamol into the collecting system for rapid elimination",
        "is_correct": false
      },
      {
        "id": "pharm-sba-105-e",
        "text": "Inactivates gastric parietal cell proton pumps to reduce acid production and prevent secondary upper gastrointestinal bleeding",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-106",
    "stem": "What mandatory screening is required for patients taking long-term hydroxychloroquine?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "Hydroxychloroquine binds retinal pigment epithelium; annual screening (visual fields, spectral-domain OCT) detects early toxicity before irreversible macular damage.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-106-d",
        "text": "Annual diagnostic liver biopsy procedures to monitor for the development of drug-induced toxic hepatic cirrhosis",
        "is_correct": false
      },
      {
        "id": "pharm-sba-106-b",
        "text": "Annual bone marrow aspiration studies to rule out the onset of secondary medication-induced drug-related myelofibrosis",
        "is_correct": false
      },
      {
        "id": "pharm-sba-106-e",
        "text": "Annual cranial computed tomography scans to evaluate for asymptomatic intracranial calcifications and vascular changes",
        "is_correct": false
      },
      {
        "id": "pharm-sba-106-a",
        "text": "Automated visual field testing and optical coherence tomography",
        "is_correct": true
      },
      {
        "id": "pharm-sba-106-c",
        "text": "Continuous 24-hour ambulatory Holter monitoring sessions to detect dangerous asymptomatic ventricular rhythm disturbances",
        "is_correct": false
      }
    ]
  },
  {
    "id": "pharm-sba-107",
    "stem": "What is the biochemical target of leflunomide in the treatment of active rheumatoid arthritis?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "Leflunomide inhibits mitochondrial DHODH, halting de novo pyrimidine synthesis needed for rapid T- and B-lymphocyte proliferation.",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-107-b",
        "text": "Inhibition of bacterial cell wall peptidoglycan transpeptidase enzymes responsible for cross-linking structural peptides",
        "is_correct": false
      },
      {
        "id": "pharm-sba-107-c",
        "text": "Blockade of inosine monophosphate dehydrogenase enzymes involved in the critical intracellular pathways of purine synthesis",
        "is_correct": false
      },
      {
        "id": "pharm-sba-107-d",
        "text": "Direct inhibition of topoisomerase II enzymes located within activated synovial macrophages and infiltrating immune cells",
        "is_correct": false
      },
      {
        "id": "pharm-sba-107-e",
        "text": "Irreversible inhibition of cyclooxygenase-2 inflammatory enzymes expressed by resident articular cartilage chondrocytes",
        "is_correct": false
      },
      {
        "id": "pharm-sba-107-a",
        "text": "Reversible inhibition of dihydroorotate dehydrogenase",
        "is_correct": true
      }
    ]
  },
  {
    "id": "pharm-sba-108",
    "stem": "What is the intracellular target of targeted synthetic DMARDs such as tofacitinib and baricitinib?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Anti-inflammatory Drugs",
    "programme": "both",
    "explanation": "JAK inhibitors are small-molecule oral DMARDs blocking intracellular JAK-STAT signaling pathways for multiple inflammatory cytokines (IL-2, IL-6, IFN-gamma).",
    "reference": "Katzung's Basic & Clinical Pharmacology, 15th Ed. / Rang & Dale's Pharmacology, 9th Ed.",
    "options": [
      {
        "id": "pharm-sba-108-b",
        "text": "Extracellular neutralization of circulating interleukin-1 beta inflammatory cytokines using engineered monoclonal proteins",
        "is_correct": false
      },
      {
        "id": "pharm-sba-108-a",
        "text": "Inhibition of Janus kinases",
        "is_correct": true
      },
      {
        "id": "pharm-sba-108-d",
        "text": "Blockade of the nuclear factor of activated T-cells transcription factors required for cytokine gene expression programs",
        "is_correct": false
      },
      {
        "id": "pharm-sba-108-c",
        "text": "Direct inhibition of intracellular protein kinase C pathways that regulate diverse intracellular activation cascades",
        "is_correct": false
      },
      {
        "id": "pharm-sba-108-e",
        "text": "Direct antagonism of platelet-derived growth factor receptors involved in synovial fibroblast proliferation and pannus",
        "is_correct": false
      }
    ]
  },
  {
    "id": "phar-lib-109",
    "stem": "A 58-year-old man with a history of myocardial infarction develops a sustained ventricular tachycardia. He is administered an intravenous antiarrhythmic agent that acts primarily as a Class IB sodium channel blocker, known for suppressing ectopic automaticity and being given by slow IV to prevent ventricular fibrillation. Which drug was most likely administered?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Cardiovascular Pharmacology",
    "programme": "both",
    "explanation": "Lidocaine is a Class IB sodium channel blocker administered via slow IV to suppress ventricular tachycardia and prevent ventricular fibrillation, particularly in emergency settings such as post-myocardial infarction arrhythmias.",
    "reference": "PodGuide Library: Arrythmia Pharmacology.pdf",
    "options": [
      {
        "id": "phar-lib-109-a",
        "text": "Lidocaine",
        "is_correct": true
      },
      {
        "id": "phar-lib-109-b",
        "text": "Flecainide",
        "is_correct": false
      },
      {
        "id": "phar-lib-109-c",
        "text": "Verapamil",
        "is_correct": false
      },
      {
        "id": "phar-lib-109-d",
        "text": "Amiodarone",
        "is_correct": false
      },
      {
        "id": "phar-lib-109-e",
        "text": "Quinidine",
        "is_correct": false
      }
    ]
  },
  {
    "id": "phar-lib-110",
    "stem": "A 67-year-old woman being treated for a chronic cardiac arrhythmia presents with progressive fatigue, weight changes, a dry cough, and elevated liver function tests. She has been on a lipophilic, iodine-containing medication that possesses Class I, II, III, and IV antiarrhythmic properties. Which medication is the most likely cause of her multi-system toxicities?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Cardiovascular Pharmacology",
    "programme": "both",
    "explanation": "Amiodarone is an iodine-containing, highly lipophilic long-acting antiarrhythmic agent with multiple actions (Class I, II, III, and IV) associated with pulmonary fibrosis, hepatotoxicity, and thyroid abnormalities such as hypothyroidism or hyperthyroidism.",
    "reference": "PodGuide Library: Arrythmia Pharmacology.pdf",
    "options": [
      {
        "id": "phar-lib-110-a",
        "text": "Quinidine",
        "is_correct": false
      },
      {
        "id": "phar-lib-110-b",
        "text": "Amiodarone",
        "is_correct": true
      },
      {
        "id": "phar-lib-110-c",
        "text": "Verapamil",
        "is_correct": false
      },
      {
        "id": "phar-lib-110-d",
        "text": "Procainamide",
        "is_correct": false
      },
      {
        "id": "phar-lib-110-e",
        "text": "Disopyramide",
        "is_correct": false
      }
    ]
  },
  {
    "id": "phar-lib-111",
    "stem": "A 45-year-old man with paroxysmal supraventricular tachycardia (PSVT) arriving from the AV node is given an ultra-short-acting endogenous purine signal molecule via rapid intravenous injection. This agent acts on A1 G-protein-coupled receptors to cause membrane hyperpolarization by activating acetylcholine-sensitive potassium channels. Which drug was administered?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Cardiovascular Pharmacology",
    "programme": "both",
    "explanation": "Adenosine is an ultra-short-acting endogenous purine signal molecule that activates Ach-sensitive K+ channels to accentuate inward rectifier K+ current, causing membrane hyperpolarization and terminating episodes of PSVT arriving from the AV node.",
    "reference": "PodGuide Library: Arrythmia Pharmacology.pdf",
    "options": [
      {
        "id": "phar-lib-111-a",
        "text": "Esmolol",
        "is_correct": false
      },
      {
        "id": "phar-lib-111-b",
        "text": "Adenosine",
        "is_correct": true
      },
      {
        "id": "phar-lib-111-c",
        "text": "Diltiazem",
        "is_correct": false
      },
      {
        "id": "phar-lib-111-d",
        "text": "Verapamil",
        "is_correct": false
      },
      {
        "id": "phar-lib-111-e",
        "text": "Atropine",
        "is_correct": false
      }
    ]
  },
  {
    "id": "phar-lib-112",
    "stem": "A 52-year-old man receiving long-term antiarrhythmic therapy develops a clinical syndrome characterized by arthralgias, fever, and pleuritic chest pain, along with positive anti-nuclear antibodies. The drug responsible is a Class IA agent known to cause drug-induced systemic lupus erythematosus. Which drug is this?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Cardiovascular Pharmacology",
    "programme": "both",
    "explanation": "Procainamide is a Class IA antiarrhythmic agent that can cause drug-induced systemic lupus erythematosus as a well-documented adverse effect.",
    "reference": "PodGuide Library: Arrythmia Pharmacology.pdf",
    "options": [
      {
        "id": "phar-lib-112-a",
        "text": "Procainamide",
        "is_correct": true
      },
      {
        "id": "phar-lib-112-b",
        "text": "Lidocaine",
        "is_correct": false
      },
      {
        "id": "phar-lib-112-c",
        "text": "Propranolol",
        "is_correct": false
      },
      {
        "id": "phar-lib-112-d",
        "text": "Mexiletine",
        "is_correct": false
      },
      {
        "id": "phar-lib-112-e",
        "text": "Verapamil",
        "is_correct": false
      }
    ]
  },
  {
    "id": "phar-lib-113",
    "stem": "A patient with digitalis-induced supraventricular tachyarrhythmias is evaluated for treatment. Which of the following medications is specifically indicated for the management of digitalis-induced arrhythmias?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Cardiovascular Pharmacology",
    "programme": "both",
    "explanation": "Phenytoin is used to treat grand mal epilepsy and is commonly indicated for digitalis-induced arrhythmias, specifically supraventricular tachycardias caused by digitalis toxicity.",
    "reference": "PodGuide Library: Arrythmia Pharmacology.pdf",
    "options": [
      {
        "id": "phar-lib-113-a",
        "text": "Quinidine",
        "is_correct": false
      },
      {
        "id": "phar-lib-113-b",
        "text": "Phenytoin",
        "is_correct": true
      },
      {
        "id": "phar-lib-113-c",
        "text": "Amiodarone",
        "is_correct": false
      },
      {
        "id": "phar-lib-113-d",
        "text": "Flecainide",
        "is_correct": false
      },
      {
        "id": "phar-lib-113-e",
        "text": "Ibutilide",
        "is_correct": false
      }
    ]
  },
  {
    "id": "phar-lib-114",
    "stem": "A 65-year-old woman prescribed a Class IA antiarrhythmic agent for atrial fibrillation develops symptoms including blurred vision, ringing in the ears, headache, and sweaty skin, a constellation of findings known as cinchonism. Which drug was she most likely taking?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Cardiovascular Pharmacology",
    "programme": "both",
    "explanation": "Quinidine is a Class IA antiarrhythmic agent derived from cinchona bark that can cause cinchonism, characterized by symptoms like tinnitus (hearing loss), blurred vision, headache, and gastrointestinal disturbances.",
    "reference": "PodGuide Library: Arrythmia Pharmacology.pdf",
    "options": [
      {
        "id": "phar-lib-114-a",
        "text": "Mexiletine",
        "is_correct": false
      },
      {
        "id": "phar-lib-114-b",
        "text": "Disopyramide",
        "is_correct": false
      },
      {
        "id": "phar-lib-114-c",
        "text": "Quinidine",
        "is_correct": true
      },
      {
        "id": "phar-lib-114-d",
        "text": "Procainamide",
        "is_correct": false
      },
      {
        "id": "phar-lib-114-e",
        "text": "Bretylium",
        "is_correct": false
      }
    ]
  },
  {
    "id": "phar-lib-115",
    "stem": "A 35-year-old man presents with severe cholinergic side effects including dry mouth, constipation, urinary retention, and blurred vision after starting a Class IA antiarrhythmic drug prescribed as a second-line agent for the prevention of ventricular arrhythmia recurrence. Which drug is the most likely culprit?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Pharmacology",
    "section": "Cardiovascular Pharmacology",
    "programme": "both",
    "explanation": "Disopyramide is a Class IA antiarrhythmic agent noted for prominent anticholinergic side effects, including dry mouth, constipation, urinary retention, and blurred vision.",
    "reference": "PodGuide Library: Arrythmia Pharmacology.pdf",
    "options": [
      {
        "id": "phar-lib-115-a",
        "text": "Lidocaine",
        "is_correct": false
      },
      {
        "id": "phar-lib-115-b",
        "text": "Quinidine",
        "is_correct": false
      },
      {
        "id": "phar-lib-115-c",
        "text": "Disopyramide",
        "is_correct": true
      },
      {
        "id": "phar-lib-115-d",
        "text": "Procainamide",
        "is_correct": false
      },
      {
        "id": "phar-lib-115-e",
        "text": "Amiodarone",
        "is_correct": false
      }
    ]
  },
  {
    "id": "phar-lib-116",
    "stem": "A hospitalized patient experiences a rapid form of polymorphic ventricular tachycardia associated with delayed ventricular repolarization, prolonged QT interval, and characteristic twisting of QRS complexes around the baseline (Torsades de Pointes). Which intervention or agent is classified as a primary cause or contributor to this specific rhythm abnormality based on the pharmacology text?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Pharmacology",
    "section": "Cardiovascular Pharmacology",
    "programme": "both",
    "explanation": "Torsades de Pointes (TdP) is a rapid form of polymorphic VT associated with delayed ventricular repolarization due to blockade of potassium conductance, and can be precipitated or caused by drugs such as Quinidine (via Class IA/III actions and QT prolongation).",
    "reference": "PodGuide Library: Arrythmia Pharmacology.pdf",
    "options": [
      {
        "id": "phar-lib-116-a",
        "text": "Quinidine",
        "is_correct": true
      },
      {
        "id": "phar-lib-116-b",
        "text": "Lidocaine",
        "is_correct": false
      },
      {
        "id": "phar-lib-116-c",
        "text": "Phenytoin",
        "is_correct": false
      },
      {
        "id": "phar-lib-116-d",
        "text": "Mexiletine",
        "is_correct": false
      },
      {
        "id": "phar-lib-116-e",
        "text": "Adenosine",
        "is_correct": false
      }
    ]
  }
]
