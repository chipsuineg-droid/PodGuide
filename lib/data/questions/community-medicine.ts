import type { MCQQuestion } from "../mcq-bank"

export const COMMUNITY_MEDICINE_QUESTIONS: MCQQuestion[] = [
  {
    "id": "comm-sba-001",
    "stem": "What is the key epidemiological distinction between Incidence and Prevalence?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "Incidence is the rate of new disease onsets per unit time in a susceptible population (measures risk/etiology). Prevalence = Incidence × Average Disease Duration (measures burden of disease for health planning).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-001-d",
        "text": "Incidence measures new cases; Prevalence measures total existing cases",
        "is_correct": true
      },
      {
        "id": "comm-sba-001-c",
        "text": "Incidence includes disease duration; Prevalence is independent of duration",
        "is_correct": false
      },
      {
        "id": "comm-sba-001-b",
        "text": "Incidence is expressed as a proportion; Prevalence is always a true rate",
        "is_correct": false
      },
      {
        "id": "comm-sba-001-e",
        "text": "Incidence measures existing cases; Prevalence measures new cases",
        "is_correct": false
      },
      {
        "id": "comm-sba-001-a",
        "text": "Incidence only applies to chronic non-communicable diseases",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-002",
    "stem": "Which epidemiological study design is best suited for investigating rare diseases or conditions with long latency periods?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "Case-control studies start with diseased subjects (cases) and non-diseased subjects (controls) and look backward for past exposures, making them highly efficient and cost-effective for rare diseases (e.g. rare cancers) and long-latency diseases.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-002-c",
        "text": "Cross-sectional prevalence survey design",
        "is_correct": false
      },
      {
        "id": "comm-sba-002-e",
        "text": "Randomized controlled clinical trial design",
        "is_correct": false
      },
      {
        "id": "comm-sba-002-b",
        "text": "Prospective cohort follow-up study design",
        "is_correct": false
      },
      {
        "id": "comm-sba-002-a",
        "text": "Retrospective case-control study design",
        "is_correct": true
      },
      {
        "id": "comm-sba-002-d",
        "text": "Ecological population correlation study design",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-003",
    "stem": "What is the primary measure of association calculated directly from a Prospective Cohort Study?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "Because a cohort study tracks exposed and unexposed populations forward in time, it directly measures true incidence rates, allowing direct calculation of the Relative Risk (RR).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-003-a",
        "text": "Relative risk",
        "is_correct": true
      },
      {
        "id": "comm-sba-003-d",
        "text": "Attributable fraction in the population alone",
        "is_correct": false
      },
      {
        "id": "comm-sba-003-e",
        "text": "Bivariate Pearson correlation coefficient",
        "is_correct": false
      },
      {
        "id": "comm-sba-003-b",
        "text": "Odds ratio derived from logistic regression",
        "is_correct": false
      },
      {
        "id": "comm-sba-003-c",
        "text": "Prevalence ratio comparing cross groups",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-004",
    "stem": "What is the term for selection bias in a case-control study where hospitalized controls do not represent the general population exposure rate?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "Berkson's bias occurs when hospitalized patients are chosen as controls, leading to spurious associations because hospitalization rates differ based on combinations of exposures and illnesses.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-004-a",
        "text": "Berkson admission rate selection bias",
        "is_correct": true
      },
      {
        "id": "comm-sba-004-b",
        "text": "Hawthorne behavioral observer bias",
        "is_correct": false
      },
      {
        "id": "comm-sba-004-e",
        "text": "Healthy worker survival selection bias",
        "is_correct": false
      },
      {
        "id": "comm-sba-004-c",
        "text": "Differential exposure recall memory bias",
        "is_correct": false
      },
      {
        "id": "comm-sba-004-d",
        "text": "Screening test lead time survival bias",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-005",
    "stem": "What defines confounding in epidemiological research?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "A confounder is an extraneous variable that is: 1) associated with the exposure; 2) an independent cause of the disease outcome; 3) not an intermediate step in the causal chain between exposure and outcome.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-005-a",
        "text": "Distortion of exposure-outcome association by a third variable",
        "is_correct": true
      },
      {
        "id": "comm-sba-005-d",
        "text": "Random misclassification of disease status across study groups",
        "is_correct": false
      },
      {
        "id": "comm-sba-005-b",
        "text": "Systematic measurement error from uncalibrated clinical equipment",
        "is_correct": false
      },
      {
        "id": "comm-sba-005-c",
        "text": "Selective loss of high-risk patients during trial follow-up",
        "is_correct": false
      },
      {
        "id": "comm-sba-005-e",
        "text": "Conscious falsification of survey responses by study participants",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-006",
    "stem": "Which method can be used at the design stage of an epidemiological study to control for confounding?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "Confounding can be controlled in the design phase via Randomization (in trials), Restriction (limiting study to one subgroup), or Matching. In the analysis phase, it is controlled via Stratification or Multivariable Regression modeling.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-006-a",
        "text": "Randomization, restriction, and subject matching",
        "is_correct": true
      },
      {
        "id": "comm-sba-006-b",
        "text": "Stratification and multivariable regression analysis",
        "is_correct": false
      },
      {
        "id": "comm-sba-006-e",
        "text": "Post-hoc statistical power calculation tests",
        "is_correct": false
      },
      {
        "id": "comm-sba-006-c",
        "text": "Increasing the total sample size tenfold",
        "is_correct": false
      },
      {
        "id": "comm-sba-006-d",
        "text": "Blinding of all clinical outcome assessors",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-007",
    "stem": "What does Attributable Risk represent in clinical epidemiology?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "Attributable Risk (AR = Ie - Iu) quantifies the absolute excess disease incidence directly attributable to the exposure, indicating the public health impact of eliminating the exposure.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-007-b",
        "text": "Absolute difference in disease incidence",
        "is_correct": true
      },
      {
        "id": "comm-sba-007-d",
        "text": "Ratio of disease incidence in exposed to unexposed",
        "is_correct": false
      },
      {
        "id": "comm-sba-007-a",
        "text": "Percentage of healthy subjects remaining disease-free",
        "is_correct": false
      },
      {
        "id": "comm-sba-007-c",
        "text": "Probability of disease given a positive screening test",
        "is_correct": false
      },
      {
        "id": "comm-sba-007-e",
        "text": "Number needed to treat to prevent one bad outcome",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-008",
    "stem": "Bradford Hill criteria for assessing causality in epidemiology include all of the following EXCEPT:",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "Bradford Hill criteria evaluate whether an association is causal: Temporality (essential), Strength, Dose-response, Consistency, Plausibility, Coherence, Specificity, Experiment, and Analogy. P-values assess chance, not causality.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-008-e",
        "text": "Biological plausibility and Coherence",
        "is_correct": false
      },
      {
        "id": "comm-sba-008-d",
        "text": "Biological gradient (dose-response relationship)",
        "is_correct": false
      },
      {
        "id": "comm-sba-008-c",
        "text": "Temporality (exposure precedes the outcome)",
        "is_correct": false
      },
      {
        "id": "comm-sba-008-b",
        "text": "Strength of association and Consistency across studies",
        "is_correct": false
      },
      {
        "id": "comm-sba-008-a",
        "text": "Statistical significance with p-value < 0.001",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-009",
    "stem": "What is the primary mechanism of herd immunity in communicable disease populations?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "Herd immunity occurs when a large proportion of a population is immune (via vaccination or past infection), lowering the likelihood that a susceptible individual will contact an infected person, protecting those who cannot be vaccinated.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-009-a",
        "text": "Indirect protection of susceptibles via population thresholds",
        "is_correct": true
      },
      {
        "id": "comm-sba-009-b",
        "text": "Passive immunity acquired by ingesting maternal colostrum",
        "is_correct": false
      },
      {
        "id": "comm-sba-009-e",
        "text": "Innate genetic resistance of an entire species to pathogens",
        "is_correct": false
      },
      {
        "id": "comm-sba-009-c",
        "text": "Artificial passive immunity conferred by immunoglobulin shots",
        "is_correct": false
      },
      {
        "id": "comm-sba-009-d",
        "text": "Lifelong natural immunity acquired after severe wild infection",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-010",
    "stem": "Which formula mathematically relates the herd immunity threshold to the basic reproduction number?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "The herd immunity threshold required to stop sustained transmission is given by HIT = 1 - (1/R0). For measles with R0 = 12-18, the threshold is 92-95%.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-010-b",
        "text": "One minus the inverse reproduction number",
        "is_correct": true
      },
      {
        "id": "comm-sba-010-a",
        "text": "Reproduction number divided by sum",
        "is_correct": false
      },
      {
        "id": "comm-sba-010-d",
        "text": "Inverse squared reproduction number",
        "is_correct": false
      },
      {
        "id": "comm-sba-010-e",
        "text": "Scaled reproduction number minus one",
        "is_correct": false
      },
      {
        "id": "comm-sba-010-c",
        "text": "Reproduction times attack rate",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-011",
    "stem": "How is the basic reproduction number of an infectious disease defined?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "R0 represents the transmission potential of an infectious agent: the expected number of secondary infections generated by an index case in a wholly susceptible population in the absence of control interventions.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-011-d",
        "text": "The time interval between infection and symptom onset",
        "is_correct": false
      },
      {
        "id": "comm-sba-011-c",
        "text": "The number of new cases diagnosed per year per capita",
        "is_correct": false
      },
      {
        "id": "comm-sba-011-e",
        "text": "The duration of days an infected person remains contagious",
        "is_correct": false
      },
      {
        "id": "comm-sba-011-b",
        "text": "The percentage of infected individuals who die from disease",
        "is_correct": false
      },
      {
        "id": "comm-sba-011-a",
        "text": "Secondary cases produced by one case in a naive population",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-012",
    "stem": "What characterizes an endemic disease within a population?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "Endemic refers to the constant, typical baseline level of disease occurrence in a defined geographical area (e.g. malaria in sub-Saharan Africa). Epidemic is an unusual excess above baseline; pandemic is global spread.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-012-d",
        "text": "Constant baseline presence in a geographic area",
        "is_correct": true
      },
      {
        "id": "comm-sba-012-c",
        "text": "Pathogen transmitted exclusively from animals to humans",
        "is_correct": false
      },
      {
        "id": "comm-sba-012-b",
        "text": "Global outbreak affecting multiple continents at once",
        "is_correct": false
      },
      {
        "id": "comm-sba-012-a",
        "text": "Sudden unexpected surge in cases above baseline",
        "is_correct": false
      },
      {
        "id": "comm-sba-012-e",
        "text": "Infection completely eradicated from human hosts",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-013",
    "stem": "What type of outbreak is indicated by an epidemic curve with a sharp rise to a single peak and rapid decline?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "A point source epidemic involves exposure of a susceptible cohort to a single shared vehicle/source over a brief period (<1 incubation period), producing a steep, unimodal curve with clustered onset (e.g. Staphylococcal food poisoning).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-013-d",
        "text": "Intermittent common source exposure outbreak profile",
        "is_correct": false
      },
      {
        "id": "comm-sba-013-c",
        "text": "Continuous common source exposure outbreak profile",
        "is_correct": false
      },
      {
        "id": "comm-sba-013-b",
        "text": "Propagated person-to-person transmission outbreak",
        "is_correct": false
      },
      {
        "id": "comm-sba-013-a",
        "text": "Point source common exposure outbreak profile",
        "is_correct": true
      },
      {
        "id": "comm-sba-013-e",
        "text": "Endemic stable transmission plateau profile",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-014",
    "stem": "How is the attack rate calculated during an infectious disease outbreak investigation?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "Attack rate is an incidence proportion applied to a narrowly defined population observed over a short, specific time interval during an epidemic (e.g., foodborne outbreaks).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-014-d",
        "text": "The speed at which a pathogen multiplies in blood",
        "is_correct": false
      },
      {
        "id": "comm-sba-014-e",
        "text": "The percentage of cultures growing pathogenic bacteria",
        "is_correct": false
      },
      {
        "id": "comm-sba-014-c",
        "text": "The ratio of secondary cases to primary index cases",
        "is_correct": false
      },
      {
        "id": "comm-sba-014-b",
        "text": "The proportion of diseased individuals who die",
        "is_correct": false
      },
      {
        "id": "comm-sba-014-a",
        "text": "New cases divided by total population at risk",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-015",
    "stem": "What does the case fatality rate measure in clinical epidemiology?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "Case Fatality Rate (CFR = Deaths from disease / Diagnosed cases of disease) reflects the virulence and severity of the condition and the efficacy of medical management.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-015-a",
        "text": "Proportion of diagnosed individuals who die",
        "is_correct": true
      },
      {
        "id": "comm-sba-015-d",
        "text": "Number of infant deaths per thousand live births",
        "is_correct": false
      },
      {
        "id": "comm-sba-015-e",
        "text": "Expected lifespan of patient after infection onset",
        "is_correct": false
      },
      {
        "id": "comm-sba-015-b",
        "text": "Total disease deaths per year per general population",
        "is_correct": false
      },
      {
        "id": "comm-sba-015-c",
        "text": "Proportion of all community deaths from a disease",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-016",
    "stem": "What is the primary difference between active and passive public health surveillance systems?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "Public health surveillance is the ongoing systematic collection, analysis, and interpretation of health data. Passive surveillance is cheap but suffers from underreporting; active surveillance is resource-intensive but yields high completeness.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-016-e",
        "text": "Active solicits reports; passive relies on routine reporting",
        "is_correct": true
      },
      {
        "id": "comm-sba-016-a",
        "text": "Active surveillance relies entirely on citizen apps",
        "is_correct": false
      },
      {
        "id": "comm-sba-016-d",
        "text": "Active uses death certificates; passive uses surveys",
        "is_correct": false
      },
      {
        "id": "comm-sba-016-c",
        "text": "Active surveillance is illegal; passive is mandatory",
        "is_correct": false
      },
      {
        "id": "comm-sba-016-b",
        "text": "Active surveillance is continuous; passive is wartime",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-017",
    "stem": "What type of epidemiological error is introduced when subjects who are sick with a disease remember past exposures in far greater detail than healthy controls?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "Recall bias occurs in retrospective case-control studies when cases (motivated by having a disease) recall, dwell on, or over-report past potential risk factors much more thoroughly than unaffected healthy controls.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-017-b",
        "text": "Selection bias",
        "is_correct": false
      },
      {
        "id": "comm-sba-017-c",
        "text": "Lead time bias",
        "is_correct": false
      },
      {
        "id": "comm-sba-017-a",
        "text": "Recall bias",
        "is_correct": true
      },
      {
        "id": "comm-sba-017-d",
        "text": "Length time bias",
        "is_correct": false
      },
      {
        "id": "comm-sba-017-e",
        "text": "Confounding by indication",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-018",
    "stem": "In the evaluation of screening tests, Lead Time Bias refers to what phenomenon?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Epidemiology",
    "programme": "both",
    "explanation": "Lead time bias occurs when screening detects disease earlier in its preclinical natural history, advancing the diagnosis date and making survival appear longer from diagnosis, even though death occurs at the exact same chronological time.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-018-a",
        "text": "Apparent survival inflation from early diagnosis",
        "is_correct": true
      },
      {
        "id": "comm-sba-018-e",
        "text": "Psychological relief from false-positive results",
        "is_correct": false
      },
      {
        "id": "comm-sba-018-d",
        "text": "Operational delay in receiving laboratory results",
        "is_correct": false
      },
      {
        "id": "comm-sba-018-b",
        "text": "Tendency to detect slowly progressive disease",
        "is_correct": false
      },
      {
        "id": "comm-sba-018-c",
        "text": "Failure of technicians to calibrate equipment",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-019",
    "stem": "In a medical diagnostic test, Sensitivity is defined as what statistical measure?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "Sensitivity is the True Positive rate (TP / [TP + FN]). Highly sensitive tests (SNOUT) rarely miss people with disease, making them ideal for initial screening tests.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-019-d",
        "text": "The probability that a patient with a negative test result is completely free of the disease",
        "is_correct": false
      },
      {
        "id": "comm-sba-019-c",
        "text": "The probability that a patient with a positive test result actually has the target disease",
        "is_correct": false
      },
      {
        "id": "comm-sba-019-b",
        "text": "The probability that the test result is negative in a patient without the target disease",
        "is_correct": false
      },
      {
        "id": "comm-sba-019-a",
        "text": "The probability that the test is positive in a patient who currently has the target disease",
        "is_correct": true
      },
      {
        "id": "comm-sba-019-e",
        "text": "The overall proportion of all diagnostic test results that are correctly classified",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-020",
    "stem": "In a clinical screening test, Specificity is defined as what statistical measure?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "Specificity is the True Negative rate (TN / [TN + FP]). Highly specific tests (SPIN) rarely generate false positives, making them ideal for confirmatory testing.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-020-c",
        "text": "Probability of a negative test in healthy persons",
        "is_correct": true
      },
      {
        "id": "comm-sba-020-e",
        "text": "Likelihood of complication from the procedure",
        "is_correct": false
      },
      {
        "id": "comm-sba-020-a",
        "text": "Analytical stability upon repeated testing",
        "is_correct": false
      },
      {
        "id": "comm-sba-020-b",
        "text": "Percentage of diseased individuals identified",
        "is_correct": false
      },
      {
        "id": "comm-sba-020-d",
        "text": "Mathematical ratio of false to true positives",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-021",
    "stem": "How do Positive Predictive Value and Negative Predictive Value change when disease prevalence increases?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "Predictive values depend heavily on disease prevalence. As prevalence rises, a positive result is more likely to be a true positive (PPV rises), while a negative result is slightly less certain to exclude disease (NPV falls).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-021-a",
        "text": "PPV increases and NPV decreases while parameters stay constant",
        "is_correct": true
      },
      {
        "id": "comm-sba-021-b",
        "text": "PPV decreases and NPV increases while parameters fluctuate",
        "is_correct": false
      },
      {
        "id": "comm-sba-021-d",
        "text": "Both predictive values decrease while parameters stay constant",
        "is_correct": false
      },
      {
        "id": "comm-sba-021-c",
        "text": "Both predictive values increase while parameters stay constant",
        "is_correct": false
      },
      {
        "id": "comm-sba-021-e",
        "text": "Both predictive values remain constant regardless of prevalence",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-022",
    "stem": "A Type I Error in statistical hypothesis testing occurs under which circumstance?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "Type I error (alpha, conventionally set at 0.05) is the probability of concluding that a significant difference or treatment effect exists when, in reality, there is no true effect (rejecting a true null hypothesis).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-022-d",
        "text": "The calculated p-value is determined using an incorrect number of degrees of freedom",
        "is_correct": false
      },
      {
        "id": "comm-sba-022-a",
        "text": "The researcher rejects the null hypothesis when the null hypothesis is actually true",
        "is_correct": true
      },
      {
        "id": "comm-sba-022-b",
        "text": "The researcher fails to reject the null hypothesis when the alternative hypothesis is true",
        "is_correct": false
      },
      {
        "id": "comm-sba-022-e",
        "text": "The calculated standard deviation exceeds the sample mean in the study population",
        "is_correct": false
      },
      {
        "id": "comm-sba-022-c",
        "text": "The chosen sample size is too large to detect a true clinical difference reliably",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-023",
    "stem": "A Type II Error in statistical hypothesis testing occurs under which circumstance?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "Type II error (beta, conventionally 0.20 or 0.10) occurs when a study fails to detect a true treatment effect or difference that genuinely exists (failing to reject a false null hypothesis).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-023-c",
        "text": "Failing to reject the false null hypothesis",
        "is_correct": true
      },
      {
        "id": "comm-sba-023-b",
        "text": "Chosen alpha significance level set to 0.01",
        "is_correct": false
      },
      {
        "id": "comm-sba-023-e",
        "text": "Rejecting the null hypothesis when true",
        "is_correct": false
      },
      {
        "id": "comm-sba-023-d",
        "text": "Achieving statistical significance by chance",
        "is_correct": false
      },
      {
        "id": "comm-sba-023-a",
        "text": "Confidence interval excluding zero entirely",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-024",
    "stem": "Statistical Power of a clinical trial is mathematically defined by which expression?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "Power = 1 - beta (typically targeted at 80% or 90%). It represents the study's capacity to detect a true difference of a specified magnitude, increased by larger sample size, larger effect size, or lower variance.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-024-c",
        "text": "The alpha significance level divided by the beta error probability value",
        "is_correct": false
      },
      {
        "id": "comm-sba-024-d",
        "text": "The calculated p-value multiplied directly by the total study sample size",
        "is_correct": false
      },
      {
        "id": "comm-sba-024-e",
        "text": "The total width of the calculated 95 percent confidence interval range",
        "is_correct": false
      },
      {
        "id": "comm-sba-024-b",
        "text": "The mathematical difference of one minus the alpha significance level value",
        "is_correct": false
      },
      {
        "id": "comm-sba-024-a",
        "text": "The mathematical difference of one minus the beta error probability value",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-025",
    "stem": "In a positively skewed distribution of continuous data, what is the relationship between measures of central tendency?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "In a right-skewed distribution (e.g. serum triglycerides, healthcare costs), extreme high values pull the mean to the right: Mode (peak) < Median (50th percentile) < Mean.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-025-d",
        "text": "The median value is greater than the mean value which exceeds the mode",
        "is_correct": false
      },
      {
        "id": "comm-sba-025-b",
        "text": "The mode value is greater than the median value which exceeds the mean",
        "is_correct": false
      },
      {
        "id": "comm-sba-025-e",
        "text": "The mean and mode values are identical while the median value is zero",
        "is_correct": false
      },
      {
        "id": "comm-sba-025-c",
        "text": "The mean, median, and mode values are all equal in a normal distribution",
        "is_correct": false
      },
      {
        "id": "comm-sba-025-a",
        "text": "The mean value is greater than the median value which exceeds the mode",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-026",
    "stem": "Which measures are most appropriate for describing non-normally distributed continuous data?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "The median and IQR are non-parametric and resistant to outliers, making them the gold-standard descriptive statistics for skewed data. Mean and SD are used for normally distributed data.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-026-a",
        "text": "Median and interquartile range",
        "is_correct": true
      },
      {
        "id": "comm-sba-026-e",
        "text": "Total range value without central tendency",
        "is_correct": false
      },
      {
        "id": "comm-sba-026-d",
        "text": "Geometric mean and standard error of mean",
        "is_correct": false
      },
      {
        "id": "comm-sba-026-b",
        "text": "Arithmetic mean and standard deviation",
        "is_correct": false
      },
      {
        "id": "comm-sba-026-c",
        "text": "Mode value and mathematical variance",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-027",
    "stem": "What percentage of observations lie within plus or minus two standard deviations of the mean in a normal distribution?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "In an empirical Gaussian distribution: ~68.2% of data fall within ±1 SD, ~95.4% (or 95% within ±1.96 SD), and ~99.7% fall within ±3 SD of the mean.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-027-c",
        "text": "Approximately 95.4 percent of observations",
        "is_correct": true
      },
      {
        "id": "comm-sba-027-b",
        "text": "Approximately 99.7 percent of observations",
        "is_correct": false
      },
      {
        "id": "comm-sba-027-e",
        "text": "Approximately 68.2 percent of observations",
        "is_correct": false
      },
      {
        "id": "comm-sba-027-d",
        "text": "Exactly 80.0 percent of sample observations",
        "is_correct": false
      },
      {
        "id": "comm-sba-027-a",
        "text": "Exactly 50.0 percent of sample observations",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-028",
    "stem": "What is the primary difference between standard deviation and standard error of the mean?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "SD reflects the biological variability of individual measurements. SEM estimates how closely the sample mean approximates the population mean; because SEM = SD / √n, it shrinks as sample size increases.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-028-e",
        "text": "Deviation quantifies dispersion; error quantifies precision",
        "is_correct": true
      },
      {
        "id": "comm-sba-028-d",
        "text": "There is no mathematical difference between terms",
        "is_correct": false
      },
      {
        "id": "comm-sba-028-c",
        "text": "Deviation is for categorical; error is continuous",
        "is_correct": false
      },
      {
        "id": "comm-sba-028-b",
        "text": "Standard error is always larger than deviation",
        "is_correct": false
      },
      {
        "id": "comm-sba-028-a",
        "text": "Deviation measures sample size and error power",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-029",
    "stem": "What statistical hypothesis test is used to compare the difference between the MEANS of TWO independent continuous groups (e.g. blood pressure in treated vs placebo)?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "Student's two-sample independent t-test compares the means of a normally distributed continuous variable between two independent groups. Paired t-test is for matched/repeated measures.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-029-e",
        "text": "Mann-Whitney U test (non-parametric alternative)",
        "is_correct": false
      },
      {
        "id": "comm-sba-029-d",
        "text": "Chi-Square (χ²) test of independence (for categorical variables)",
        "is_correct": false
      },
      {
        "id": "comm-sba-029-c",
        "text": "One-way ANOVA (for comparing means across 3 or more independent groups)",
        "is_correct": false
      },
      {
        "id": "comm-sba-029-b",
        "text": "Paired t-test (for paired pre- and post-intervention measurements in the same group)",
        "is_correct": false
      },
      {
        "id": "comm-sba-029-a",
        "text": "Independent Samples Student's t-test",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-030",
    "stem": "To compare the means of a continuous variable across THREE OR MORE independent groups (e.g. comparing HbA1c across 3 different drug regimens), what test is used?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "One-way ANOVA evaluates whether at least one group mean differs from the others without inflating Type I error, which occurs if multiple pairwise t-tests are run.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-030-b",
        "text": "Multiple independent Student's t-tests without correction",
        "is_correct": false
      },
      {
        "id": "comm-sba-030-c",
        "text": "Chi-square test of homogeneity",
        "is_correct": false
      },
      {
        "id": "comm-sba-030-a",
        "text": "One-Way Analysis of Variance (ANOVA)",
        "is_correct": true
      },
      {
        "id": "comm-sba-030-e",
        "text": "Wilcoxon signed-rank test",
        "is_correct": false
      },
      {
        "id": "comm-sba-030-d",
        "text": "Fisher's exact test",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-031",
    "stem": "Which statistical test evaluates the association between two categorical variables in a contingency table?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "The Pearson Chi-Square (χ²) test compares observed frequencies in contingency tables to expected frequencies under the null hypothesis. When any expected cell count is <5, Fisher's exact test is preferred.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-031-c",
        "text": "Pearson correlation coefficient test for measuring linear association",
        "is_correct": false
      },
      {
        "id": "comm-sba-031-e",
        "text": "Kruskal-Wallis non-parametric test for multiple independent groups",
        "is_correct": false
      },
      {
        "id": "comm-sba-031-b",
        "text": "Student t-test for comparing continuous means between two groups",
        "is_correct": false
      },
      {
        "id": "comm-sba-031-a",
        "text": "Chi-Square test of independence for evaluating categorical variables",
        "is_correct": true
      },
      {
        "id": "comm-sba-031-d",
        "text": "Linear regression analysis for predicting continuous outcome values",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-032",
    "stem": "What does it indicate if the 95 percent confidence interval for a relative risk includes the number 1.0?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "For ratio measures (RR, OR, Hazard Ratio), the null value is 1.0 (indicating equal odds/risk). If the 95% confidence interval spans across 1.0, the finding is not statistically significant at alpha = 0.05.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-032-b",
        "text": "The observed association is highly statistically significant at the p < 0.001 level",
        "is_correct": false
      },
      {
        "id": "comm-sba-032-a",
        "text": "The observed association is not statistically significant at the p < 0.05 level",
        "is_correct": true
      },
      {
        "id": "comm-sba-032-c",
        "text": "The clinical research study suffered from excessive statistical power issues",
        "is_correct": false
      },
      {
        "id": "comm-sba-032-d",
        "text": "The evaluated exposure provides complete clinical protection from the disease",
        "is_correct": false
      },
      {
        "id": "comm-sba-032-e",
        "text": "The calculated relative risk is exactly 1.0 across all study sub-populations",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-033",
    "stem": "What does it indicate if the 95 percent confidence interval for the difference between two means includes zero?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "For difference measures (e.g. Mean Difference, Risk Difference), the null value is 0 (no difference). If the 95% CI includes zero, the observed difference is not statistically significant at alpha = 0.05.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-033-a",
        "text": "Difference is not statistically significant",
        "is_correct": true
      },
      {
        "id": "comm-sba-033-b",
        "text": "Medical treatment proven 100 percent effective",
        "is_correct": false
      },
      {
        "id": "comm-sba-033-d",
        "text": "Calculated study p-value is less than 0.01",
        "is_correct": false
      },
      {
        "id": "comm-sba-033-c",
        "text": "Calculated group mean values are identical",
        "is_correct": false
      },
      {
        "id": "comm-sba-033-e",
        "text": "Test statistic must be recalculated using ANOVA",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-034",
    "stem": "What does the Pearson Correlation Coefficient measure?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "Pearson's r measures the direction and linear association between two continuous variables: +1 indicates perfect positive correlation, -1 indicates perfect negative correlation, and 0 indicates no linear correlation.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-034-a",
        "text": "Strength and direction of a linear relationship",
        "is_correct": true
      },
      {
        "id": "comm-sba-034-e",
        "text": "Exact causal effect of one variable on another",
        "is_correct": false
      },
      {
        "id": "comm-sba-034-b",
        "text": "Difference between two population medians",
        "is_correct": false
      },
      {
        "id": "comm-sba-034-c",
        "text": "Proportion of total variance explained",
        "is_correct": false
      },
      {
        "id": "comm-sba-034-d",
        "text": "Probability of a Type I error occurring",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-035",
    "stem": "In survival analysis, what statistical model is widely used to calculate Hazard Ratios while controlling for multiple continuous and categorical covariates?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "Cox proportional hazards regression allows analysis of time-to-event (survival) data with censoring, yielding Hazard Ratios (HR) for exposures while adjusting for multiple confounders.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-035-c",
        "text": "Kaplan-Meier product limit estimator alone",
        "is_correct": false
      },
      {
        "id": "comm-sba-035-b",
        "text": "Simple linear regression",
        "is_correct": false
      },
      {
        "id": "comm-sba-035-a",
        "text": "Cox Proportional Hazards Regression model",
        "is_correct": true
      },
      {
        "id": "comm-sba-035-d",
        "text": "Log-rank test without covariates",
        "is_correct": false
      },
      {
        "id": "comm-sba-035-e",
        "text": "Logistic regression for binary endpoints without time-to-event data",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-036",
    "stem": "What does Number Needed to Treat represent?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Biostatistics",
    "programme": "both",
    "explanation": "NNT = 1 / ARR (where ARR = Risk_control - Risk_intervention). It represents the clinical effort required to prevent one bad outcome; lower NNT values reflect more effective therapies.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-036-a",
        "text": "Patients treated to prevent one adverse outcome",
        "is_correct": true
      },
      {
        "id": "comm-sba-036-e",
        "text": "Total number of patients enrolled in trials",
        "is_correct": false
      },
      {
        "id": "comm-sba-036-d",
        "text": "Reciprocal value of relative risk reduction",
        "is_correct": false
      },
      {
        "id": "comm-sba-036-b",
        "text": "Patients suffering adverse reactions",
        "is_correct": false
      },
      {
        "id": "comm-sba-036-c",
        "text": "Reciprocal value of calculated odds ratio",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-037",
    "stem": "What are the five key action areas for health promotion defined by the Ottawa Charter?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "The Ottawa Charter established five foundational health promotion strategies: 1) Build healthy public policy; 2) Create supportive environments; 3) Strengthen community action; 4) Develop personal skills; 5) Reorient health services.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-037-b",
        "text": "Building policy, environments, community, skills, and services",
        "is_correct": true
      },
      {
        "id": "comm-sba-037-a",
        "text": "Vaccination administration, quarantine enforcement, hospital expansion, drug subsidization, and medical education reform",
        "is_correct": false
      },
      {
        "id": "comm-sba-037-c",
        "text": "Screening implementation, clinical diagnosis, active treatment, physical rehabilitation, and specialized palliative care",
        "is_correct": false
      },
      {
        "id": "comm-sba-037-d",
        "text": "Legislative restriction, taxation policy, population incarceration, resource rationing, and environmental isolation",
        "is_correct": false
      },
      {
        "id": "comm-sba-037-e",
        "text": "Nutritional planning, hygiene promotion, sanitation management, clean water supply, and insect vector control",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-038",
    "stem": "What are the three core levels of disease prevention defined in public health?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "Primary: stops disease before it occurs (immunization, health diet, tobacco cessation); Secondary: detects early preclinical disease to arrest progression (mammography, Pap smears); Tertiary: manages established disease to minimize disability (cardiac rehab, stroke therapy).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-038-d",
        "text": "Primary prevention, secondary prevention, and tertiary prevention",
        "is_correct": true
      },
      {
        "id": "comm-sba-038-c",
        "text": "Inpatient prevention, outpatient prevention, and home health prevention",
        "is_correct": false
      },
      {
        "id": "comm-sba-038-b",
        "text": "Individual prevention, family prevention, and national prevention",
        "is_correct": false
      },
      {
        "id": "comm-sba-038-e",
        "text": "Biological prevention, chemical prevention, and physical prevention",
        "is_correct": false
      },
      {
        "id": "comm-sba-038-a",
        "text": "Acute prevention, subacute prevention, and chronic prevention",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-039",
    "stem": "What is the primary definition of Primordial Prevention?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "Primordial prevention operates upstream at the population level: eliminating or inhibiting the emergence of social, economic, environmental, and behavioral patterns known to increase disease risk across generations.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-039-a",
        "text": "Preventing the emergence and establishment of social and environmental risk factors",
        "is_correct": true
      },
      {
        "id": "comm-sba-039-b",
        "text": "Treating patients in intensive care units with invasive mechanical ventilation",
        "is_correct": false
      },
      {
        "id": "comm-sba-039-c",
        "text": "Screening neonates routinely for inherited metabolic disorders",
        "is_correct": false
      },
      {
        "id": "comm-sba-039-e",
        "text": "Administering prophylactic antibiotics to contacts of infectious disease cases",
        "is_correct": false
      },
      {
        "id": "comm-sba-039-d",
        "text": "Performing surgical coronary artery bypass grafting for symptomatic ischemia",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-040",
    "stem": "According to Wilson and Jungner's criteria, which requirement must be met for a screening program?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "Wilson-Jungner criteria require: 1) important health problem; 2) accepted treatment available; 3) facilities for diagnosis/treatment; 4) recognizable latent/early stage; 5) suitable test; 6) acceptable to population; 7) natural history understood; 8) agreed policy on who to treat; 9) cost-effective.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-040-e",
        "text": "The condition should be an important health problem with an available effective treatment",
        "is_correct": true
      },
      {
        "id": "comm-sba-040-b",
        "text": "The screening test must demonstrate perfect sensitivity and specificity at zero cost",
        "is_correct": false
      },
      {
        "id": "comm-sba-040-a",
        "text": "The targeted disease must be an infectious illness caused by an airborne pathogen",
        "is_correct": false
      },
      {
        "id": "comm-sba-040-c",
        "text": "Every positive screening result must be immediately managed with surgical excision",
        "is_correct": false
      },
      {
        "id": "comm-sba-040-d",
        "text": "The screening program must generate sustainable commercial revenue for the hospital",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-041",
    "stem": "In the Transtheoretical Model (Stages of Change) of health behavior modification, which stage describes an individual who is not considering changing their unhealthy behavior in the foreseeable future (next 6 months)?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "In the precontemplation stage, individuals are unaware or in denial of their problem and have no intention to change behavior in the next 6 months. Healthcare workers should focus on raising awareness and providing information.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-041-c",
        "text": "Preparation stage (planning action within 30 days)",
        "is_correct": false
      },
      {
        "id": "comm-sba-041-d",
        "text": "Action stage (actively modifying behavior for <6 months)",
        "is_correct": false
      },
      {
        "id": "comm-sba-041-b",
        "text": "Contemplation stage (considering change within the next 6 months)",
        "is_correct": false
      },
      {
        "id": "comm-sba-041-e",
        "text": "Maintenance stage (sustaining change for >6 months)",
        "is_correct": false
      },
      {
        "id": "comm-sba-041-a",
        "text": "Precontemplation stage",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-042",
    "stem": "What does Geoffrey Rose's High-Risk Strategy versus Population Strategy propose?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "Rose's Prevention Paradox demonstrates that a preventive measure providing large benefits to the community often offers little apparent benefit to each individual, and shifting the whole population curve saves more lives than targeting high-risk outliers alone.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-042-a",
        "text": "A large number of people at small risk generate more cases than few at high risk",
        "is_correct": true
      },
      {
        "id": "comm-sba-042-e",
        "text": "Screening programs should be restricted only to individuals with private health insurance",
        "is_correct": false
      },
      {
        "id": "comm-sba-042-b",
        "text": "Targeting high-risk individuals completely eliminates all disease in a community",
        "is_correct": false
      },
      {
        "id": "comm-sba-042-d",
        "text": "Population-wide interventions always demonstrate higher individual patient motivation",
        "is_correct": false
      },
      {
        "id": "comm-sba-042-c",
        "text": "Universal vaccination programs are clinically inferior to treating hospitalized patients",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-043",
    "stem": "How is Health Literacy defined by public health organizations?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "Health literacy encompasses the cognitive and social skills that determine an individual's motivation and ability to gain access to, comprehend, and utilize health information to promote and maintain good health.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-043-a",
        "text": "The capacity to obtain, process, understand, and apply basic health information",
        "is_correct": true
      },
      {
        "id": "comm-sba-043-b",
        "text": "The ability to speak more than three official national languages fluently",
        "is_correct": false
      },
      {
        "id": "comm-sba-043-c",
        "text": "Holding an advanced university degree in biological sciences or medicine",
        "is_correct": false
      },
      {
        "id": "comm-sba-043-d",
        "text": "The percentage of citizens with personal broadband internet access at home",
        "is_correct": false
      },
      {
        "id": "comm-sba-043-e",
        "text": "Detailed knowledge of pharmaceutical patent expiration dates and regulations",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-044",
    "stem": "What do the Social Determinants of Health identified by the WHO Commission include?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "Social determinants of health are the non-medical factors that influence health outcomes: the conditions in which people are born, grow, live, work, and age, accounting for up to 50% of health inequities.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-044-a",
        "text": "Socioeconomic status, education, physical environment, and healthcare access",
        "is_correct": true
      },
      {
        "id": "comm-sba-044-b",
        "text": "Single nucleotide polymorphisms identified through genetic screening tests",
        "is_correct": false
      },
      {
        "id": "comm-sba-044-e",
        "text": "Mitochondrial DNA mutations inherited exclusively from the maternal lineage",
        "is_correct": false
      },
      {
        "id": "comm-sba-044-d",
        "text": "The brand of pharmaceutical drugs stocked in private outpatient clinics",
        "is_correct": false
      },
      {
        "id": "comm-sba-044-c",
        "text": "Hospital bed occupancy rates recorded exclusively during weekend shifts",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-045",
    "stem": "What is the primary objective of Harm Reduction strategies in public health?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "Harm reduction is an evidence-based approach that seeks to reduce the adverse health and social consequences of dangerous behaviors (e.g., providing clean syringes to prevent HIV/HCV transmission, naloxone distribution for overdoses) meeting people 'where they are'.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-045-e",
        "text": "To minimize negative health impacts associated with high-risk behaviors",
        "is_correct": true
      },
      {
        "id": "comm-sba-045-c",
        "text": "To incarcerate substance users in mandatory state rehabilitation camps",
        "is_correct": false
      },
      {
        "id": "comm-sba-045-d",
        "text": "To completely eliminate global production of illicit substances rapidly",
        "is_correct": false
      },
      {
        "id": "comm-sba-045-b",
        "text": "To encourage the initiation of substance use among vulnerable non-users",
        "is_correct": false
      },
      {
        "id": "comm-sba-045-a",
        "text": "To prosecute medical staff who administer emergency reversal agents",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-046",
    "stem": "In health economics, what does a Quality-Adjusted Life Year represent?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "A QALY combines years of life gained with health-related quality of life (utility score from 0 = death to 1 = perfect health), used in Cost-Utility Analysis to evaluate the cost-effectiveness of medical interventions.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-046-a",
        "text": "A measure combining the quantity and quality of life lived by an individual",
        "is_correct": true
      },
      {
        "id": "comm-sba-046-d",
        "text": "The total financial cost of hospitalization divided by patient age",
        "is_correct": false
      },
      {
        "id": "comm-sba-046-b",
        "text": "The number of calendar years a patient survives with metastatic cancer",
        "is_correct": false
      },
      {
        "id": "comm-sba-046-c",
        "text": "The estimated monetary value of an individual's future tax contributions",
        "is_correct": false
      },
      {
        "id": "comm-sba-046-e",
        "text": "The average retirement age mandated by national pension legislation",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-047",
    "stem": "What is the WHO MPOWER package designed to combat?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "MPOWER is a WHO framework of six cost-effective tobacco control measures to assist countries in implementing the Framework Convention on Tobacco Control (FCTC) to reduce tobacco use and save lives.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-047-a",
        "text": "The global tobacco epidemic through monitoring and policy enforcement",
        "is_correct": true
      },
      {
        "id": "comm-sba-047-b",
        "text": "High rates of maternal mortality across developing nations in Africa",
        "is_correct": false
      },
      {
        "id": "comm-sba-047-c",
        "text": "Emerging malaria drug resistance throughout regions of Southeast Asia",
        "is_correct": false
      },
      {
        "id": "comm-sba-047-e",
        "text": "The rising prevalence of childhood obesity and type 2 diabetes mellitus",
        "is_correct": false
      },
      {
        "id": "comm-sba-047-d",
        "text": "Multidrug-resistant tuberculosis outbreaks within correctional facilities",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-048",
    "stem": "How is Motivational Interviewing characterized in health promotion?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "Motivational interviewing (Rollnick and Miller) is a directive, person-centered counseling method that helps patients explore and resolve ambivalence about behavior change (smoking, alcohol, diet) by eliciting 'change talk'.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-048-d",
        "text": "A collaborative counseling style eliciting intrinsic motivation for behavior change",
        "is_correct": true
      },
      {
        "id": "comm-sba-048-c",
        "text": "A confrontational disciplinary interrogation used to shame non-compliant patients",
        "is_correct": false
      },
      {
        "id": "comm-sba-048-b",
        "text": "A standardized lecture delivering dietary instructions without clinical discussion",
        "is_correct": false
      },
      {
        "id": "comm-sba-048-e",
        "text": "A formal legal deposition taken prior to enrolling in addiction treatment",
        "is_correct": false
      },
      {
        "id": "comm-sba-048-a",
        "text": "A therapeutic hypnotherapy session performed while the patient is asleep",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-049",
    "stem": "Fluoridation of public water supplies represents which level of disease prevention?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "Community water fluoridation is a classic primary prevention population strategy: it reaches all residents regardless of socioeconomic status, preventing dental decay by incorporating fluoride into enamel crystals before cavitation occurs.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-049-d",
        "text": "Primary prevention",
        "is_correct": true
      },
      {
        "id": "comm-sba-049-a",
        "text": "Secondary prevention",
        "is_correct": false
      },
      {
        "id": "comm-sba-049-e",
        "text": "Tertiary prevention",
        "is_correct": false
      },
      {
        "id": "comm-sba-049-b",
        "text": "Quaternary prevention",
        "is_correct": false
      },
      {
        "id": "comm-sba-049-c",
        "text": "Rehabilitative prevention",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-050",
    "stem": "What is the primary focus of Quaternary Prevention in modern healthcare?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "Quaternary prevention (Marc Jamoulle) identifies patients at risk of over-medicalization, protects them from unnecessary invasive diagnostic testing and treatment ('do no harm'), and suggests ethically acceptable alternatives.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-050-a",
        "text": "Action taken to protect patients from medical over-intervention and iatrogenic harm",
        "is_correct": true
      },
      {
        "id": "comm-sba-050-b",
        "text": "Prevention of catastrophic global conflicts involving nuclear weapons",
        "is_correct": false
      },
      {
        "id": "comm-sba-050-c",
        "text": "Terminal hospice care delivered during the final hours of human life",
        "is_correct": false
      },
      {
        "id": "comm-sba-050-d",
        "text": "Sterilization of surgical instruments using high-pressure medical autoclaves",
        "is_correct": false
      },
      {
        "id": "comm-sba-050-e",
        "text": "Universal community quarantine during infectious disease public emergencies",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-051",
    "stem": "What is the primary purpose of an occupational health pre-placement medical examination?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "Pre-placement evaluations assess fitness for a specific job, identify preexisting health conditions requiring reasonable workplace accommodations, establish a baseline health status, and ensure the work environment will not exacerbate prior injuries.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-051-d",
        "text": "To document employee political and trade union affiliations",
        "is_correct": false
      },
      {
        "id": "comm-sba-051-a",
        "text": "To assess if a prospective worker is physically and mentally fit for the job",
        "is_correct": true
      },
      {
        "id": "comm-sba-051-e",
        "text": "To guarantee that the worker will never request paid sick leave",
        "is_correct": false
      },
      {
        "id": "comm-sba-051-b",
        "text": "To screen and disqualify candidates who carry recessive genetic traits",
        "is_correct": false
      },
      {
        "id": "comm-sba-051-c",
        "text": "To test workers for non-work-related chronic illnesses for insurers",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-052",
    "stem": "What is the primary objective of the 'Health in All Policies' (HiAP) approach?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "Health in All Policies (HiAP) is an intersectoral approach to public policy that systematically takes into account the health consequences of decisions made outside the healthcare sector (e.g. bike lanes in urban transit, taxation on sugar-sweetened beverages).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-052-a",
        "text": "To integrate health considerations across all public sector policymaking",
        "is_correct": true
      },
      {
        "id": "comm-sba-052-b",
        "text": "To empower the ministry of health to control federal taxation",
        "is_correct": false
      },
      {
        "id": "comm-sba-052-c",
        "text": "To mandate that every citizen purchase commercial health insurance",
        "is_correct": false
      },
      {
        "id": "comm-sba-052-e",
        "text": "To construct community hospitals in every municipal neighborhood",
        "is_correct": false
      },
      {
        "id": "comm-sba-052-d",
        "text": "To ensure that all clinical trials receive international charity funding",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-053",
    "stem": "Which intervention is considered the most cost-effective measure for reducing non-communicable diseases?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "Taxation of tobacco, alcohol, and sugary drinks is recognized by the WHO as a 'Best Buy': it reduces consumption, prevents chronic NCDs, and generates public revenues that can be reinvested in health services.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-053-d",
        "text": "Publishing dietary advice columns in national print newspapers",
        "is_correct": false
      },
      {
        "id": "comm-sba-053-b",
        "text": "Distributing complimentary fitness tracking watches to citizens",
        "is_correct": false
      },
      {
        "id": "comm-sba-053-c",
        "text": "Constructing specialized tertiary cardiac surgical care centers",
        "is_correct": false
      },
      {
        "id": "comm-sba-053-e",
        "text": "Conducting annual whole-body MRI scans for healthy adults",
        "is_correct": false
      },
      {
        "id": "comm-sba-053-a",
        "text": "Raising excise taxes on tobacco, alcohol, and sugary beverages",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-054",
    "stem": "What does the precautionary principle dictate in environmental and public health?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Health Promotion",
    "programme": "both",
    "explanation": "The Precautionary Principle mandates taking preventive action in the face of scientific uncertainty; shifting the burden of proof to proponents of an activity; exploring a wide range of alternatives; and increasing public participation.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-054-a",
        "text": "Precautionary measures should be taken despite scientific uncertainty",
        "is_correct": true
      },
      {
        "id": "comm-sba-054-b",
        "text": "No public health regulation should ever lack absolute certainty",
        "is_correct": false
      },
      {
        "id": "comm-sba-054-c",
        "text": "Industrial chemicals are presumed safe until fatalities occur",
        "is_correct": false
      },
      {
        "id": "comm-sba-054-d",
        "text": "Officers must obtain formal judicial warrants before inspections",
        "is_correct": false
      },
      {
        "id": "comm-sba-054-e",
        "text": "Quarantine can only be applied after epidemic infection peaks",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-055",
    "stem": "What are the six essential components of the epidemiological chain of infection?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "The chain of infection consists of: 1) Infectious Agent; 2) Reservoir; 3) Portal of Exit; 4) Mode of Transmission; 5) Portal of Entry; 6) Susceptible Host. Public health control breaks any one of these links.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-055-d",
        "text": "Fever, rash, cough, diarrhea, vomiting, and systemic sepsis",
        "is_correct": false
      },
      {
        "id": "comm-sba-055-b",
        "text": "Bacteria, virus, fungus, protozoa, prion, and helminth",
        "is_correct": false
      },
      {
        "id": "comm-sba-055-a",
        "text": "Agent, reservoir, exit portal, transmission, entry portal, host",
        "is_correct": true
      },
      {
        "id": "comm-sba-055-c",
        "text": "Incubation, prodrome, illness, decline, convalescence, resolution",
        "is_correct": false
      },
      {
        "id": "comm-sba-055-e",
        "text": "Isolation, quarantine, treatment, vaccination, tracing, vector",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-056",
    "stem": "What is the primary epidemiological distinction between isolation and quarantine?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "Isolation applies to individuals known to be infected and contagious, preventing transmission. Quarantine applies to asymptomatic individuals exposed to a contagious agent for the duration of the maximum incubation period.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-056-a",
        "text": "Isolation separates the sick; quarantine restricts exposed well persons",
        "is_correct": true
      },
      {
        "id": "comm-sba-056-d",
        "text": "Isolation lasts forty days; quarantine lasts exactly seven days",
        "is_correct": false
      },
      {
        "id": "comm-sba-056-e",
        "text": "Isolation targets airborne viruses; quarantine targets toxins",
        "is_correct": false
      },
      {
        "id": "comm-sba-056-b",
        "text": "Isolation is applied to animals; quarantine is for humans only",
        "is_correct": false
      },
      {
        "id": "comm-sba-056-c",
        "text": "Isolation is completely voluntary; quarantine is always forced",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-057",
    "stem": "Which infectious human disease was officially declared eradicated in 1980?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "Smallpox was officially certified eradicated in 1980 following a global ring vaccination campaign led by WHO. (Rinderpest, a bovine disease, was eradicated in 2011; polio and dracunculiasis are close to eradication).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-057-c",
        "text": "Measles virus infection",
        "is_correct": false
      },
      {
        "id": "comm-sba-057-a",
        "text": "Smallpox variola virus",
        "is_correct": true
      },
      {
        "id": "comm-sba-057-b",
        "text": "Poliomyelitis infection",
        "is_correct": false
      },
      {
        "id": "comm-sba-057-d",
        "text": "Dracunculiasis disease",
        "is_correct": false
      },
      {
        "id": "comm-sba-057-e",
        "text": "Yellow fever infection",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-058",
    "stem": "Why was smallpox successfully eradicated unlike influenza or rabies?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "Eradication is feasible when: 1) humans are essential for transmission (no animal reservoir); 2) diagnostic tools are sensitive and specific; 3) effective intervention exists (vaccine); 4) no long-term asymptomatic carriage.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-058-a",
        "text": "Human reservoir, lack of carriers, stable virus, effective vaccine",
        "is_correct": true
      },
      {
        "id": "comm-sba-058-d",
        "text": "Penicillin treatment cured all cases within twenty-four hours",
        "is_correct": false
      },
      {
        "id": "comm-sba-058-e",
        "text": "Transmission occurred via a single eradicated mosquito vector",
        "is_correct": false
      },
      {
        "id": "comm-sba-058-b",
        "text": "Infection was transmitted exclusively through drinking water",
        "is_correct": false
      },
      {
        "id": "comm-sba-058-c",
        "text": "It possessed an exceptionally low reproduction rate below 0.5",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-059",
    "stem": "What is the primary infectious disease managed using the DOTS strategy?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "DOTS is the WHO strategy for TB control: 1) political commitment; 2) microscopy diagnosis; 3) standardized supervised treatment (direct observation of ingestion); 4) uninterrupted drug supply; 5) standardized recording and reporting.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-059-e",
        "text": "Leprosy bacterial infection",
        "is_correct": false
      },
      {
        "id": "comm-sba-059-d",
        "text": "Schistosomiasis infection",
        "is_correct": false
      },
      {
        "id": "comm-sba-059-b",
        "text": "Human immunodeficiency virus",
        "is_correct": false
      },
      {
        "id": "comm-sba-059-c",
        "text": "Hepatitis C virus infection",
        "is_correct": false
      },
      {
        "id": "comm-sba-059-a",
        "text": "Tuberculosis lung infection",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-060",
    "stem": "What is the primary biological vector responsible for transmitting Human Malaria (Plasmodium falciparum)?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "Human malaria is transmitted exclusively by the bite of an infective female Anopheles mosquito, which bites primarily between dusk and dawn. Vector control includes ITNs and indoor residual spraying (IRS).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-060-d",
        "text": "Glossina species (Tsetse fly, transmits African trypanosomiasis)",
        "is_correct": false
      },
      {
        "id": "comm-sba-060-e",
        "text": "Phlebotomus sandfly (transmits Leishmaniasis)",
        "is_correct": false
      },
      {
        "id": "comm-sba-060-b",
        "text": "Aedes aegypti mosquito (transmits Dengue, Zika, Yellow Fever, Chikungunya)",
        "is_correct": false
      },
      {
        "id": "comm-sba-060-c",
        "text": "Culex pipiens mosquito (transmits West Nile virus, lymphatic filariasis)",
        "is_correct": false
      },
      {
        "id": "comm-sba-060-a",
        "text": "Female Anopheles mosquito",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-061",
    "stem": "Through which two main mechanisms do long-lasting insecticidal nets protect against malaria?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "LLINs treated with pyrethroid insecticides provide a physical barrier while sleeping and kill mosquitoes that land on the netting, providing personal protection and a community-wide mosquito population reduction.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-061-e",
        "text": "Vaccinating sleepers via transdermal absorption of proteins",
        "is_correct": false
      },
      {
        "id": "comm-sba-061-a",
        "text": "Physical barrier and chemical killing of vector mosquitoes",
        "is_correct": true
      },
      {
        "id": "comm-sba-061-b",
        "text": "Purifying ambient bedroom air via high ionic discharge",
        "is_correct": false
      },
      {
        "id": "comm-sba-061-c",
        "text": "Attracting vector mosquitoes into a lethal electrical grid",
        "is_correct": false
      },
      {
        "id": "comm-sba-061-d",
        "text": "Releasing sterile male mosquitoes into the sleeping area",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-062",
    "stem": "Which six childhood infectious diseases were initially targeted by the EPI in 1974?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "The original EPI six target diseases were: TB (BCG), Diphtheria, Pertussis, Tetanus (DTP), Polio (OPV), and Measles. Additional vaccines (HepB, Hib, PCV, Rotavirus, HPV) have since been integrated.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-062-c",
        "text": "Smallpox, rabies, rubella, mumps, varicella, and meningitis",
        "is_correct": false
      },
      {
        "id": "comm-sba-062-b",
        "text": "HIV, hepatitis B, rotavirus, malaria, cholera, and typhoid",
        "is_correct": false
      },
      {
        "id": "comm-sba-062-e",
        "text": "Pneumococcus, HPV, influenza, COVID-19, RSV, and hepatitis A",
        "is_correct": false
      },
      {
        "id": "comm-sba-062-a",
        "text": "Tuberculosis, diphtheria, pertussis, tetanus, polio, measles",
        "is_correct": true
      },
      {
        "id": "comm-sba-062-d",
        "text": "Yellow fever, dengue, Japanese encephalitis, plague, typhus",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-063",
    "stem": "What is the primary purpose of the cold chain in immunization logistics?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "The vaccine cold chain is a continuous network of refrigerators, cold boxes, and temperature monitors maintaining vaccines at recommended temperatures (+2°C to +8°C for most; -20°C for OPV/yellow fever) to preserve immunogenicity.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-063-e",
        "text": "Shipping vaccines exclusively by refrigerated cargo submarines",
        "is_correct": false
      },
      {
        "id": "comm-sba-063-d",
        "text": "Freezing reconstituted live viral vaccines overnight before use",
        "is_correct": false
      },
      {
        "id": "comm-sba-063-c",
        "text": "Administering ice packs to infants prior to intramuscular injection",
        "is_correct": false
      },
      {
        "id": "comm-sba-063-b",
        "text": "Storing vaccines in liquid nitrogen at cryogenic levels safely",
        "is_correct": false
      },
      {
        "id": "comm-sba-063-a",
        "text": "Maintaining required storage temperatures to preserve potency",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-064",
    "stem": "Which childhood vaccine consists of a live attenuated bacterial strain administered at birth?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "BCG is a live attenuated strain of Mycobacterium bovis administered intradermally at birth over the left deltoid, protecting infants against disseminated TB and tuberculous meningitis.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-064-c",
        "text": "Hepatitis B recombinant vaccine",
        "is_correct": false
      },
      {
        "id": "comm-sba-064-b",
        "text": "Diphtheria tetanus pertussis vaccine",
        "is_correct": false
      },
      {
        "id": "comm-sba-064-e",
        "text": "Pneumococcal conjugate vaccine",
        "is_correct": false
      },
      {
        "id": "comm-sba-064-d",
        "text": "Haemophilus influenzae b vaccine",
        "is_correct": false
      },
      {
        "id": "comm-sba-064-a",
        "text": "Bacille Calmette-Guérin vaccine",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-065",
    "stem": "Measles is one of the most contagious human pathogens known, possessing an estimated Basic Reproduction Number (R0) of:",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "Measles is transmitted via fine airborne droplet nuclei that linger in room air for up to 2 hours, resulting in an R0 of 12-18 and requiring a herd immunity threshold of 92-95%.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-065-c",
        "text": "0.8 to 1.0",
        "is_correct": false
      },
      {
        "id": "comm-sba-065-b",
        "text": "1.5 to 2.5 (similar to seasonal influenza)",
        "is_correct": false
      },
      {
        "id": "comm-sba-065-d",
        "text": "3.0 to 4.0",
        "is_correct": false
      },
      {
        "id": "comm-sba-065-a",
        "text": "12 to 18",
        "is_correct": true
      },
      {
        "id": "comm-sba-065-e",
        "text": "Over 50",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-066",
    "stem": "What is required for post-exposure prophylaxis following a category III rabid animal bite?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "Category III rabies exposure requires: 1) vigorous washing with soap/running water for 15 minutes; 2) Rabies Immunoglobulin (RIG) infiltrated into/around the wound; 3) full active rabies vaccine series (days 0, 3, 7, 14).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-066-b",
        "text": "Oral amoxicillin-clavulanate therapy alone for seven days",
        "is_correct": false
      },
      {
        "id": "comm-sba-066-c",
        "text": "Immediate wound cauterization with silver nitrate crystals",
        "is_correct": false
      },
      {
        "id": "comm-sba-066-e",
        "text": "Administering intravenous acyclovir within four hours",
        "is_correct": false
      },
      {
        "id": "comm-sba-066-a",
        "text": "Wound washing, rabies immunoglobulin, and vaccine course",
        "is_correct": true
      },
      {
        "id": "comm-sba-066-d",
        "text": "Tight wound suturing and observation for ten days",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-067",
    "stem": "What is the single most important life-saving intervention during a cholera outbreak?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "Over 80% of cholera cases can be successfully treated with simple Oral Rehydration Salts (ORS); severe shock requires rapid IV crystalloid (Ringer's lactate). Antibiotics (doxycycline/azithromycin) are adjunctive.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-067-d",
        "text": "Total closure of all regional agricultural produce markets",
        "is_correct": false
      },
      {
        "id": "comm-sba-067-c",
        "text": "Mass parenteral vaccination using whole-cell killed vaccines",
        "is_correct": false
      },
      {
        "id": "comm-sba-067-e",
        "text": "Surgical diversion of municipal sewage into river channels",
        "is_correct": false
      },
      {
        "id": "comm-sba-067-b",
        "text": "Immediate administration of broad-spectrum cephalosporins",
        "is_correct": false
      },
      {
        "id": "comm-sba-067-a",
        "text": "Prompt rehydration therapy using oral salts and IV fluids",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-068",
    "stem": "How is Trachoma controlled using the WHO 'SAFE' strategy?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "The WHO SAFE strategy for trachoma elimination: S = Surgery (for in-turned eyelashes/trichiasis); A = Antibiotics (mass distribution of oral azithromycin); F = Facial cleanliness; E = Environmental improvements (water and latrines).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-068-a",
        "text": "Surgery, antibiotics, facial cleanliness, and environmental improvement",
        "is_correct": true
      },
      {
        "id": "comm-sba-068-b",
        "text": "Screening, antivirals, fumigation, and health education programs",
        "is_correct": false
      },
      {
        "id": "comm-sba-068-c",
        "text": "Sanitation, anthelminthics, fogging, and topical eye drops",
        "is_correct": false
      },
      {
        "id": "comm-sba-068-d",
        "text": "Supplements, air filtration, vector trapping, and enucleation",
        "is_correct": false
      },
      {
        "id": "comm-sba-068-e",
        "text": "Sterilization, antibiotics, face masks, and surgical evacuation",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-069",
    "stem": "Mass Drug Administration of Ivermectin is the cornerstone of the global campaign to eliminate which Neglected Tropical Disease?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "Annual or biannual community-directed treatment with Ivermectin (Mectizan) paralyzes and kills Onchocerca volvulus microfilariae, halting transmission and preventing severe skin disease and irreversible blindness.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-069-e",
        "text": "Dracunculiasis caused by Guinea worm",
        "is_correct": false
      },
      {
        "id": "comm-sba-069-d",
        "text": "Chagas disease caused by trypanosomes",
        "is_correct": false
      },
      {
        "id": "comm-sba-069-c",
        "text": "Visceral leishmaniasis caused by parasites",
        "is_correct": false
      },
      {
        "id": "comm-sba-069-b",
        "text": "African trypanosomiasis transmitted by flies",
        "is_correct": false
      },
      {
        "id": "comm-sba-069-a",
        "text": "Onchocerciasis transmitted by blackflies",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-070",
    "stem": "What is the primary objective of Antimicrobial Stewardship programs in healthcare facilities?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "Antimicrobial stewardship promotes the appropriate use of antimicrobials (right drug, right dose, right route, right duration) to improve patient outcomes, reduce adverse events, and combat bacterial drug resistance.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-070-c",
        "text": "Require laboratory culture confirmation before administering empirical therapy",
        "is_correct": false
      },
      {
        "id": "comm-sba-070-a",
        "text": "Optimize selection, dosing, duration, and route of antimicrobial therapy",
        "is_correct": true
      },
      {
        "id": "comm-sba-070-e",
        "text": "Substitute homeopathic preparations for all surgical prophylaxis regimens",
        "is_correct": false
      },
      {
        "id": "comm-sba-070-d",
        "text": "Ensure that pharmaceutical sales representatives select inpatient regimens",
        "is_correct": false
      },
      {
        "id": "comm-sba-070-b",
        "text": "Completely ban the use of all antibiotics in intensive care units",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-071",
    "stem": "What do the '95-95-95' global targets established by UNAIDS for HIV control aim to achieve?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "UNAIDS fast-track targets: 95% of all people living with HIV diagnosed; 95% of diagnosed on sustained ART; 95% of people on ART virally suppressed (undetectable = untransmittable, U=U).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-071-a",
        "text": "95% diagnosed, 95% on antiretroviral therapy, and 95% virally suppressed",
        "is_correct": true
      },
      {
        "id": "comm-sba-071-d",
        "text": "95% tested monthly, 95% vitamin compliance, and 95% survival rates",
        "is_correct": false
      },
      {
        "id": "comm-sba-071-c",
        "text": "95% adolescent abstinence, 95% marriage rate, and 95% circumcision",
        "is_correct": false
      },
      {
        "id": "comm-sba-071-e",
        "text": "95% domestic funding, 95% generic procurement, and 95% rural clinics",
        "is_correct": false
      },
      {
        "id": "comm-sba-071-b",
        "text": "95% condom cost reduction, 95% clinic attendance, and 95% cure rate",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-072",
    "stem": "Which international legal agreement establishes binding obligations on member countries to detect, assess, and report public health emergencies?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Communicable Disease Control",
    "programme": "both",
    "explanation": "The International Health Regulations (IHR 2005) is an overarching legal framework coordinated by the WHO requiring states to maintain core surveillance and response capacities and notify events that may constitute a PHEIC.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-072-a",
        "text": "International Health Regulations",
        "is_correct": true
      },
      {
        "id": "comm-sba-072-b",
        "text": "Geneva Convention on Medical Neutrality",
        "is_correct": false
      },
      {
        "id": "comm-sba-072-c",
        "text": "Declaration of Helsinki on Bioethics",
        "is_correct": false
      },
      {
        "id": "comm-sba-072-d",
        "text": "Nuremberg Code on Human Experimentation",
        "is_correct": false
      },
      {
        "id": "comm-sba-072-e",
        "text": "Kyoto Protocol on Environmental Emissions",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-073",
    "stem": "According to the World Health Organization, what four disease groups account for over 80% of all premature non-communicable disease deaths globally?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "The four main NCD groups are Cardiovascular diseases (heart attacks/stroke), Cancers, Chronic respiratory diseases (COPD/asthma), and Diabetes, sharing four behavioral risk factors (tobacco, unhealthy diet, physical inactivity, alcohol).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-073-d",
        "text": "Obesity, gout, gallstones, and peptic ulcer disease",
        "is_correct": false
      },
      {
        "id": "comm-sba-073-a",
        "text": "Cardiovascular diseases, cancers, chronic respiratory diseases, and diabetes",
        "is_correct": true
      },
      {
        "id": "comm-sba-073-b",
        "text": "Alzheimer disease, osteoarthritis, cirrhosis, and renal failure",
        "is_correct": false
      },
      {
        "id": "comm-sba-073-e",
        "text": "Cataracts, glaucoma, hearing loss, and macular degeneration",
        "is_correct": false
      },
      {
        "id": "comm-sba-073-c",
        "text": "Depression, schizophrenia, bipolar disorder, and generalized anxiety",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-074",
    "stem": "What are the four shared, modifiable behavioral risk factors that drive the global pandemic of Non-Communicable Diseases?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "The WHO '4x4 framework' targets the 4 major NCDs driven by 4 key modifiable behaviors: tobacco use, physical inactivity, harmful alcohol use, and unhealthy diets (high sodium, saturated/trans fats, and refined sugars).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-074-c",
        "text": "Air travel, Urban living, Use of cellular phones, and Shift work",
        "is_correct": false
      },
      {
        "id": "comm-sba-074-b",
        "text": "Poor dental hygiene, Lack of sleep, Stress, and Sun exposure",
        "is_correct": false
      },
      {
        "id": "comm-sba-074-e",
        "text": "Vitamin deficiency, Bacterial carriage, Inadequate healthcare, and Low income",
        "is_correct": false
      },
      {
        "id": "comm-sba-074-a",
        "text": "Tobacco use, Unhealthy diet, Physical inactivity, and Harmful use of alcohol",
        "is_correct": true
      },
      {
        "id": "comm-sba-074-d",
        "text": "Caffeine consumption, High salt intake, Obesity, and Low water intake",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-075",
    "stem": "The diagnosis of Essential Hypertension in an adult (according to WHO/ISH guidelines) is established when clinic blood pressure on repeat visits is:",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "Hypertension is defined as persistent office SBP ≥ 140 mmHg and/or DBP ≥ 90 mmHg on at least 2 occasions, or daytime ambulatory/home average ≥ 135/85 mmHg.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-075-e",
        "text": "Mean arterial pressure >= 90 mmHg",
        "is_correct": false
      },
      {
        "id": "comm-sba-075-b",
        "text": "Systolic >= 120 mmHg and/or Diastolic >= 80 mmHg",
        "is_correct": false
      },
      {
        "id": "comm-sba-075-a",
        "text": "Systolic Blood Pressure >= 140 mmHg and/or Diastolic Blood Pressure >= 90 mmHg",
        "is_correct": true
      },
      {
        "id": "comm-sba-075-d",
        "text": "Systolic >= 180 mmHg and/or Diastolic >= 110 mmHg on a single emergency measurement",
        "is_correct": false
      },
      {
        "id": "comm-sba-075-c",
        "text": "Systolic >= 160 mmHg and/or Diastolic >= 100 mmHg",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-076",
    "stem": "What dietary intervention has been proven in randomized trials to lower systolic blood pressure by up to 11 mmHg in hypertensive individuals?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "The DASH diet (rich in potassium, calcium, magnesium, and dietary fiber, combined with dietary sodium restriction <2,300 mg/day) produces substantial blood pressure reductions comparable to single-drug pharmacotherapy.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-076-a",
        "text": "Dietary Approaches to Stop Hypertension diet",
        "is_correct": true
      },
      {
        "id": "comm-sba-076-d",
        "text": "High-protein Atkins diet with unrestricted red meat",
        "is_correct": false
      },
      {
        "id": "comm-sba-076-e",
        "text": "Intermittent fasting protocol without sodium restriction",
        "is_correct": false
      },
      {
        "id": "comm-sba-076-b",
        "text": "Strict ketogenic diet high in fat and low in carbs",
        "is_correct": false
      },
      {
        "id": "comm-sba-076-c",
        "text": "Pure carnivore diet consisting only of animal products",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-077",
    "stem": "According to WHO criteria, what fasting plasma glucose and glycated hemoglobin thresholds define diabetes mellitus?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "Diagnostic criteria for diabetes: 1) Fasting plasma glucose ≥ 7.0 mmol/L (126 mg/dL); OR 2) 2-hour post-75g oral glucose tolerance test ≥ 11.1 mmol/L (200 mg/dL); OR 3) HbA1c ≥ 6.5% (48 mmol/mol); OR 4) random glucose ≥ 11.1 mmol/L with symptoms.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-077-c",
        "text": "Fasting glucose >= 11.1 mmol/L or glycated hemoglobin >= 8.0%",
        "is_correct": false
      },
      {
        "id": "comm-sba-077-b",
        "text": "Fasting glucose >= 6.1 mmol/L or glycated hemoglobin >= 6.0%",
        "is_correct": false
      },
      {
        "id": "comm-sba-077-a",
        "text": "Fasting glucose >= 7.0 mmol/L or glycated hemoglobin >= 6.5%",
        "is_correct": true
      },
      {
        "id": "comm-sba-077-e",
        "text": "Post-load glucose >= 7.8 mmol/L and normal fasting levels",
        "is_correct": false
      },
      {
        "id": "comm-sba-077-d",
        "text": "Fasting glucose >= 5.6 mmol/L or glycated hemoglobin >= 5.7%",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-078",
    "stem": "Which combination of clinical findings characterizes metabolic syndrome?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "Metabolic syndrome requires at least 3 of 5 criteria: 1) central obesity (waist circumference); 2) triglycerides ≥1.7 mmol/L (150 mg/dL); 3) low HDL (<1.0 mmol/L men, <1.3 women); 4) BP ≥130/85 mmHg; 5) fasting glucose ≥5.6 mmol/L.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-078-c",
        "text": "Elevated low-density and total cholesterol levels alone",
        "is_correct": false
      },
      {
        "id": "comm-sba-078-a",
        "text": "Central obesity, high triglycerides, low high-density lipids, and high glucose",
        "is_correct": true
      },
      {
        "id": "comm-sba-078-e",
        "text": "Elevated serum uric acid and recurrent renal stone formation",
        "is_correct": false
      },
      {
        "id": "comm-sba-078-d",
        "text": "Hypotension associated with recurrent hypoglycemia and weight loss",
        "is_correct": false
      },
      {
        "id": "comm-sba-078-b",
        "text": "Generalized subcutaneous obesity with completely normal lipid profiles",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-079",
    "stem": "What is the leading cause of preventable cancer deaths worldwide, accounting for over 85% of all lung cancer cases?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "Tobacco smoking is the single greatest preventable cause of cancer deaths globally, causing ~85% of lung cancers as well as oral, laryngeal, esophageal, bladder, pancreatic, and cervical malignancies.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-079-d",
        "text": "Occupational asbestos inhalation in industrial workers",
        "is_correct": false
      },
      {
        "id": "comm-sba-079-a",
        "text": "Cigarette smoking and secondhand tobacco smoke exposure",
        "is_correct": true
      },
      {
        "id": "comm-sba-079-b",
        "text": "Radon gas exposure in poorly ventilated basements",
        "is_correct": false
      },
      {
        "id": "comm-sba-079-e",
        "text": "Air pollution and fine particulate matter inhalation",
        "is_correct": false
      },
      {
        "id": "comm-sba-079-c",
        "text": "Dietary consumption of heavily processed red meat",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-080",
    "stem": "Which human virus is the primary causative agent of cervical cancer, and what preventive measure has revolutionized its global control?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "High-risk HPV oncotypes 16 and 18 cause >70% of cervical cancers via E6 and E7 oncoproteins (inactivating p53 and Rb). Routine vaccination of girls aged 9-14 prior to sexual debut and screening prevent virtually all cervical cancers.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-080-c",
        "text": "Human T-cell lymphotropic virus prevented by avoiding breastfeeding",
        "is_correct": false
      },
      {
        "id": "comm-sba-080-a",
        "text": "Human papillomavirus prevented by prophylactic adolescent vaccination",
        "is_correct": true
      },
      {
        "id": "comm-sba-080-e",
        "text": "Hepatitis C virus prevented by routine interferon injections",
        "is_correct": false
      },
      {
        "id": "comm-sba-080-b",
        "text": "Herpes simplex virus type 2 prevented by oral valacyclovir",
        "is_correct": false
      },
      {
        "id": "comm-sba-080-d",
        "text": "Epstein-Barr virus prevented by routine childhood tonsillectomy",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-081",
    "stem": "What is the recommended screening method for breast cancer that has been demonstrated to reduce mortality in women aged 50 to 69?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "Biennial screening mammography in women aged 50-69 reduces breast cancer mortality by ~20-25% through detecting small, non-palpable early invasive cancers and ductal carcinomas in situ (DCIS).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-081-a",
        "text": "Biennial screening mammography examinations",
        "is_correct": true
      },
      {
        "id": "comm-sba-081-d",
        "text": "Annual screening breast magnetic resonance imaging",
        "is_correct": false
      },
      {
        "id": "comm-sba-081-b",
        "text": "Monthly routine clinical breast examination by a physician",
        "is_correct": false
      },
      {
        "id": "comm-sba-081-e",
        "text": "Routine serum measurement of tumor markers CA 15-3 and CEA",
        "is_correct": false
      },
      {
        "id": "comm-sba-081-c",
        "text": "Daily self-breast examination performed in the shower",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-082",
    "stem": "Which modalities can be used for colorectal cancer screening in average-risk individuals beginning at age 45 to 50?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "Screening modalities with proven mortality benefit: stool-based tests (annual FIT detecting human hemoglobin) or structural exams (colonoscopy every 10 years or sigmoidoscopy every 5 years), enabling removal of premalignant adenomatous polyps.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-082-d",
        "text": "Digital rectal examination alone once every 5 years",
        "is_correct": false
      },
      {
        "id": "comm-sba-082-a",
        "text": "Fecal immunochemical testing or screening colonoscopy",
        "is_correct": true
      },
      {
        "id": "comm-sba-082-b",
        "text": "Annual diagnostic abdominal ultrasound examinations",
        "is_correct": false
      },
      {
        "id": "comm-sba-082-e",
        "text": "Barium enema radiography performed on an annual basis",
        "is_correct": false
      },
      {
        "id": "comm-sba-082-c",
        "text": "Serum carcinoembryonic antigen testing every 6 months",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-083",
    "stem": "Chronic Obstructive Pulmonary Disease (COPD) is characterized spirometrically by:",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "Post-bronchodilator FEV1/FVC < 0.70 confirms persistent, non-fully reversible airflow limitation diagnostic of COPD. Cigarette smoking is the predominant etiology in developed nations; biomass smoke exposure is major in developing nations.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-083-a",
        "text": "A persistent, post-bronchodilator FEV1/FVC ratio < 0.70 (70%)",
        "is_correct": true
      },
      {
        "id": "comm-sba-083-b",
        "text": "An increase in FEV1 > 12% and > 200 mL following inhaled salbutamol",
        "is_correct": false
      },
      {
        "id": "comm-sba-083-e",
        "text": "A diffusing capacity (DLCO) of greater than 120% of predicted",
        "is_correct": false
      },
      {
        "id": "comm-sba-083-c",
        "text": "A marked reduction in Vital Capacity with normal FEV1/FVC > 80%",
        "is_correct": false
      },
      {
        "id": "comm-sba-083-d",
        "text": "Isolated reduction in peak expiratory flow rate with normal spirometry",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-084",
    "stem": "In developing countries, exposure to household air pollution from burning solid fuels in unvented indoor cookstoves is a major risk factor for which conditions?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "Over 3 billion people rely on solid biomass fuels for indoor cooking. Inhaled carbon monoxide, fine particulates (PM2.5), and polycyclic hydrocarbons cause ~3-4 million premature deaths annually from COPD, childhood pneumonia, and stroke.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-084-d",
        "text": "Malignant melanoma of the cutaneous skin",
        "is_correct": false
      },
      {
        "id": "comm-sba-084-c",
        "text": "Primary colorectal adenocarcinoma",
        "is_correct": false
      },
      {
        "id": "comm-sba-084-b",
        "text": "Rheumatoid arthritis and systemic lupus erythematosus",
        "is_correct": false
      },
      {
        "id": "comm-sba-084-e",
        "text": "Acute appendicitis in young adult patients",
        "is_correct": false
      },
      {
        "id": "comm-sba-084-a",
        "text": "Chronic obstructive pulmonary disease and lower respiratory infections",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-085",
    "stem": "What is the primary intervention proven to slow the accelerated decline of lung function (FEV1) in patients with COPD?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "Smoking cessation is the ONLY intervention unequivocally demonstrated to alter the natural history of COPD, returning the annual rate of FEV1 decline from ~60-80 mL/year back toward the normal non-smoker rate (~25-30 mL/year).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-085-d",
        "text": "Long-term home oxygen therapy for 15 hours daily",
        "is_correct": false
      },
      {
        "id": "comm-sba-085-c",
        "text": "Inhaled corticosteroids",
        "is_correct": false
      },
      {
        "id": "comm-sba-085-e",
        "text": "Oral theophylline maintenance therapy",
        "is_correct": false
      },
      {
        "id": "comm-sba-085-b",
        "text": "Daily long-acting beta-agonist (LABA) therapy",
        "is_correct": false
      },
      {
        "id": "comm-sba-085-a",
        "text": "Smoking Cessation",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-086",
    "stem": "What is the leading cause of preventable adult chronic kidney disease worldwide?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "Diabetes mellitus (~40%) and hypertension (~30%) together account for over two-thirds of all end-stage renal disease cases globally, requiring public health focus on early screening (eGFR and urine albumin-to-creatinine ratio).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-086-a",
        "text": "Diabetic nephropathy and hypertensive nephrosclerosis",
        "is_correct": true
      },
      {
        "id": "comm-sba-086-c",
        "text": "Recurrent nephrolithiasis with bilateral staghorn calculi",
        "is_correct": false
      },
      {
        "id": "comm-sba-086-d",
        "text": "Drug-induced acute interstitial nephritis and toxicity",
        "is_correct": false
      },
      {
        "id": "comm-sba-086-b",
        "text": "Autosomal dominant polycystic kidney disease",
        "is_correct": false
      },
      {
        "id": "comm-sba-086-e",
        "text": "Congenital anomalies involving posterior urethral valves",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-087",
    "stem": "How is a Disability-Adjusted Life Year (DALY) calculated in the Global Burden of Disease study?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "One DALY represents the loss of the equivalent of one year of full health. DALY = YLL (number of deaths × remaining life expectancy) + YLD (incident cases × duration × disability weight from 0 to 1).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-087-a",
        "text": "Sum of years of life lost and years lived with disability",
        "is_correct": true
      },
      {
        "id": "comm-sba-087-c",
        "text": "Life expectancy at birth minus the current age of the patient",
        "is_correct": false
      },
      {
        "id": "comm-sba-087-b",
        "text": "Quality-adjusted life years divided by gross domestic product",
        "is_correct": false
      },
      {
        "id": "comm-sba-087-d",
        "text": "Total healthcare expenditures spent during final year of life",
        "is_correct": false
      },
      {
        "id": "comm-sba-087-e",
        "text": "Hospital readmission rate multiplied by average length of stay",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-088",
    "stem": "What is the primary public health strategy utilized to combat iodine deficiency disorders globally?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "Universal Salt Iodization (USI) is the most cost-effective and sustainable intervention to eliminate iodine deficiency, preventing endemic goitre, spontaneous abortion, stillbirth, and irreversible mental impairment (cretinism).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-088-a",
        "text": "Universal salt iodization programs across all domestic retail markets",
        "is_correct": true
      },
      {
        "id": "comm-sba-088-e",
        "text": "Injecting iodized poppy seed oil to all pregnant women intramuscularly",
        "is_correct": false
      },
      {
        "id": "comm-sba-088-c",
        "text": "Adding concentrated iodine solutions to communal water reservoirs annually",
        "is_correct": false
      },
      {
        "id": "comm-sba-088-b",
        "text": "Distributing daily multivitamin tablets to schoolchildren in endemic zones",
        "is_correct": false
      },
      {
        "id": "comm-sba-088-d",
        "text": "Promoting exclusive consumption of marine seafood within coastal regions",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-089",
    "stem": "Which public health intervention has successfully reduced the population incidence of neural tube defects?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "Mandatory folic acid fortification of enriched cereal grain products (flour, cornmeal) ensures periconceptional folate availability before women even know they are pregnant, reducing spina bifida and anencephaly by 30-50%.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-089-d",
        "text": "Encouraging pregnant women to avoid direct sunlight during the first trimester",
        "is_correct": false
      },
      {
        "id": "comm-sba-089-c",
        "text": "Screening all pregnant women via routine amniocentesis at eight weeks",
        "is_correct": false
      },
      {
        "id": "comm-sba-089-b",
        "text": "Supplementing municipal public drinking water systems with vitamin B12",
        "is_correct": false
      },
      {
        "id": "comm-sba-089-e",
        "text": "Enforcing strict bans against the use of paracetamol during gestation",
        "is_correct": false
      },
      {
        "id": "comm-sba-089-a",
        "text": "Mandatory fortification of staple wheat flour and cereal grains with folic acid",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-090",
    "stem": "What does a standardized cardiovascular risk scoring tool estimate for a patient?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Non-communicable Diseases",
    "programme": "both",
    "explanation": "Total cardiovascular risk assessment models integrate age, sex, smoking, systolic BP, total cholesterol (or BMI), and diabetes status to calculate 10-year risk, guiding cost-effective allocation of statin and antihypertensive therapy.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-090-d",
        "text": "The likelihood of surviving sudden cardiac arrest without bystander CPR",
        "is_correct": false
      },
      {
        "id": "comm-sba-090-e",
        "text": "The exact age at which a patient will require permanent pacemaker insertion",
        "is_correct": false
      },
      {
        "id": "comm-sba-090-c",
        "text": "The probability of finding coronary artery stenosis exceeding seventy percent",
        "is_correct": false
      },
      {
        "id": "comm-sba-090-b",
        "text": "The lifetime cumulative risk of developing essential hypertension alone",
        "is_correct": false
      },
      {
        "id": "comm-sba-090-a",
        "text": "The ten-year probability of experiencing a major cardiovascular event",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-091",
    "stem": "What is the official World Health Organization definition of the maternal mortality ratio?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "MMR = (Maternal deaths / Total live births) × 100,000. It measures the obstetric risk of death per pregnancy. Maternal Mortality Rate = (Maternal deaths / Women of reproductive age 15-49) × 1,000.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-091-b",
        "text": "The number of maternal deaths per one thousand women of reproductive age",
        "is_correct": false
      },
      {
        "id": "comm-sba-091-c",
        "text": "The proportion of all deaths in adult women caused by pregnancy complications",
        "is_correct": false
      },
      {
        "id": "comm-sba-091-a",
        "text": "The number of maternal deaths per one hundred thousand live births",
        "is_correct": true
      },
      {
        "id": "comm-sba-091-e",
        "text": "The number of maternal deaths recorded per ten thousand hospital deliveries",
        "is_correct": false
      },
      {
        "id": "comm-sba-091-d",
        "text": "The total number of stillbirths per one thousand total births recorded",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-092",
    "stem": "How is a maternal death officially defined according to the International Classification of Diseases?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "Maternal death is death during pregnancy or up to 42 days post-pregnancy from obstetric causes (direct like hemorrhage, preeclampsia; indirect like cardiac disease aggravated by pregnancy), excluding accidental/incidental causes (trauma).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-092-e",
        "text": "The death of a fetus before complete expulsion or extraction from the mother",
        "is_correct": false
      },
      {
        "id": "comm-sba-092-d",
        "text": "The death of a mother occurring between forty-three days and one year postpartum",
        "is_correct": false
      },
      {
        "id": "comm-sba-092-c",
        "text": "The death of a pregnant woman resulting from a motor vehicle collision",
        "is_correct": false
      },
      {
        "id": "comm-sba-092-b",
        "text": "The death of any woman of reproductive age regardless of the underlying cause",
        "is_correct": false
      },
      {
        "id": "comm-sba-092-a",
        "text": "Death of a woman during pregnancy or shortly after from related complications",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-093",
    "stem": "What is the SINGLE leading direct medical cause of maternal mortality worldwide, particularly in low-income countries?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "Postpartum hemorrhage (PPH, blood loss ≥500 mL following vaginal delivery or ≥1000 mL following cesarean) accounts for ~27% of global maternal deaths, primarily due to uterine atony.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-093-d",
        "text": "Complications of unsafe abortion",
        "is_correct": false
      },
      {
        "id": "comm-sba-093-a",
        "text": "Postpartum Hemorrhage (PPH)",
        "is_correct": true
      },
      {
        "id": "comm-sba-093-b",
        "text": "Eclampsia and severe preeclampsia",
        "is_correct": false
      },
      {
        "id": "comm-sba-093-e",
        "text": "Obstructed labor and uterine rupture",
        "is_correct": false
      },
      {
        "id": "comm-sba-093-c",
        "text": "Puerperal sepsis (systemic infection)",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-094",
    "stem": "Which prophylactic intervention represents the gold standard for active management of the third stage of labor?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "Prophylactic administration of oxytocin (10 IU IM or IV) immediately after delivery of the infant is the single most effective intervention to promote uterine contraction and prevent atonic PPH.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-094-d",
        "text": "Continuous intravenous infusion of unfractionated heparin to prevent stasis",
        "is_correct": false
      },
      {
        "id": "comm-sba-094-e",
        "text": "Application of high-force fundal pressure using the Kristeller maneuver",
        "is_correct": false
      },
      {
        "id": "comm-sba-094-a",
        "text": "Administration of a prophylactic uterotonic drug immediately following delivery",
        "is_correct": true
      },
      {
        "id": "comm-sba-094-b",
        "text": "Routine manual exploration of the uterine cavity following placental expulsion",
        "is_correct": false
      },
      {
        "id": "comm-sba-094-c",
        "text": "Immediate clamping and cutting of the umbilical cord within five seconds",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-095",
    "stem": "What is the minimum recommended number of antenatal care contacts during a normal pregnancy?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "The 2016 WHO ANC model recommends a minimum of 8 contacts: 1st contact in first trimester (up to 12 weeks), two in second trimester (at 20 and 26 weeks), and five in third trimester (at 30, 34, 36, 38, and 40 weeks).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-095-d",
        "text": "Monthly clinical visits scheduled exclusively after delivery has occurred",
        "is_correct": false
      },
      {
        "id": "comm-sba-095-c",
        "text": "Weekly clinical visits beginning strictly from the fourth week of gestation",
        "is_correct": false
      },
      {
        "id": "comm-sba-095-b",
        "text": "At least two clinical visits scheduled during the third trimester of pregnancy",
        "is_correct": false
      },
      {
        "id": "comm-sba-095-a",
        "text": "At least eight scheduled clinical contacts throughout the gestational period",
        "is_correct": true
      },
      {
        "id": "comm-sba-095-e",
        "text": "One comprehensive clinical visit conducted at the exact onset of true labor",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-096",
    "stem": "Infant Mortality Rate (IMR) is defined as:",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "IMR = (Deaths of children < 1 year / Total live births) × 1,000. It is a sensitive indicator of general community health, socioeconomic development, maternal education, and environmental sanitation.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-096-b",
        "text": "The number of deaths between 1 and 5 years of age per 1,000 children",
        "is_correct": false
      },
      {
        "id": "comm-sba-096-d",
        "text": "The number of fetal deaths weighing > 500 grams per 1,000 total births",
        "is_correct": false
      },
      {
        "id": "comm-sba-096-a",
        "text": "The number of deaths of infants under 1 year of age per 1,000 Live Births in a given year",
        "is_correct": true
      },
      {
        "id": "comm-sba-096-e",
        "text": "The percentage of infants who die from infectious pneumonia",
        "is_correct": false
      },
      {
        "id": "comm-sba-096-c",
        "text": "The number of deaths within the first 28 days of life per 1,000 live births (Neonatal Mortality Rate)",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-097",
    "stem": "During which specific time window do infant deaths define neonatal mortality?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "Neonatal mortality covers the first 28 days of life. Early neonatal = days 0-6; Late neonatal = days 7-27. Neonatal deaths account for ~47% of all under-5 child deaths globally, primarily from prematurity, birth asphyxia, and sepsis.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-097-e",
        "text": "Exclusively during the first twenty-four hours following live birth",
        "is_correct": false
      },
      {
        "id": "comm-sba-097-a",
        "text": "Within the first twenty-eight completed days of an infant's life",
        "is_correct": true
      },
      {
        "id": "comm-sba-097-d",
        "text": "Throughout the duration of the second year of an infant's life",
        "is_correct": false
      },
      {
        "id": "comm-sba-097-b",
        "text": "Within the first seven completed days of life to measure early mortality",
        "is_correct": false
      },
      {
        "id": "comm-sba-097-c",
        "text": "Between twenty-eight days and one full year of age to track late deaths",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-098",
    "stem": "What are the three leading causes of neonatal death worldwide?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "Nearly 80% of all neonatal deaths result from three preventable conditions: complications of prematurity (~35%), intrapartum-related complications/asphyxia (~24%), and neonatal sepsis/infections (~15%).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-098-b",
        "text": "Congenital heart disease, childhood leukemia, and sudden infant death syndrome",
        "is_correct": false
      },
      {
        "id": "comm-sba-098-e",
        "text": "Severe protein-energy malnutrition, clinical scurvy, and infantile rickets",
        "is_correct": false
      },
      {
        "id": "comm-sba-098-a",
        "text": "Preterm birth complications, intrapartum events, and neonatal infections",
        "is_correct": true
      },
      {
        "id": "comm-sba-098-c",
        "text": "Acute viral gastroenteritis, acute malaria, and severe measles infection",
        "is_correct": false
      },
      {
        "id": "comm-sba-098-d",
        "text": "Accidental physical trauma, accidental poisoning, and accidental drowning",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-099",
    "stem": "What is the current World Health Organization recommendation regarding exclusive breastfeeding?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "Exclusive breastfeeding for 6 months provides optimal infant nutrition, delivers maternal antibodies (sIgA) that protect against diarrhea and respiratory infections, and reduces infant mortality.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-099-d",
        "text": "Introducing solid cereal porridge alongside breast milk at two months",
        "is_correct": false
      },
      {
        "id": "comm-sba-099-c",
        "text": "Alternating breast milk and commercial formula from day one of life",
        "is_correct": false
      },
      {
        "id": "comm-sba-099-e",
        "text": "Stopping all breastfeeding immediately when the infant cuts their first tooth",
        "is_correct": false
      },
      {
        "id": "comm-sba-099-b",
        "text": "Exclusive breastfeeding for two weeks followed by transition to cow milk",
        "is_correct": false
      },
      {
        "id": "comm-sba-099-a",
        "text": "Exclusive breastfeeding for the first six months with continued feeding",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-100",
    "stem": "What core clinical components constitute Kangaroo Mother Care for vulnerable infants?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "Kangaroo Mother Care (KMC) promotes thermal regulation (preventing hypothermia), encourages exclusive breastfeeding, decreases severe infections, improves bonding, and significantly reduces mortality in preterm/LBW infants.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-100-e",
        "text": "Swaddling the infant in multiple wool blankets inside a darkened nursery",
        "is_correct": false
      },
      {
        "id": "comm-sba-100-a",
        "text": "Skin-to-skin contact, exclusive breastfeeding, and early discharge",
        "is_correct": true
      },
      {
        "id": "comm-sba-100-b",
        "text": "Placing the infant in a closed radiant warmer incubator for thirty days",
        "is_correct": false
      },
      {
        "id": "comm-sba-100-c",
        "text": "Administering high-dose intravenous amino acids without enteral feeds",
        "is_correct": false
      },
      {
        "id": "comm-sba-100-d",
        "text": "Immediate transfer to a specialized tertiary neonatal intensive care unit",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-101",
    "stem": "What is the primary clinical purpose of a partograph during intrapartum obstetric care?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "The partograph tracks active labor progress. When the cervical dilatation curve crosses the 'Alert Line' (normal rate 1 cm/hr), it warns of prolonged labor; reaching the 'Action Line' mandates obstetric intervention to prevent rupture.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-101-b",
        "text": "A genetic pedigree chart tracking inherited maternal metabolic disorders",
        "is_correct": false
      },
      {
        "id": "comm-sba-101-d",
        "text": "A financial ledger itemizing hospital delivery charges for billing",
        "is_correct": false
      },
      {
        "id": "comm-sba-101-c",
        "text": "An ultrasound report documenting fetal biparietal diameter measurements",
        "is_correct": false
      },
      {
        "id": "comm-sba-101-a",
        "text": "A graphical record of labor progress to detect obstructed labor early",
        "is_correct": true
      },
      {
        "id": "comm-sba-101-e",
        "text": "An electronic prescription tracking antibiotic usage on the labor ward",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-102",
    "stem": "What is the core clinical focus of the Integrated Management of Childhood Illness strategy?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "IMCI is an integrated evidence-based syndromic approach for first-level health facilities: it focuses on assessment of general danger signs and integrated management of acute respiratory infections, diarrhea, malaria, measles, and malnutrition.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-102-a",
        "text": "Treating common childhood killers combined with immunization and nutrition",
        "is_correct": true
      },
      {
        "id": "comm-sba-102-b",
        "text": "Treating pediatric rare genetic metabolic syndromes in referral centers",
        "is_correct": false
      },
      {
        "id": "comm-sba-102-c",
        "text": "Providing free pediatric open-heart surgery for congenital heart defects",
        "is_correct": false
      },
      {
        "id": "comm-sba-102-e",
        "text": "Inpatient admission of all children presenting with mild viral symptoms",
        "is_correct": false
      },
      {
        "id": "comm-sba-102-d",
        "text": "Conducting genetic screening of all healthy newborns for chromosomal trisomies",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-103",
    "stem": "What specific anthropometric cut-off defines severe acute malnutrition using mid-upper arm circumference?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "In children 6-59 months, MUAC < 115 mm (red zone on tape) or bilateral pitting pedal edema indicates Severe Acute Malnutrition (SAM), carrying a high risk of mortality requiring therapeutic feeding (F-75, F-100, RUTF).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-103-b",
        "text": "A measured circumference below one hundred twenty-five millimeters",
        "is_correct": false
      },
      {
        "id": "comm-sba-103-e",
        "text": "A measured circumference below one hundred fifty millimeters in females",
        "is_correct": false
      },
      {
        "id": "comm-sba-103-c",
        "text": "A measured circumference below one hundred thirty-five millimeters",
        "is_correct": false
      },
      {
        "id": "comm-sba-103-d",
        "text": "A measured circumference below one hundred millimeters with normal weight",
        "is_correct": false
      },
      {
        "id": "comm-sba-103-a",
        "text": "A measured circumference below one hundred fifteen millimeters or edema",
        "is_correct": true
      }
    ]
  },
  {
    "id": "comm-sba-104",
    "stem": "What is the primary intervention for preventing Mother-to-Child Transmission (PMTCT) of HIV during pregnancy, labor, and breastfeeding?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "Option B+ provides lifelong combination ART to all pregnant and breastfeeding women living with HIV. By maintaining viral suppression (<50 copies/mL), mother-to-child transmission is reduced from ~30-45% to <1-2%.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-104-a",
        "text": "Lifelong combination antiretroviral therapy for all affected women",
        "is_correct": true
      },
      {
        "id": "comm-sba-104-b",
        "text": "Elective cesarean section alone without maternal antiretroviral drug administration",
        "is_correct": false
      },
      {
        "id": "comm-sba-104-e",
        "text": "Inducing labor at 34 weeks of gestation without prior drug therapy",
        "is_correct": false
      },
      {
        "id": "comm-sba-104-c",
        "text": "Stopping breastfeeding immediately at birth without infant prophylaxis",
        "is_correct": false
      },
      {
        "id": "comm-sba-104-d",
        "text": "Single-dose nevirapine given only at the time of delivery to the mother",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-105",
    "stem": "Which specific Emergency Obstetric and Newborn Care signal functions distinguish Comprehensive EmONC from Basic EmONC?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "BEmONC includes 7 signal functions: IV antibiotics, uterotonics, IV anticonvulsants, manual placenta removal, removal of retained products, assisted vaginal delivery, neonatal resuscitation. CEmONC adds: 8) Cesarean section and 9) Blood transfusion.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-105-a",
        "text": "Cesarean delivery and blood transfusion services",
        "is_correct": true
      },
      {
        "id": "comm-sba-105-b",
        "text": "Parenteral antibiotics and parenteral uterotonics",
        "is_correct": false
      },
      {
        "id": "comm-sba-105-d",
        "text": "Manual removal of placenta and retained products",
        "is_correct": false
      },
      {
        "id": "comm-sba-105-e",
        "text": "Assisted vaginal delivery and neonatal resuscitation",
        "is_correct": false
      },
      {
        "id": "comm-sba-105-c",
        "text": "Parenteral anticonvulsants for severe preeclampsia",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-106",
    "stem": "Administration of magnesium sulfate is the anticonvulsant of choice for which obstetric emergency?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "Magnesium sulfate (Pritchard or Zuspan regimen: 4g IV loading dose + IM/IV maintenance) is the gold standard anticonvulsant for preventing and arresting eclamptic convulsions, far superior to diazepam or phenytoin.",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-106-a",
        "text": "Prevention and treatment of eclamptic seizures",
        "is_correct": true
      },
      {
        "id": "comm-sba-106-d",
        "text": "Relaxing uterine tetanic contractions during labor",
        "is_correct": false
      },
      {
        "id": "comm-sba-106-c",
        "text": "Controlling essential tremors during active labor",
        "is_correct": false
      },
      {
        "id": "comm-sba-106-e",
        "text": "Treating postpartum depression with psychosis",
        "is_correct": false
      },
      {
        "id": "comm-sba-106-b",
        "text": "Termination of status epilepticus in epilepsy",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-107",
    "stem": "What are the three components of the Three Delays Model of maternal mortality by Thaddeus and Maine?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "The Three Delays model analyzes barriers to obstetric care: 1) Phase 1: Delay in deciding to seek care (lack of recognition, cost, cultural factors); 2) Phase 2: Delay in reaching care (distance, transport); 3) Phase 3: Delay in receiving adequate care at the facility (shortages, delays).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-107-c",
        "text": "Delay in ambulance dispatch, surgical intervention, and postmortem autopsy",
        "is_correct": false
      },
      {
        "id": "comm-sba-107-a",
        "text": "Delay in seeking care, reaching facility, and receiving care",
        "is_correct": true
      },
      {
        "id": "comm-sba-107-e",
        "text": "Delay in paying medical bills, hospital discharge, and administrative registration",
        "is_correct": false
      },
      {
        "id": "comm-sba-107-b",
        "text": "Delay in marriage arrangement, subsequent conception, and eventual delivery",
        "is_correct": false
      },
      {
        "id": "comm-sba-107-d",
        "text": "Delay in physiological ovulation, embryonic implantation, and proper placentation",
        "is_correct": false
      }
    ]
  },
  {
    "id": "comm-sba-108",
    "stem": "Tetanus toxoid vaccination of pregnant women is a vital antenatal intervention specifically designed to eliminate which condition?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Community Medicine",
    "section": "Maternal & Child Health",
    "programme": "both",
    "explanation": "Maternal immunization with tetanus toxoid (at least 2 doses during pregnancy) stimulates IgG anti-tetanus antibodies that cross the placenta to provide passive immunity to the newborn, eliminating neonatal tetanus (tetanus neonatorum).",
    "reference": "Park's Textbook of Preventive and Social Medicine, 26th Ed. / WHO Guidelines",
    "options": [
      {
        "id": "comm-sba-108-c",
        "text": "Neonatal gonococcal ophthalmia neonatorum",
        "is_correct": false
      },
      {
        "id": "comm-sba-108-a",
        "text": "Maternal and neonatal tetanus infection",
        "is_correct": true
      },
      {
        "id": "comm-sba-108-e",
        "text": "Maternal puerperal breast mastitis",
        "is_correct": false
      },
      {
        "id": "comm-sba-108-b",
        "text": "Congenital primary syphilis infection",
        "is_correct": false
      },
      {
        "id": "comm-sba-108-d",
        "text": "Streptococcus agalactiae sepsis",
        "is_correct": false
      }
    ]
  }
]
