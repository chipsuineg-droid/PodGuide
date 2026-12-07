import type { MCQQuestion } from "../mcq-bank"

export const PSYCHIATRY_QUESTIONS: MCQQuestion[] = [
  {
    "id": "psych-sba-001",
    "stem": "According to DSM-5-TR, a Major Depressive Episode requires at least five symptoms present for a two-week period, which MUST include at least one of which two core cardinal symptoms?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "DSM-5-TR criteria for Major Depressive Disorder require at least 5 out of 9 symptoms (SIGECAPS) persisting for ≥2 weeks, with at least one being depressed mood or markedly diminished interest/pleasure (anhedonia).",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-001-c",
        "text": "Depressed mood or loss of interest or pleasure",
        "is_correct": true
      },
      {
        "id": "psych-sba-001-b",
        "text": "Severe fatigue or psychomotor agitation",
        "is_correct": false
      },
      {
        "id": "psych-sba-001-d",
        "text": "Initial insomnia or profound hypersomnia",
        "is_correct": false
      },
      {
        "id": "psych-sba-001-a",
        "text": "Feelings of worthlessness or excessive guilt",
        "is_correct": false
      },
      {
        "id": "psych-sba-001-e",
        "text": "Recurrent suicidal ideation or significant weight loss",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-002",
    "stem": "What clinical feature DEFINITIVELY differentiates Bipolar I Disorder from Bipolar II Disorder?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "A single manic episode (lasting ≥1 week or requiring hospitalization, causing marked functional impairment) suffices for Bipolar I. Bipolar II requires hypomania (≥4 days, no severe impairment/hospitalization/psychosis) plus a major depressive episode.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-002-d",
        "text": "Presence of at least one lifetime full manic episode",
        "is_correct": true
      },
      {
        "id": "psych-sba-002-c",
        "text": "Presence of psychotic features occurring exclusively in Bipolar II",
        "is_correct": false
      },
      {
        "id": "psych-sba-002-b",
        "text": "Complete absence of any depressive episodes in Bipolar I disorder",
        "is_correct": false
      },
      {
        "id": "psych-sba-002-a",
        "text": "Response only to lithium in Bipolar I and only to lamotrigine in Bipolar II",
        "is_correct": false
      },
      {
        "id": "psych-sba-002-e",
        "text": "Spontaneous age of onset after 60 years in Bipolar I disorder",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-003",
    "stem": "A 28-year-old man presents with 5 days of expansive mood, decreased need for sleep, pressured speech, grandiosity, and reckless spending. What is the most appropriate first-line pharmacotherapy?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "Acute mania is treated with second-generation antipsychotics (olanzapine, risperidone, quetiapine, aripiprazole) or mood stabilizers (lithium, valproate). Antidepressant monotherapy is contraindicated as it can precipitate manic switch or cycle acceleration.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-003-a",
        "text": "Atypical antipsychotic or mood stabilizer",
        "is_correct": true
      },
      {
        "id": "psych-sba-003-b",
        "text": "High-dose selective serotonin reuptake inhibitor antidepressant",
        "is_correct": false
      },
      {
        "id": "psych-sba-003-c",
        "text": "Tricyclic antidepressant medication at therapeutic dosage",
        "is_correct": false
      },
      {
        "id": "psych-sba-003-e",
        "text": "Short-acting benzodiazepine monotherapy for six months duration",
        "is_correct": false
      },
      {
        "id": "psych-sba-003-d",
        "text": "Deep brain stimulation targeting the subcallosal cingulate gyrus",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-004",
    "stem": "Which laboratory tests are MANDATORY prior to initiating Lithium therapy and for routine maintenance monitoring?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "Lithium is excreted unchanged by the kidneys and concentrates in the thyroid. Baseline and ongoing monitoring must assess renal function (creatinine/eGFR) and thyroid function (TSH), alongside regular serum lithium levels (target 0.6-1.0 mmol/L).",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-004-b",
        "text": "Serum creatinine, thyroid-stimulating hormone, and baseline electrocardiogram",
        "is_correct": true
      },
      {
        "id": "psych-sba-004-c",
        "text": "Comprehensive metabolic panel with liver function tests and serum amylase levels",
        "is_correct": false
      },
      {
        "id": "psych-sba-004-d",
        "text": "Complete pulmonary function tests with diffusing capacity measurements and arterial blood gases",
        "is_correct": false
      },
      {
        "id": "psych-sba-004-e",
        "text": "Serum copper concentration and ceruloplasmin levels simultaneously with 24-hour urinary copper excretion",
        "is_correct": false
      },
      {
        "id": "psych-sba-004-a",
        "text": "Echocardiogram examination and serial troponin levels every three months throughout the duration of treatment",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-005",
    "stem": "What is the therapeutic serum concentration range for Lithium during maintenance therapy of Bipolar Disorder?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "Lithium has a narrow therapeutic window: acute mania target is 0.8-1.2 mmol/L; maintenance target is 0.6-0.8 mmol/L. Toxicity begins at >1.5 mmol/L (tremor, ataxia, diarrhea, vomiting) and is life-threatening at >2.0 mmol/L.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-005-a",
        "text": "0.6 to 0.8 mmol/L",
        "is_correct": true
      },
      {
        "id": "psych-sba-005-e",
        "text": "0.1 to 0.3 mmol/L measured during trough sampling",
        "is_correct": false
      },
      {
        "id": "psych-sba-005-b",
        "text": "1.5 to 2.5 mmol/L evaluated during acute stabilization",
        "is_correct": false
      },
      {
        "id": "psych-sba-005-d",
        "text": "3.0 to 5.0 mmol/L assessed in emergency settings",
        "is_correct": false
      },
      {
        "id": "psych-sba-005-c",
        "text": "50 to 100 mcg/mL monitored via random blood draws",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-006",
    "stem": "Which medication is an FDA-approved mood stabilizer that is particularly effective for preventing the DEPRESSIVE episodes of Bipolar Disorder, but carries a black box warning for Stevens-Johnson Syndrome (SJS)?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "Lamotrigine is effective for preventing depressive relapses in bipolar disorder. Due to the risk of severe life-threatening cutaneous adverse reactions (Stevens-Johnson syndrome / TEN), it must be titrated slowly starting at 25 mg/day.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-006-a",
        "text": "Lamotrigine",
        "is_correct": true
      },
      {
        "id": "psych-sba-006-b",
        "text": "Lithium",
        "is_correct": false
      },
      {
        "id": "psych-sba-006-d",
        "text": "Carbamazepine",
        "is_correct": false
      },
      {
        "id": "psych-sba-006-c",
        "text": "Sodium Valproate",
        "is_correct": false
      },
      {
        "id": "psych-sba-006-e",
        "text": "Haloperidol",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-007",
    "stem": "A patient on Phenelzine consumes aged red wine, mature cheddar cheese, and cured salami, subsequently developing a throbbing headache, palpitations, diaphoresis, and hypertension. What is the diagnosis and mechanism?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "MAO-A normally degrades dietary tyramine in the gut. MAOIs block tyramine breakdown; absorbed tyramine enters sympathetic terminals and displaces stored noradrenaline, provoking severe hypertensive crisis ('cheese reaction').",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-007-b",
        "text": "Hypertensive crisis due to dietary tyramine accumulation",
        "is_correct": true
      },
      {
        "id": "psych-sba-007-a",
        "text": "Serotonin syndrome due to excessive central receptor stimulation",
        "is_correct": false
      },
      {
        "id": "psych-sba-007-d",
        "text": "Neuroleptic malignant syndrome from dopamine receptor blockade",
        "is_correct": false
      },
      {
        "id": "psych-sba-007-c",
        "text": "Acute panic attack associated with severe situational hyperventilation",
        "is_correct": false
      },
      {
        "id": "psych-sba-007-e",
        "text": "Cerebral ischemic stroke originating from underlying carotid stenosis",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-008",
    "stem": "What defines Dysthymia (Persistent Depressive Disorder, PDD) according to DSM-5-TR?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "Persistent Depressive Disorder (PDD/Dysthymia) is a chronic depressive state lasting ≥2 years without symptom-free periods exceeding 2 months, accompanied by at least 2 of 6 secondary depressive symptoms.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-008-e",
        "text": "Depressed mood for most days for at least two years in adults",
        "is_correct": true
      },
      {
        "id": "psych-sba-008-b",
        "text": "A single episode of severe depression lasting at least six months",
        "is_correct": false
      },
      {
        "id": "psych-sba-008-a",
        "text": "Depressive symptoms occurring exclusively during the five days prior to menses",
        "is_correct": false
      },
      {
        "id": "psych-sba-008-c",
        "text": "A chronic fluctuating mood disturbance with hypomanic and mild depressive periods",
        "is_correct": false
      },
      {
        "id": "psych-sba-008-d",
        "text": "Depression that occurs exclusively in the winter months showing seasonal pattern",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-009",
    "stem": "What is the MOST common and effective indication for Electroconvulsive Therapy (ECT)?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "ECT is the most rapidly effective treatment for major depressive episodes, reserved as first-line in emergencies: catatonia, psychotic depression, severe suicidality, or severe nutritional compromise from refusing food/water.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-009-e",
        "text": "Severe major depression with psychotic features or catatonia",
        "is_correct": true
      },
      {
        "id": "psych-sba-009-c",
        "text": "Mild adjustment disorder accompanied by transient depressed mood",
        "is_correct": false
      },
      {
        "id": "psych-sba-009-d",
        "text": "Social anxiety disorder completely refractory to standard psychotherapy",
        "is_correct": false
      },
      {
        "id": "psych-sba-009-b",
        "text": "Obsessive-compulsive disorder diagnosed in the absence of depression",
        "is_correct": false
      },
      {
        "id": "psych-sba-009-a",
        "text": "Borderline personality disorder presenting with chronic feelings of emptiness",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-010",
    "stem": "What is the most frequent acute cognitive side effect associated with Electroconvulsive Therapy (ECT)?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "Cognitive side effects of ECT include transient post-ictal confusion and amnesia (retrograde for events close to treatment and anterograde during the course), minimized by unilateral non-dominant electrode placement and ultra-brief pulse width.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-010-d",
        "text": "Retrograde and anterograde amnesia",
        "is_correct": true
      },
      {
        "id": "psych-sba-010-b",
        "text": "Permanent progressive vascular dementia",
        "is_correct": false
      },
      {
        "id": "psych-sba-010-c",
        "text": "Irreversible visual hallucinations",
        "is_correct": false
      },
      {
        "id": "psych-sba-010-a",
        "text": "Severe expressive aphasia lasting over five years",
        "is_correct": false
      },
      {
        "id": "psych-sba-010-e",
        "text": "Complete loss of remote autobiographical childhood memories",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-011",
    "stem": "What subtype of depression is present in a 34-year-old woman presenting with low mood, hypersomnia, weight gain with carbohydrate craving, leaden paralysis, and interpersonal rejection hypersensitivity?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "Atypical depression features mood reactivity (brightens in response to positive events) plus ≥2 of: hyperphagia/weight gain, hypersomnia, 'leaden paralysis' (heavy limbs), and long-standing rejection sensitivity.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-011-a",
        "text": "Major depressive disorder with atypical features",
        "is_correct": true
      },
      {
        "id": "psych-sba-011-b",
        "text": "Melancholic depressive disorder subtype with pronounced diurnal variation",
        "is_correct": false
      },
      {
        "id": "psych-sba-011-c",
        "text": "Psychotic depressive disorder subtype accompanied by severe mood-congruent delusions",
        "is_correct": false
      },
      {
        "id": "psych-sba-011-e",
        "text": "Catatonic depressive disorder subtype characterized by prominent motor immobility",
        "is_correct": false
      },
      {
        "id": "psych-sba-011-d",
        "text": "Peripartum depressive disorder subtype manifesting within four weeks of delivery",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-012",
    "stem": "What characterizes Major Depressive Disorder with Melancholic Features?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "Melancholic features include near-total anhedonia, lack of mood reactivity, early morning awakening (at least 2 hours before usual), depression worse in morning, marked psychomotor retardation/agitation, significant anorexia/weight loss, and excessive guilt.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-012-a",
        "text": "Complete loss of pleasure unresponsive to positive events with terminal awakening",
        "is_correct": true
      },
      {
        "id": "psych-sba-012-b",
        "text": "Increased appetite, significant hypersomnia, and extreme emotional reactivity",
        "is_correct": false
      },
      {
        "id": "psych-sba-012-e",
        "text": "Presence of persecutory delusions and prominent auditory hallucinations",
        "is_correct": false
      },
      {
        "id": "psych-sba-012-c",
        "text": "Catatonic stupor accompanied by classic waxy flexibility and posturing",
        "is_correct": false
      },
      {
        "id": "psych-sba-012-d",
        "text": "Depression occurring exclusively during the luteal phase of the menstrual cycle",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-013",
    "stem": "Which antidepressant has a unique dual mechanism of antagonizing presynaptic Alpha-2 adrenergic receptors and serotonergic receptors, chosen for insomnia and anorexia?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "Mirtazapine is a noradrenergic and specific serotonergic antidepressant (NaSSA). By blocking alpha-2 autoreceptors/heteroreceptors and H1 histamine receptors, it promotes sleep and increases appetite/weight gain without causing sexual dysfunction.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-013-a",
        "text": "Mirtazapine",
        "is_correct": true
      },
      {
        "id": "psych-sba-013-b",
        "text": "Bupropion administered as an extended-release formulation",
        "is_correct": false
      },
      {
        "id": "psych-sba-013-e",
        "text": "Venlafaxine prescribed in gradual upward titration schedules",
        "is_correct": false
      },
      {
        "id": "psych-sba-013-d",
        "text": "Fluoxetine utilized for obsessive-compulsive spectrum conditions",
        "is_correct": false
      },
      {
        "id": "psych-sba-013-c",
        "text": "Sertraline initiated at standard therapeutic daily dosages",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-014",
    "stem": "Which antidepressant is contraindicated in patients with a history of Seizures, Bulimia Nervosa, or Anorexia Nervosa due to lowering of the seizure threshold?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "Bupropion (a norepinephrine-dopamine reuptake inhibitor, NDRI) lowers the seizure threshold in a dose-dependent manner and is strictly contraindicated in patients with eating disorders (electrolyte-induced seizure risk) or epilepsy.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-014-c",
        "text": "Escitalopram",
        "is_correct": false
      },
      {
        "id": "psych-sba-014-b",
        "text": "Duloxetine",
        "is_correct": false
      },
      {
        "id": "psych-sba-014-e",
        "text": "Citalopram",
        "is_correct": false
      },
      {
        "id": "psych-sba-014-d",
        "text": "Mirtazapine",
        "is_correct": false
      },
      {
        "id": "psych-sba-014-a",
        "text": "Bupropion",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-015",
    "stem": "What is the recommended duration of continuation antidepressant therapy after achieving full symptomatic remission in a FIRST episode of unipolar major depressive disorder?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "Guidelines recommend continuing antidepressant therapy at the full effective dose for at least 6-9 months after remission to prevent relapse in a first episode. Long-term maintenance (years or lifelong) is reserved for recurrent MDD (≥3 episodes).",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-015-c",
        "text": "2 to 4 weeks only",
        "is_correct": false
      },
      {
        "id": "psych-sba-015-d",
        "text": "Lifelong therapy regardless of recurrence risk",
        "is_correct": false
      },
      {
        "id": "psych-sba-015-e",
        "text": "Exactly 5 years",
        "is_correct": false
      },
      {
        "id": "psych-sba-015-b",
        "text": "Stop the medication immediately as soon as the patient feels normal",
        "is_correct": false
      },
      {
        "id": "psych-sba-015-a",
        "text": "6 to 9 months at the full therapeutic dose that achieved remission",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-016",
    "stem": "Postpartum Blues (Baby Blues) is differentiated from Postpartum Depression by which clinical features?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "Baby blues affects up to 50-80% of mothers: starts days 2-3, peaks day 5, and resolves by day 10-14 with reassurance/support. Symptoms lasting >2 weeks or causing functional impairment represent postpartum depression.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-016-d",
        "text": "Onset within days, mild tearfulness, and spontaneous resolution",
        "is_correct": true
      },
      {
        "id": "psych-sba-016-b",
        "text": "Severe depressive symptoms with psychotic command hallucinations",
        "is_correct": false
      },
      {
        "id": "psych-sba-016-c",
        "text": "Onset occurring at six months postpartum that persists for years",
        "is_correct": false
      },
      {
        "id": "psych-sba-016-a",
        "text": "Requires immediate electroconvulsive therapy and infant removal",
        "is_correct": false
      },
      {
        "id": "psych-sba-016-e",
        "text": "Occurs exclusively after surgical cesarean section deliveries",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-017",
    "stem": "Which medication used in psychiatry is associated with Ebstein's Anomaly (downward displacement of the tricuspid valve) when taken during the first trimester of pregnancy?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "First-trimester lithium exposure carries a small but statistically significant risk of Ebstein's anomaly (tricuspid valve apical displacement and RV atrialization; relative risk ~10x baseline, absolute risk ~1 in 1000).",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-017-e",
        "text": "Haloperidol",
        "is_correct": false
      },
      {
        "id": "psych-sba-017-c",
        "text": "Carbamazepine",
        "is_correct": false
      },
      {
        "id": "psych-sba-017-d",
        "text": "Fluoxetine",
        "is_correct": false
      },
      {
        "id": "psych-sba-017-a",
        "text": "Lithium",
        "is_correct": true
      },
      {
        "id": "psych-sba-017-b",
        "text": "Sodium Valproate (causes neural tube defects)",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-018",
    "stem": "Sodium Valproate taken during pregnancy is associated with a 1-2% risk of which major congenital malformation in the fetus?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "Valproate is strongly teratogenic: 1-2% risk of spina bifida/neural tube defects (folate antagonism), craniofacial dysmorphism, cardiovascular anomalies, and significant neurodevelopmental delays/autism.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-018-d",
        "text": "Neural tube defects",
        "is_correct": true
      },
      {
        "id": "psych-sba-018-e",
        "text": "Ebstein's anomaly",
        "is_correct": false
      },
      {
        "id": "psych-sba-018-c",
        "text": "Phocomelia",
        "is_correct": false
      },
      {
        "id": "psych-sba-018-b",
        "text": "Renal agenesis",
        "is_correct": false
      },
      {
        "id": "psych-sba-018-a",
        "text": "Transposition of the great arteries",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-019",
    "stem": "How is Cyclothymic Disorder defined in the DSM-5-TR?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "Cyclothymic disorder is a mild, chronic mood disturbance persisting for ≥2 years, featuring fluctuating subthreshold hypomanic and subthreshold depressive episodes without fulfilling full criteria for major depression or mania.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-019-d",
        "text": "At least two years of numerous periods with subthreshold hypomanic and depressive symptoms",
        "is_correct": true
      },
      {
        "id": "psych-sba-019-b",
        "text": "Alternating episodes of severe mania and major depression over a six-month evaluation period",
        "is_correct": false
      },
      {
        "id": "psych-sba-019-e",
        "text": "Depression occurring exclusively during the luteal phase of the normal menstrual cycle",
        "is_correct": false
      },
      {
        "id": "psych-sba-019-a",
        "text": "Rapid mood swings occurring four or more distinct times within a single 24-hour day",
        "is_correct": false
      },
      {
        "id": "psych-sba-019-c",
        "text": "Mood swings triggered exclusively by excessive daily alcohol consumption patterns",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-020",
    "stem": "In the assessment of Suicidal Risk, which demographic and clinical factor carries the HIGHEST predictive risk for completed suicide?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "A prior suicide attempt is the single strongest clinical predictor of completed suicide. Other high-risk factors include male sex, older age, living alone/unmarried, active substance abuse, hopelessness, and access to lethal means.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-020-e",
        "text": "Active employment",
        "is_correct": false
      },
      {
        "id": "psych-sba-020-a",
        "text": "A prior history of suicide attempts",
        "is_correct": true
      },
      {
        "id": "psych-sba-020-b",
        "text": "Female gender (females attempt more often, but males complete more)",
        "is_correct": false
      },
      {
        "id": "psych-sba-020-c",
        "text": "Married marital status",
        "is_correct": false
      },
      {
        "id": "psych-sba-020-d",
        "text": "Absence of psychiatric illness",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-021",
    "stem": "A patient being treated with high-dose Venlafaxine should undergo regular clinical monitoring for which adverse physiological effect?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "Venlafaxine inhibits serotonin reuptake at low doses, but at higher doses (>150-225 mg/day) it inhibits norepinephrine reuptake, which can cause dose-dependent sustained increases in blood pressure.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-021-a",
        "text": "Dose-dependent elevation of systemic arterial blood pressure",
        "is_correct": true
      },
      {
        "id": "psych-sba-021-b",
        "text": "Severe orthostatic hypotension and reflex bradycardia",
        "is_correct": false
      },
      {
        "id": "psych-sba-021-c",
        "text": "Acute angle-closure glaucoma secondary to papillary dilation",
        "is_correct": false
      },
      {
        "id": "psych-sba-021-d",
        "text": "Profound hypokalemia and high anion-gap metabolic acidosis",
        "is_correct": false
      },
      {
        "id": "psych-sba-021-e",
        "text": "Drug-induced aplastic anemia requiring frequent complete blood counts",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-022",
    "stem": "By what mechanism do Esketamine nasal spray and intravenous Ketamine mediate their rapid antidepressant effect in treatment-resistant depression?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Mood Disorders",
    "programme": "mbchb",
    "explanation": "Ketamine and Esketamine are non-competitive NMDA receptor antagonists that trigger rapid glutamate surges, activating AMPA receptors and synaptogenesis via BDNF and mTOR pathways, producing antidepressant effects within hours.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-022-b",
        "text": "Antagonism of NMDA glutamate receptors and downstream AMPA stimulation",
        "is_correct": true
      },
      {
        "id": "psych-sba-022-a",
        "text": "Potent selective inhibition of central serotonin reuptake transporters throughout the forebrain",
        "is_correct": false
      },
      {
        "id": "psych-sba-022-e",
        "text": "Irreversible inhibition of monoamine oxidase enzymes subtype A and subtype B simultaneously",
        "is_correct": false
      },
      {
        "id": "psych-sba-022-c",
        "text": "Direct stimulation of postsynaptic dopamine D2 receptor pathways within the striatum",
        "is_correct": false
      },
      {
        "id": "psych-sba-022-d",
        "text": "Allosteric blockade of inhibitory GABA-A receptor chloride channels across cortical networks",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-023",
    "stem": "According to DSM-5-TR, a diagnosis of Schizophrenia requires continuous signs of disturbance for at least SIX MONTHS, including at least one month of active-phase symptoms that MUST include at least one of which three core symptoms?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "DSM-5-TR Schizophrenia requires at least 2 Criterion A symptoms for ≥1 month (active phase), and at least ONE must be a 'positive' core symptom: Delusions, Hallucinations, or Disorganized speech.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-023-c",
        "text": "Anhedonia, Avolition, or Affective flattening",
        "is_correct": false
      },
      {
        "id": "psych-sba-023-d",
        "text": "Depression, Anxiety, or Insomnia",
        "is_correct": false
      },
      {
        "id": "psych-sba-023-e",
        "text": "Cognitive impairment, Memory loss, or Tremor",
        "is_correct": false
      },
      {
        "id": "psych-sba-023-b",
        "text": "Grossly disorganized behavior, Catatonia, or Apathy",
        "is_correct": false
      },
      {
        "id": "psych-sba-023-a",
        "text": "Delusions, Hallucinations, OR Disorganized Speech",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-024",
    "stem": "Schneider's First-Rank Symptoms of Schizophrenia include all of the following EXCEPT:",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Kurt Schneider's first-rank symptoms: audible thoughts (thought echo), voices arguing, voices commenting, thought insertion/withdrawal/broadcasting, delusions of control (passivity), and delusional perception. Elementary visual hallucinations are non-specific.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-024-d",
        "text": "Thought Insertion, Thought Withdrawal, and Thought Broadcasting",
        "is_correct": false
      },
      {
        "id": "psych-sba-024-a",
        "text": "Visual hallucinations of geometric flashing lights",
        "is_correct": true
      },
      {
        "id": "psych-sba-024-c",
        "text": "Running commentary auditory hallucinations",
        "is_correct": false
      },
      {
        "id": "psych-sba-024-b",
        "text": "Third-person auditory hallucinations (voices discussing or arguing about the patient)",
        "is_correct": false
      },
      {
        "id": "psych-sba-024-e",
        "text": "Passivity phenomena (delusions of being controlled in actions, impulses, or feelings)",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-025",
    "stem": "What is the primary difference in duration that distinguishes Brief Psychotic Disorder, Schizophreniform Disorder, and Schizophrenia?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "The duration criterion is key: Brief Psychotic Disorder lasts between 1 day and 1 month with full return to baseline; Schizophreniform Disorder lasts from 1 month to less than 6 months; Schizophrenia requires persistent signs for ≥6 months.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-025-c",
        "text": "Brief: 1 day to <1 month; Schizophreniform: 1 to <6 months; Schizophrenia: >=6 months",
        "is_correct": true
      },
      {
        "id": "psych-sba-025-b",
        "text": "Brief Psychotic Disorder: < 24 hours; Schizophreniform: < 1 year; Schizophrenia: > 5 years",
        "is_correct": false
      },
      {
        "id": "psych-sba-025-e",
        "text": "There is no difference in duration; they differ only by the presence of mania",
        "is_correct": false
      },
      {
        "id": "psych-sba-025-a",
        "text": "Brief Psychotic Disorder is drug-induced; the others are purely genetic conditions",
        "is_correct": false
      },
      {
        "id": "psych-sba-025-d",
        "text": "Schizophreniform disorder requires lifetime hospitalization compared to outpatient care",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-026",
    "stem": "What defines Schizoaffective Disorder in the DSM-5-TR?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Schizoaffective disorder requires: 1) concurrent mood episode and active psychotic symptoms; 2) psychotic symptoms (hallucinations/delusions) persisting for ≥2 weeks in the ABSENCE of prominent mood symptoms.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-026-e",
        "text": "Major mood episode concurrent with schizophrenia plus psychosis without mood symptoms for two weeks",
        "is_correct": true
      },
      {
        "id": "psych-sba-026-c",
        "text": "A patient with diagnosed schizophrenia who occasionally feels sad for a few hours",
        "is_correct": false
      },
      {
        "id": "psych-sba-026-b",
        "text": "Bipolar I disorder with psychotic symptoms occurring exclusively during severe mania",
        "is_correct": false
      },
      {
        "id": "psych-sba-026-d",
        "text": "Major depression with mood-congruent delusions occurring only during the depressive nadir",
        "is_correct": false
      },
      {
        "id": "psych-sba-026-a",
        "text": "Schizophrenia that has been treated successfully with an antidepressant medication",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-027",
    "stem": "What characterizes Delusional Disorder in DSM-5-TR?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Delusional disorder features persistent, non-bizarre or bizarre delusions for ≥1 month in the absence of other schizophrenic symptoms (no prominent hallucinations, disorganized speech, or negative symptoms) with preserved daily functioning.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-027-b",
        "text": "Non-bizarre delusions for at least one month without marked functional impairment",
        "is_correct": true
      },
      {
        "id": "psych-sba-027-a",
        "text": "Prominent visual and olfactory hallucinations occurring throughout the day",
        "is_correct": false
      },
      {
        "id": "psych-sba-027-c",
        "text": "Severe cognitive decline with prominent disorganized speech and avolition",
        "is_correct": false
      },
      {
        "id": "psych-sba-027-d",
        "text": "Delusions that fluctuate hour by hour with marked disorientation to time and place",
        "is_correct": false
      },
      {
        "id": "psych-sba-027-e",
        "text": "Catatonic posturing and mutism lasting continuously for over six months",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-028",
    "stem": "Which dopamine pathway is hypothesized to be hyperactive in schizophrenia, mediating positive symptoms such as hallucinations and delusions?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Positive symptoms arise from hyperactive dopamine D2 transmission in the mesolimbic pathway. Negative/cognitive symptoms relate to hypoactive dopamine transmission in the mesocortical pathway to prefrontal cortex.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-028-d",
        "text": "Tuberoinfundibular dopamine pathway from the hypothalamus projecting to the pituitary gland",
        "is_correct": false
      },
      {
        "id": "psych-sba-028-a",
        "text": "Mesolimbic dopamine pathway from the ventral tegmental area to the nucleus accumbens",
        "is_correct": true
      },
      {
        "id": "psych-sba-028-e",
        "text": "Thalamostriatal pathway connecting the intralaminar nuclei to the entire striatal complex",
        "is_correct": false
      },
      {
        "id": "psych-sba-028-b",
        "text": "Mesocortical dopamine pathway from the ventral tegmental area to the prefrontal cortex",
        "is_correct": false
      },
      {
        "id": "psych-sba-028-c",
        "text": "Nigrostriatal dopamine pathway originating in the substantia nigra pars compacta",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-029",
    "stem": "Blockade of dopamine D2 receptors in the tuberoinfundibular pathway by first-generation antipsychotics causes which endocrine adverse effect?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Dopamine tonically inhibits prolactin release. Antipsychotic D2 receptor blockade in the tuberoinfundibular pathway removes this brake, causing hyperprolactinemia, galactorrhea, amenorrhea, and gynecomastia.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-029-c",
        "text": "Secondary hypothyroidism resulting from direct suppression of pituitary thyroid-stimulating hormone",
        "is_correct": false
      },
      {
        "id": "psych-sba-029-b",
        "text": "Severe hypoglycemia due to excessive pancreatic insulin release triggered by autonomic stimulation",
        "is_correct": false
      },
      {
        "id": "psych-sba-029-e",
        "text": "Nephrogenic diabetes insipidus resulting from posterior pituitary vasopressin receptor deficiency",
        "is_correct": false
      },
      {
        "id": "psych-sba-029-d",
        "text": "Secondary adrenal insufficiency from sustained anterior pituitary adrenocorticotropic hormone inhibition",
        "is_correct": false
      },
      {
        "id": "psych-sba-029-a",
        "text": "Hyperprolactinemia",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-030",
    "stem": "Extrapyramidal symptoms caused by antipsychotic antagonism of D2 receptors in the nigrostriatal pathway include all of the following except which condition?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "EPS results from D2 blockade in the nigrostriatal pathway: acute dystonia (hours-days), akathisia (days-weeks), pseudoparkinsonism (weeks-months), and tardive dyskinesia (months-years). Hypotension is due to alpha-1 adrenergic antagonism.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-030-d",
        "text": "Pseudoparkinsonism characterized by marked bradykinesia and cogwheel rigidity",
        "is_correct": false
      },
      {
        "id": "psych-sba-030-c",
        "text": "Akathisia characterized by subjective inner restlessness and a compulsion to move the legs",
        "is_correct": false
      },
      {
        "id": "psych-sba-030-b",
        "text": "Acute dystonia characterized by involuntary muscle spasms and oculogyric crises",
        "is_correct": false
      },
      {
        "id": "psych-sba-030-e",
        "text": "Tardive dyskinesia characterized by persistent choreoathetoid movements of the tongue and face",
        "is_correct": false
      },
      {
        "id": "psych-sba-030-a",
        "text": "Severe orthostatic hypotension and syncope",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-031",
    "stem": "A 22-year-old man with schizophrenia is started on haloperidol. Three hours after his second dose, his head is forcefully turned to the left and his eyes are rolled upwards and locked. What is the immediate treatment of choice?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Acute dystonic reaction is an acute dopamine/acetylcholine imbalance caused by potent D2 antagonism. Prompt parenteral administration of an anticholinergic (benztropine 1-2 mg or diphenhydramine 50 mg IM/IV) rapidly aborts the spasm.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-031-a",
        "text": "Intravenous or intramuscular benztropine",
        "is_correct": true
      },
      {
        "id": "psych-sba-031-d",
        "text": "Subcutaneous epinephrine administered via auto-injector",
        "is_correct": false
      },
      {
        "id": "psych-sba-031-e",
        "text": "Immediate emergency hemodialysis to clear circulating medication",
        "is_correct": false
      },
      {
        "id": "psych-sba-031-b",
        "text": "High-dose intravenous haloperidol to overcome central receptor resistance",
        "is_correct": false
      },
      {
        "id": "psych-sba-031-c",
        "text": "Intravenous dantrolene combined with oral bromocriptine therapy",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-032",
    "stem": "What is the diagnosis and initial management strategy for a 30-year-old man treated with fluphenazine who develops a high fever, severe lead-pipe muscle rigidity, autonomic instability, altered mental status, and a marked elevation in serum creatine kinase?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "NMS is a life-threatening reaction to D2 antagonists characterized by tetrad: hyperthermia, extreme rigidity ('lead-pipe'), autonomic instability, and altered mental state, with elevated CK. Stop neuroleptic immediately; give dantrolene (ryanodine antagonist) or bromocriptine (dopamine agonist).",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-032-a",
        "text": "Neuroleptic malignant syndrome requiring immediate discontinuation and supportive care",
        "is_correct": true
      },
      {
        "id": "psych-sba-032-b",
        "text": "Serotonin syndrome requiring immediate administration of intravenous cyproheptadine therapy",
        "is_correct": false
      },
      {
        "id": "psych-sba-032-e",
        "text": "Acute bacterial meningitis requiring immediate empiric intravenous ceftriaxone administration",
        "is_correct": false
      },
      {
        "id": "psych-sba-032-d",
        "text": "Catatonic stupor requiring immediate administration of high-dose intravenous benzodiazepines",
        "is_correct": false
      },
      {
        "id": "psych-sba-032-c",
        "text": "Malignant hyperthermia requiring immediate administration of specific inhalational anesthetics",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-033",
    "stem": "What clinical feature reliably differentiates serotonin syndrome from neuroleptic malignant syndrome?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Neuromuscular features distinguish them: Serotonin syndrome presents with hyperreflexia, tremor, and prominent clonus (often ocular); NMS presents with severe generalized hyporeflexic 'lead-pipe' rigidity and rhabdomyolysis.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-033-a",
        "text": "Presence of prominent hyperreflexia and clonus characteristic of serotonin toxicity",
        "is_correct": true
      },
      {
        "id": "psych-sba-033-d",
        "text": "Occurrence exclusively in elderly patients older than sixty-five years of age",
        "is_correct": false
      },
      {
        "id": "psych-sba-033-b",
        "text": "Presence of hyperthermia which is exclusively seen in neuroleptic malignant syndrome",
        "is_correct": false
      },
      {
        "id": "psych-sba-033-e",
        "text": "Presence of mydriasis in neuroleptic malignant versus miosis in serotonin toxicity",
        "is_correct": false
      },
      {
        "id": "psych-sba-033-c",
        "text": "Presence of marked leukocytosis which only occurs in severe serotonin toxicity",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-034",
    "stem": "Which atypical (second-generation) antipsychotic is the MOST effective agent for Treatment-Resistant Schizophrenia and reducing suicidal behavior in schizophrenia?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Clozapine is the gold standard for treatment-resistant schizophrenia (failure of ≥2 adequate trials of other antipsychotics) and is the only antipsychotic with proven efficacy in reducing completed suicides.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-034-c",
        "text": "Risperidone",
        "is_correct": false
      },
      {
        "id": "psych-sba-034-b",
        "text": "Olanzapine",
        "is_correct": false
      },
      {
        "id": "psych-sba-034-a",
        "text": "Clozapine",
        "is_correct": true
      },
      {
        "id": "psych-sba-034-d",
        "text": "Quetiapine",
        "is_correct": false
      },
      {
        "id": "psych-sba-034-e",
        "text": "Ziprasidone",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-035",
    "stem": "Clozapine requires mandatory regular complete blood count monitoring because of the risk of which potentially fatal hematological adverse effect?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Clozapine carries a 0.8-1% risk of severe agranulocytosis (ANC < 500/mcL). Strict national monitoring registries mandate weekly CBCs for the first 6 months, fortnightly for months 6-12, and monthly thereafter.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-035-d",
        "text": "Severe autoimmune hemolytic anemia with spherocytosis and elevated bilirubin",
        "is_correct": false
      },
      {
        "id": "psych-sba-035-c",
        "text": "Acute lymphoblastic leukemia presenting with peripheral blast proliferation",
        "is_correct": false
      },
      {
        "id": "psych-sba-035-e",
        "text": "Thrombotic thrombocytopenic purpura characterized by microangiopathic hemolytic anemia",
        "is_correct": false
      },
      {
        "id": "psych-sba-035-b",
        "text": "Aplastic anemia characterized by complete bone marrow failure and pancytopenia",
        "is_correct": false
      },
      {
        "id": "psych-sba-035-a",
        "text": "Agranulocytosis",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-036",
    "stem": "In addition to agranulocytosis, clozapine carries black-box warnings for which serious adverse effects?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Clozapine carries black-box warnings for agranulocytosis, seizures (dose-dependent), myocarditis/cardiomyopathy (greatest risk in first month), severe constipation/ileus, and orthostatic hypotension/cardiac arrest.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-036-c",
        "text": "Myocarditis, cardiomyopathy, seizures, and severe gastrointestinal hypomotility",
        "is_correct": true
      },
      {
        "id": "psych-sba-036-e",
        "text": "Acute angle-closure glaucoma accompanied by progressive renal tubular failure",
        "is_correct": false
      },
      {
        "id": "psych-sba-036-d",
        "text": "Spontaneous aortic dissection and fulminant hypermetabolic thyroid storm crisis",
        "is_correct": false
      },
      {
        "id": "psych-sba-036-b",
        "text": "Severe parathyroid-mediated hypercalcemia and complicated bilateral nephrolithiasis",
        "is_correct": false
      },
      {
        "id": "psych-sba-036-a",
        "text": "Progressive pulmonary fibrosis and irreversible toxic hepatic failure syndrome",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-037",
    "stem": "Which second-generation antipsychotic has the highest risk of causing metabolic syndrome, profound weight gain, dyslipidemia, and new-onset type 2 diabetes mellitus?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Olanzapine and Clozapine carry the greatest risk of weight gain, insulin resistance, hypertriglyceridemia, and diabetic ketoacidosis. Aripiprazole, ziprasidone, and lurasidone are metabolically weight-neutral.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-037-d",
        "text": "Lurasidone administered with a standard high-calorie meal",
        "is_correct": false
      },
      {
        "id": "psych-sba-037-e",
        "text": "Haloperidol administered as a high-potency conventional agent",
        "is_correct": false
      },
      {
        "id": "psych-sba-037-b",
        "text": "Aripiprazole administered as a partial dopamine agonist",
        "is_correct": false
      },
      {
        "id": "psych-sba-037-a",
        "text": "Olanzapine",
        "is_correct": true
      },
      {
        "id": "psych-sba-037-c",
        "text": "Ziprasidone administered with mandatory dietary fat intake",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-038",
    "stem": "Aripiprazole has a unique pharmacodynamic profile compared to other antipsychotics because it functions as what type of receptor ligand?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Aripiprazole is a dopamine D2 partial agonist: in areas of dopamine excess (mesolimbic), it acts as an antagonist; in areas of low dopamine (mesocortical), it acts as an agonist, minimizing EPS and hyperprolactinemia.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-038-d",
        "text": "Direct allosteric stimulant facilitating gamma-aminobutyric acid release",
        "is_correct": false
      },
      {
        "id": "psych-sba-038-a",
        "text": "Partial agonist at dopamine D2 and serotonin 5-HT1A receptors",
        "is_correct": true
      },
      {
        "id": "psych-sba-038-b",
        "text": "Pure irreversible silent antagonist at postsynaptic dopamine D2 receptors",
        "is_correct": false
      },
      {
        "id": "psych-sba-038-c",
        "text": "Selective serotonin and norepinephrine dual reuptake inhibitory molecule",
        "is_correct": false
      },
      {
        "id": "psych-sba-038-e",
        "text": "Pure full agonist stimulating central nervous system dopamine D1 receptors",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-039",
    "stem": "Which second-generation antipsychotic is available as a long-acting injectable formulation and is notorious for causing dose-dependent hyperprolactinemia even at modest therapeutic doses?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Risperidone and its active metabolite Paliperidone are potent D2 antagonists that poorly cross the blood-brain barrier relative to other SGAs, heavily blocking the pituitary tuberoinfundibular pathway and causing marked hyperprolactinemia.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-039-c",
        "text": "Clozapine administered with routine hematological blood monitoring",
        "is_correct": false
      },
      {
        "id": "psych-sba-039-b",
        "text": "Quetiapine administered with slow nocturnal dose titration schedules",
        "is_correct": false
      },
      {
        "id": "psych-sba-039-a",
        "text": "Risperidone",
        "is_correct": true
      },
      {
        "id": "psych-sba-039-d",
        "text": "Aripiprazole administered as an extended-release monthly suspension",
        "is_correct": false
      },
      {
        "id": "psych-sba-039-e",
        "text": "Asenapine administered via sublingual dissolving tablet formulation",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-040",
    "stem": "Tardive dyskinesia is a potentially irreversible motor complication of long-term dopamine receptor antagonist therapy, characterized by which clinical presentation?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Tardive dyskinesia results from chronic D2 receptor upregulation and hypersensitivity in the striatum. Manifests as involuntary orofacial dyskinesias (chewing, lip-smacking, tongue thrusting/fly-catching) and choreiform limb movements.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-040-d",
        "text": "Symmetric mask-like facies accompanied by a resting pill-rolling tremor",
        "is_correct": false
      },
      {
        "id": "psych-sba-040-b",
        "text": "Sudden painful sustained contractions involving the cervical neck musculature",
        "is_correct": false
      },
      {
        "id": "psych-sba-040-a",
        "text": "Involuntary choreoathetoid movements of the tongue and extremities",
        "is_correct": true
      },
      {
        "id": "psych-sba-040-e",
        "text": "Sudden episodes of profound muscle weakness triggered by emotional laughter",
        "is_correct": false
      },
      {
        "id": "psych-sba-040-c",
        "text": "Subjective internal urge forcing the patient to constantly pace the room",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-041",
    "stem": "Which novel vesicular monoamine transporter 2 (VMAT2) inhibitors are FDA-approved specifically for the treatment of Tardive Dyskinesia?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Valbenazine and deutetrabenazine inhibit presynaptic VMAT2, decreasing dopamine packaging into synaptic vesicles and reducing dopamine release, suppressing tardive dyskinesia symptoms. Anticholinergics worsen TD.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-041-a",
        "text": "Valbenazine and Deutetrabenazine",
        "is_correct": true
      },
      {
        "id": "psych-sba-041-b",
        "text": "Benztropine and Trihexyphenidyl (anticholinergics worsen tardive dyskinesia)",
        "is_correct": false
      },
      {
        "id": "psych-sba-041-e",
        "text": "Pramipexole and Ropinirole",
        "is_correct": false
      },
      {
        "id": "psych-sba-041-c",
        "text": "Haloperidol and Chlorpromazine",
        "is_correct": false
      },
      {
        "id": "psych-sba-041-d",
        "text": "Carbidopa-Levodopa",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-042",
    "stem": "Capgras delusion is a delusional misidentification syndrome characterized by which fixed belief?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Capgras syndrome involves failure to connect facial recognition with affective familiarity: the patient recognizes the person looks identical, but lacking the emotional response, concludes they are an imposter.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-042-e",
        "text": "That a stranger of high social standing is secretly in love with the patient",
        "is_correct": false
      },
      {
        "id": "psych-sba-042-d",
        "text": "That one is infected with microscopic parasites crawling beneath the skin surface",
        "is_correct": false
      },
      {
        "id": "psych-sba-042-c",
        "text": "That internal organs are rotting away or that the individual has ceased to exist",
        "is_correct": false
      },
      {
        "id": "psych-sba-042-b",
        "text": "That a single primary persecutor is adopting various elaborate physical disguises",
        "is_correct": false
      },
      {
        "id": "psych-sba-042-a",
        "text": "That a familiar person has been replaced by an identical imposter",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-043",
    "stem": "Cotard delusion is defined by which characteristic clinical presentation?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Cotard's syndrome is a severe nihilistic delusion seen in psychotic depression or schizophrenia, in which the patient maintains that they have died, lost their blood or viscera, or that the world has ended.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-043-e",
        "text": "The grandiose belief that they possess unlimited divine power and financial wealth",
        "is_correct": false
      },
      {
        "id": "psych-sba-043-d",
        "text": "The persistent conviction that specific body parts are misshapen or hideous",
        "is_correct": false
      },
      {
        "id": "psych-sba-043-c",
        "text": "The unshakeable delusion that their romantic partner is actively unfaithful",
        "is_correct": false
      },
      {
        "id": "psych-sba-043-b",
        "text": "The fixed belief that external technological forces are controlling motor movements",
        "is_correct": false
      },
      {
        "id": "psych-sba-043-a",
        "text": "Nihilistic delusions where the patient believes they are dead or putrefying",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-044",
    "stem": "Catatonia, which can occur in mood disorders, schizophrenia, or medical conditions, is characterized by which constellation of motor signs?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Psychotic Disorders",
    "programme": "mbchb",
    "explanation": "Catatonia features motor dysfunction including stupor (immobility), mutism, waxy flexibility (slight resistance to repositioning), catalepsy, negativism, and echophenomena. Lorazepam (Bush-Francis protocol) and ECT are first-line treatments.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-044-a",
        "text": "Stupor, mutism, catalepsy, waxy flexibility, and negativism",
        "is_correct": true
      },
      {
        "id": "psych-sba-044-d",
        "text": "Severe disabling hemiballismus caused by an acute subthalamic nucleus stroke",
        "is_correct": false
      },
      {
        "id": "psych-sba-044-b",
        "text": "Rapid involuntary choreiform jerking movements affecting all four extremities",
        "is_correct": false
      },
      {
        "id": "psych-sba-044-e",
        "text": "Repetitive complex motor tics preceded by distressing premonitory urges",
        "is_correct": false
      },
      {
        "id": "psych-sba-044-c",
        "text": "Resting pill-rolling tremor with completely intact and normal verbal output",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-045",
    "stem": "What is the defining clinical feature of panic disorder according to the DSM-5-TR?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "Panic disorder requires recurrent, unexpected panic attacks (abrupt surge of intense fear peaking within minutes) followed by ≥1 month of persistent worry about recurrent attacks/consequences or avoidance behavior.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-045-c",
        "text": "Panic attacks occurring exclusively in the presence of a feared specific stimulus",
        "is_correct": false
      },
      {
        "id": "psych-sba-045-b",
        "text": "Chronic excessive uncontrollable worry about multiple everyday life domains",
        "is_correct": false
      },
      {
        "id": "psych-sba-045-d",
        "text": "Anxiety triggered exclusively when performing or speaking in public forums",
        "is_correct": false
      },
      {
        "id": "psych-sba-045-a",
        "text": "Recurrent unexpected panic attacks followed by persistent concern and avoidance",
        "is_correct": true
      },
      {
        "id": "psych-sba-045-e",
        "text": "Transient autonomic anxiety episodes lasting less than thirty total seconds",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-046",
    "stem": "What characterizes agoraphobia according to the DSM-5-TR diagnostic criteria?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "Agoraphobia is fear/anxiety in ≥2 of 5 specific situations (public transit, open spaces, enclosed spaces, lines/crowds, outside home alone) due to fear of escape difficulty or lack of help if panic/incapacitating symptoms occur.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-046-c",
        "text": "An irrational and isolated terror of dogs, heights, or enclosed elevators",
        "is_correct": false
      },
      {
        "id": "psych-sba-046-b",
        "text": "An intense fear of negative evaluation and embarrassment during social interaction",
        "is_correct": false
      },
      {
        "id": "psych-sba-046-a",
        "text": "Marked fear or anxiety about two or more situations due to difficult escape",
        "is_correct": true
      },
      {
        "id": "psych-sba-046-d",
        "text": "Compulsive checking of household locks and electrical appliances repeatedly",
        "is_correct": false
      },
      {
        "id": "psych-sba-046-e",
        "text": "Anxiety triggered by intrusive recollections of a past traumatic event",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-047",
    "stem": "Generalized anxiety disorder is diagnosed when excessive, uncontrollable anxiety and worry about various events occur for at least how long?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "GAD requires chronic, excessive, difficult-to-control worry occurring more days than not for ≥6 months about multiple domains, accompanied by ≥3 of 6 somatic symptoms (only 1 needed in children).",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-047-b",
        "text": "Two consecutive weeks accompanied by depressed mood and severe anhedonia",
        "is_correct": false
      },
      {
        "id": "psych-sba-047-d",
        "text": "One full calendar year without experiencing any symptom-free intervals",
        "is_correct": false
      },
      {
        "id": "psych-sba-047-e",
        "text": "Three consecutive days of recurrent unexpected panic attack episodes",
        "is_correct": false
      },
      {
        "id": "psych-sba-047-a",
        "text": "Six months accompanied by at least three associated somatic symptoms",
        "is_correct": true
      },
      {
        "id": "psych-sba-047-c",
        "text": "One month following exposure to a specific acute psychological stressor",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-048",
    "stem": "What is the first-line pharmacological treatment for both the long-term management of generalized anxiety disorder and panic disorder?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "SSRIs (escitalopram, sertraline) and SNRIs (venlafaxine, duloxetine) are the first-line pharmacotherapies for GAD, Panic Disorder, and Social Anxiety Disorder due to proven efficacy and lack of abuse/dependence potential.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-048-e",
        "text": "Selective serotonin reuptake inhibitors or serotonin-norepinephrine reuptake inhibitors",
        "is_correct": true
      },
      {
        "id": "psych-sba-048-a",
        "text": "Tricyclic antidepressants such as amitriptyline used exclusively as monotherapy agents",
        "is_correct": false
      },
      {
        "id": "psych-sba-048-d",
        "text": "Cardioselective beta-blockers such as propranolol used as continuous daily monotherapy",
        "is_correct": false
      },
      {
        "id": "psych-sba-048-b",
        "text": "Long-term continuous daily benzodiazepines such as clonazepam administered at high doses",
        "is_correct": false
      },
      {
        "id": "psych-sba-048-c",
        "text": "Atypical antipsychotic medications such as high-dose olanzapine prescribed as monotherapy",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-049",
    "stem": "What is the primary psychotherapeutic treatment modality with the strongest empirical evidence base for panic disorder and specific phobias?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "CBT is the psychological gold standard for anxiety disorders. For panic disorder, CBT utilizes interoceptive exposure (deliberately inducing panic sensations to extinguish catastrophic misinterpretation); for phobias, graded exposure is curative.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-049-c",
        "text": "Cognitive behavioral therapy including interoceptive and graded in vivo exposure",
        "is_correct": true
      },
      {
        "id": "psych-sba-049-b",
        "text": "Eye movement desensitization and reprocessing utilized as exclusive clinical therapy",
        "is_correct": false
      },
      {
        "id": "psych-sba-049-a",
        "text": "Long-term psychoanalytic psychotherapy focusing primarily on childhood dreams",
        "is_correct": false
      },
      {
        "id": "psych-sba-049-d",
        "text": "Traditional family systems psychotherapy focusing on complex generational dynamics",
        "is_correct": false
      },
      {
        "id": "psych-sba-049-e",
        "text": "Clinical hypnotherapy incorporating specialized techniques of deep psychological regression",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-050",
    "stem": "How is Social Anxiety Disorder distinguished from Generalized Social Avoidance in clinical presentation?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "Social anxiety disorder involves intense fear of scrutiny, humiliation, or negative evaluation in social situations (conversations, meeting unfamiliar people, eating in public, giving a speech), leading to active avoidance.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-050-a",
        "text": "Marked, persistent fear of social or performance situations where scrutiny occurs",
        "is_correct": true
      },
      {
        "id": "psych-sba-050-b",
        "text": "Overwhelming terror of being attacked by wild animals while walking through municipal public parks",
        "is_correct": false
      },
      {
        "id": "psych-sba-050-d",
        "text": "Fixed paranoid delusions that absolute strangers are undercover police agents tracking their movements",
        "is_correct": false
      },
      {
        "id": "psych-sba-050-e",
        "text": "Profound, selective loss of retrograde memory specifically concerning past social interactions",
        "is_correct": false
      },
      {
        "id": "psych-sba-050-c",
        "text": "Excruciating severe physical pain radiating through the arm when shaking hands with strangers",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-051",
    "stem": "Which medication is widely used on an as-needed basis for Performance-Only Social Anxiety Disorder to block peripheral sympathetic autonomic manifestations?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "Propranolol (10-40 mg taken 30-60 minutes before an event) blocks peripheral beta-1 and beta-2 receptors, blunting physical symptoms of sympathetic activation (tremor, palpitations, diaphoresis, voice quivering) without sedation.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-051-a",
        "text": "Propranolol",
        "is_correct": true
      },
      {
        "id": "psych-sba-051-b",
        "text": "Alprazolam administered orally",
        "is_correct": false
      },
      {
        "id": "psych-sba-051-c",
        "text": "Haloperidol taken daily",
        "is_correct": false
      },
      {
        "id": "psych-sba-051-d",
        "text": "Lithium carbonate therapy",
        "is_correct": false
      },
      {
        "id": "psych-sba-051-e",
        "text": "Fluoxetine taken acutely",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-052",
    "stem": "What is the unique pharmacological mechanism and clinical advantage of buspirone when used as an anxiolytic agent?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "Buspirone is a 5-HT1A partial agonist effective for GAD. Unlike benzodiazepines, it lacks sedative, anticonvulsant, muscle-relaxant, or abuse properties, but requires 2-4 weeks of daily dosing for therapeutic onset.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-052-d",
        "text": "Irreversible enzymatic inhibitor of monoamine oxidase B within central nervous system synapses",
        "is_correct": false
      },
      {
        "id": "psych-sba-052-a",
        "text": "Partial agonist at Serotonin 5-HT1A receptors lacking sedative properties",
        "is_correct": true
      },
      {
        "id": "psych-sba-052-e",
        "text": "Direct full agonist acting at central mu-opioid receptors to modulate emotional distress",
        "is_correct": false
      },
      {
        "id": "psych-sba-052-b",
        "text": "Positive allosteric modulator of GABA-A receptors providing an immediate onset of calming action",
        "is_correct": false
      },
      {
        "id": "psych-sba-052-c",
        "text": "Potent competitive antagonist at dopamine D2 receptors preventing acute psychotic episodes",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-053",
    "stem": "Why are Benzodiazepines typically restricted to short-term or acute crisis use in anxiety management?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "Benzodiazepines enhance GABA-A chloride conductance. Chronic use leads to receptor down-regulation, tolerance, physical dependence, cognitive blunting, fall risk in elderly, and a severe withdrawal syndrome (anxiety, tremors, seizures, delirium).",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-053-c",
        "text": "They cause permanent structural destruction of cerebral GABA-A receptor proteins",
        "is_correct": false
      },
      {
        "id": "psych-sba-053-d",
        "text": "They induce severe irreversible nephrotoxicity requiring routine outpatient hemodialysis",
        "is_correct": false
      },
      {
        "id": "psych-sba-053-b",
        "text": "They carry a remarkably high risk of inducing fatal aplastic anemia within forty-eight hours",
        "is_correct": false
      },
      {
        "id": "psych-sba-053-a",
        "text": "Rapid tolerance development, high dependence risk, and potential withdrawal seizures",
        "is_correct": true
      },
      {
        "id": "psych-sba-053-e",
        "text": "They guarantee a rapid biochemical transformation into underlying bipolar affective disorder",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-054",
    "stem": "What is the defining clinical distinction between Obsessions and Compulsions in Obsessive-Compulsive Disorder?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "Obsessions are intrusive, distressing thoughts, urges, or images (contamination, harm, symmetry). Compulsions are repetitive physical (handwashing, checking) or mental (counting, praying) acts performed to neutralize the anxiety.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-054-a",
        "text": "Obsessions are intrusive thoughts causing distress; Compulsions are repetitive behaviors performed to reduce that anxiety",
        "is_correct": true
      },
      {
        "id": "psych-sba-054-b",
        "text": "Obsessions are strictly involuntary physical actions whereas compulsions are strictly cognitive mental images",
        "is_correct": false
      },
      {
        "id": "psych-sba-054-c",
        "text": "Obsessions are consistently experienced as ego-syntonic whereas compulsions are consistently experienced as ego-dystonic",
        "is_correct": false
      },
      {
        "id": "psych-sba-054-d",
        "text": "Obsessions represent fixed psychotic delusions whereas compulsions represent involuntary neurological motor tics",
        "is_correct": false
      },
      {
        "id": "psych-sba-054-e",
        "text": "Obsessions manifest exclusively in adult populations whereas compulsions manifest exclusively in pediatric patients",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-055",
    "stem": "What is the psychotherapeutic gold standard for Obsessive-Compulsive Disorder (OCD)?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "Exposure and Response Prevention (ERP, a form of CBT) is the most effective psychotherapy for OCD: patients are systematically exposed to obsession triggers and prevented from performing the anxiety-reducing compulsive rituals until habituation occurs.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-055-b",
        "text": "Supportive counseling without exposure",
        "is_correct": false
      },
      {
        "id": "psych-sba-055-d",
        "text": "Interpersonal psychotherapy (IPT)",
        "is_correct": false
      },
      {
        "id": "psych-sba-055-a",
        "text": "Exposure and Response Prevention (ERP)",
        "is_correct": true
      },
      {
        "id": "psych-sba-055-c",
        "text": "Psychoanalysis focusing on free association",
        "is_correct": false
      },
      {
        "id": "psych-sba-055-e",
        "text": "Hypnotic suggestion",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-056",
    "stem": "Which pharmacological agents are first-line for Obsessive-Compulsive Disorder, and how do their dosing parameters compare to depression management?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "Pharmacotherapy for OCD requires high doses of SSRIs (e.g. sertraline up to 200-400 mg/day, fluoxetine up to 80 mg/day) or the potent serotonin-reuptake inhibitor TCA Clomipramine, with clinical response taking 8-12 weeks.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-056-a",
        "text": "SSRIs requiring higher doses and longer trial durations than typical for depression",
        "is_correct": true
      },
      {
        "id": "psych-sba-056-b",
        "text": "Lower maintenance doses of standard SSRIs with therapeutic response reliably seen within three to five days",
        "is_correct": false
      },
      {
        "id": "psych-sba-056-d",
        "text": "First-generation typical antipsychotic medications administered as monotherapy for refractory symptom control",
        "is_correct": false
      },
      {
        "id": "psych-sba-056-c",
        "text": "High-potency benzodiazepines utilized alone at maximum therapeutic doses for a strict duration of two weeks",
        "is_correct": false
      },
      {
        "id": "psych-sba-056-e",
        "text": "Mood-stabilizing anticonvulsants such as carbamazepine prescribed exclusively without adjunctive antidepressant therapy",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-057",
    "stem": "Post-Traumatic Stress Disorder requires exposure to trauma, with symptom duration lasting for at least how long?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "PTSD requires symptoms across 4 clusters (intrusion, avoidance, negative alterations in cognition/mood, and hyperarousal) lasting >1 month causing functional impairment. Symptoms lasting 3 days to 1 month represent Acute Stress Disorder.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-057-a",
        "text": "One month",
        "is_correct": true
      },
      {
        "id": "psych-sba-057-b",
        "text": "Twenty-four hours following the triggering traumatic event",
        "is_correct": false
      },
      {
        "id": "psych-sba-057-c",
        "text": "Six consecutive months of uninterrupted emotional distress",
        "is_correct": false
      },
      {
        "id": "psych-sba-057-d",
        "text": "Two full years of persistent clinical impairment",
        "is_correct": false
      },
      {
        "id": "psych-sba-057-e",
        "text": "Two consecutive weeks occurring without accompanying nightmares",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-058",
    "stem": "What are the four core symptom clusters of Post-Traumatic Stress Disorder defined in the DSM-5-TR?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "PTSD diagnostic criteria: 1) Intrusion (flashbacks, nightmares); 2) Avoidance (of trauma-related stimuli); 3) Negative cognitions/mood (detachment, persistent blame, guilt); 4) Arousal/reactivity (hypervigilance, exaggerated startle, irritability).",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-058-c",
        "text": "Intrusion symptoms, persistent avoidance, negative alterations in cognitions and mood, and marked alterations in arousal and reactivity",
        "is_correct": true
      },
      {
        "id": "psych-sba-058-e",
        "text": "Major depression, acute mania, mild hypomania, and stable euthymia periods",
        "is_correct": false
      },
      {
        "id": "psych-sba-058-d",
        "text": "Depersonalization, derealization, dissociative fugue states, and psychogenic amnesia episodes",
        "is_correct": false
      },
      {
        "id": "psych-sba-058-b",
        "text": "Generalized anxiety, specific phobia, cognitive obsession, and ritualistic compulsion patterns",
        "is_correct": false
      },
      {
        "id": "psych-sba-058-a",
        "text": "Visual hallucinations, persecutory delusions, disorganized speech patterns, and catatonia states",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-059",
    "stem": "Which medication is specifically used as an effective adjunctive treatment to reduce trauma-related nightmares in PTSD?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "Prazosin is a lipophilic alpha-1 adrenergic receptor antagonist that crosses the blood-brain barrier and suppresses excessive central noradrenergic hyperactivation during REM sleep, significantly reducing nightmares and sleep trauma in PTSD.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-059-b",
        "text": "Propranolol hydrochloride",
        "is_correct": false
      },
      {
        "id": "psych-sba-059-a",
        "text": "Prazosin",
        "is_correct": true
      },
      {
        "id": "psych-sba-059-e",
        "text": "Haloperidol decanoate",
        "is_correct": false
      },
      {
        "id": "psych-sba-059-c",
        "text": "Zolpidem tartrate",
        "is_correct": false
      },
      {
        "id": "psych-sba-059-d",
        "text": "Clonazepam tablets",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-060",
    "stem": "What is the primary psychological feature that characterizes Body Dysmorphic Disorder?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "BDD involves distressing preoccupation with perceived aesthetic flaws (skin, hair, nose, symmetry) that are unnoticeable to others, associated with repetitive mirror checking, camouflaging, and compulsive cosmetic surgery seeking.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-060-d",
        "text": "Deliberate production or feigning of physical symptoms to consciously assume the sick role",
        "is_correct": false
      },
      {
        "id": "psych-sba-060-c",
        "text": "Persistent fear of having a serious undiagnosed medical illness based on misinterpreting normal sensations",
        "is_correct": false
      },
      {
        "id": "psych-sba-060-b",
        "text": "Severe cognitive distortion of body weight leading to dangerous and profound self-starvation",
        "is_correct": false
      },
      {
        "id": "psych-sba-060-a",
        "text": "Preoccupation with perceived physical defects that are not observable or appear slight to others",
        "is_correct": true
      },
      {
        "id": "psych-sba-060-e",
        "text": "A fixed somatic delusion that a completely foreign alien limb has been surgically transplanted onto the body",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-061",
    "stem": "How is Trichotillomania defined under Obsessive-Compulsive and Related Disorders in the DSM-5-TR?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "Trichotillomania is characterized by recurrent pulling out of one's hair (scalp, eyebrows, eyelashes), producing noticeable patchy alopecia, preceded by rising tension and followed by relief, treated with Habit Reversal Training.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-061-e",
        "text": "Compulsive cutting of other individuals' scalp hair in public settings without their informed consent",
        "is_correct": false
      },
      {
        "id": "psych-sba-061-a",
        "text": "Recurrent pulling out of one's own hair resulting in noticeable hair loss despite cessation attempts",
        "is_correct": true
      },
      {
        "id": "psych-sba-061-b",
        "text": "Compulsive scratching of normal healthy skin until deep ulcerations and bleeding scabs form",
        "is_correct": false
      },
      {
        "id": "psych-sba-061-c",
        "text": "An intense cognitive obsession focused on washing one's scalp hair exactly five times daily",
        "is_correct": false
      },
      {
        "id": "psych-sba-061-d",
        "text": "The unshakable delusion that one's scalp hair is heavily contaminated with microscopic parasitic lice",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-062",
    "stem": "How does Illness Anxiety Disorder fundamentally differ from Somatic Symptom Disorder in clinical presentation?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "In Illness Anxiety Disorder, anxiety centers on the fear of having an undiagnosed life-threatening illness, but somatic symptoms are absent or mild. In Somatic Symptom Disorder, prominent distressing physical symptoms are present.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-062-c",
        "text": "It involves the intentional simulation of medical illness driven by external financial compensation gains",
        "is_correct": false
      },
      {
        "id": "psych-sba-062-e",
        "text": "It features a complete and total lack of any psychological or health-related anxiety whatsoever",
        "is_correct": false
      },
      {
        "id": "psych-sba-062-a",
        "text": "Features preoccupation with having a serious disease with minimal or absent somatic symptoms",
        "is_correct": true
      },
      {
        "id": "psych-sba-062-d",
        "text": "It is characterized by dramatic pseudoneurological manifestations such as psychogenic non-epileptic seizures",
        "is_correct": false
      },
      {
        "id": "psych-sba-062-b",
        "text": "It features multiple prominent and distressing physical somatic complaints including chronic pain and fatigue",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-063",
    "stem": "What is the hallmark clinical presentation of Conversion Disorder (Functional Neurological Symptom Disorder)?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "Conversion disorder features neurological deficits (weakness, sensory loss, blindness, functional seizures) that demonstrate positive clinical evidence of internal inconsistency (e.g. Hoover's sign, tubular visual fields, preserved pupillary light reflex).",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-063-b",
        "text": "Intentional feigning of physical neurological symptoms for secondary financial or legal gain",
        "is_correct": false
      },
      {
        "id": "psych-sba-063-d",
        "text": "Focal physical motor symptoms resulting directly from a confirmed acute cerebral vascular infarction",
        "is_correct": false
      },
      {
        "id": "psych-sba-063-c",
        "text": "Fabrication of acute medical symptoms on one's child to assume the sick role by proxy",
        "is_correct": false
      },
      {
        "id": "psych-sba-063-e",
        "text": "Chronic cognitive preoccupation with normal laboratory findings and routine screening test results",
        "is_correct": false
      },
      {
        "id": "psych-sba-063-a",
        "text": "Symptoms of altered motor or sensory function incompatible with recognized medical conditions",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-064",
    "stem": "What is the clinical finding of 'La Belle Indifférence' traditionally associated with Conversion Disorder?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "'La belle indifférence' describes a relative lack of appropriate emotional concern about a severe disabling symptom (e.g., smiling while reporting complete bilateral lower extremity paralysis), seen in some patients with conversion disorder.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-064-a",
        "text": "A paradoxical lack of emotional concern displayed regarding their profound physical disability",
        "is_correct": true
      },
      {
        "id": "psych-sba-064-d",
        "text": "Intense unprovoked paranoia directed towards attending hospital nursing and medical staff personnel",
        "is_correct": false
      },
      {
        "id": "psych-sba-064-c",
        "text": "Severe violent psychomotor agitation requiring emergency physical and chemical restraint administration",
        "is_correct": false
      },
      {
        "id": "psych-sba-064-b",
        "text": "Uncontrollable hysterical crying spells accompanied by highly dramatic and theatrical behavioral outbursts",
        "is_correct": false
      },
      {
        "id": "psych-sba-064-e",
        "text": "Profound depressive guilt resulting in immediate and impulsive suicidal gesture attempts on the ward",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-065",
    "stem": "How is Malingering formally defined according to the diagnostic standards of the DSM-5-TR?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "Malingering is NOT a psychiatric mental illness, but an intentional fabrication or exaggeration of symptoms for clear secondary gain: financial compensation, disability benefits, evading criminal prosecution, or obtaining narcotics.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-065-e",
        "text": "Intentional production of false symptoms motivated by external incentives like avoiding duty or financial gain",
        "is_correct": true
      },
      {
        "id": "psych-sba-065-d",
        "text": "An acute anxiety disorder specifically triggered by prolonged exposure to sterile hospital environments",
        "is_correct": false
      },
      {
        "id": "psych-sba-065-c",
        "text": "A primary delusional disorder characterized by bizarre grandiose bodily convictions and sensations",
        "is_correct": false
      },
      {
        "id": "psych-sba-065-b",
        "text": "A somatic symptom disorder caused by underlying unconscious internal psychological conflicts",
        "is_correct": false
      },
      {
        "id": "psych-sba-065-a",
        "text": "The intentional fabrication of physical symptoms to assume the sick role without external incentives",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-066",
    "stem": "What is the core behavioral characteristic of Factitious Disorder Imposed on Another (Munchausen Syndrome by Proxy)?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Anxiety Disorders",
    "programme": "mbchb",
    "explanation": "Factitious Disorder Imposed on Another is a severe form of abuse: a perpetrator (commonly the mother) fabricates or induces illness in a victim (e.g. poisoning with insulin, contaminating urine samples) to assume the sick role by proxy.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-066-e",
        "text": "Falsification of physical or psychological signs or induction of disease in another individual without external rewards",
        "is_correct": true
      },
      {
        "id": "psych-sba-066-c",
        "text": "A complex inherited genetic syndrome causing multiple somatic anomalies across biological siblings",
        "is_correct": false
      },
      {
        "id": "psych-sba-066-b",
        "text": "A negligent physician mistakenly ordering unnecessary invasive surgical procedures for a patient",
        "is_correct": false
      },
      {
        "id": "psych-sba-066-d",
        "text": "A school-aged child inventing imaginary physical illnesses specifically to avoid attending classes",
        "is_correct": false
      },
      {
        "id": "psych-sba-066-a",
        "text": "A stressed caregiver neglecting the basic physical needs of a dependent elderly relative without fabrication",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-067",
    "stem": "According to DSM-5-TR, Substance Use Disorder is diagnosed based on at least two criteria across which functional groupings?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "DSM-5-TR integrates abuse and dependence into a single continuum across 11 criteria in 4 domains: Impaired control (1-4), Social impairment (5-7), Risky use (8-9), and Pharmacological (10-11: tolerance and withdrawal). Mild: 2-3; Moderate: 4-5; Severe: ≥6.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-067-d",
        "text": "Impaired control, social impairment, risky use, and pharmacological criteria including tolerance and withdrawal",
        "is_correct": true
      },
      {
        "id": "psych-sba-067-a",
        "text": "Acute intoxication, accidental overdose, hypoxic coma, and subsequent permanent brain death events",
        "is_correct": false
      },
      {
        "id": "psych-sba-067-b",
        "text": "Financial ruin, legal incarceration, domestic physical violence, and eventual marital divorce proceedings",
        "is_correct": false
      },
      {
        "id": "psych-sba-067-e",
        "text": "Strict daily use, morning eye-opener use, solitary consumption, and intense weekend binge patterns",
        "is_correct": false
      },
      {
        "id": "psych-sba-067-c",
        "text": "Genetic predisposition, severe childhood trauma, chronic unemployment, and sustained homelessness states",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-068",
    "stem": "At what specific time window following the cessation of heavy alcohol intake does Delirium Tremens typically peak?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Timeline of alcohol withdrawal: 6-12h: tremors, diaphoresis, nausea; 12-24h: alcoholic hallucinosis (tactile/visual, clear sensorium); 24-48h: withdrawal seizures; 48-96h: Delirium Tremens (fluctuating delirium, autonomic hyperactivity, fever, mortality up to 5-15%).",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-068-d",
        "text": "Twenty-four to forty-eight hours post-cessation, characterized primarily by generalized withdrawal seizures",
        "is_correct": false
      },
      {
        "id": "psych-sba-068-c",
        "text": "Twelve to twenty-four hours post-cessation, presenting with transient visual and auditory alcoholic hallucinosis",
        "is_correct": false
      },
      {
        "id": "psych-sba-068-e",
        "text": "Over two full weeks later, presenting as protracted post-acute neurocognitive withdrawal symptoms",
        "is_correct": false
      },
      {
        "id": "psych-sba-068-b",
        "text": "Six to twelve hours post-cessation, marked by mild autonomic tremulousness and severe nocturnal insomnia",
        "is_correct": false
      },
      {
        "id": "psych-sba-068-a",
        "text": "Forty-eight to ninety-six hours post-cessation",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-069",
    "stem": "What is the primary first-line pharmacological management for severe acute alcohol withdrawal and delirium tremens?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Benzodiazepines are the gold standard for alcohol withdrawal: they act as cross-tolerant GABA-A positive allosteric modulators, suppressing autonomic hyperactivity and preventing seizures and DTs. Lorazepam is preferred in hepatic impairment.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-069-c",
        "text": "Anticonvulsant medications such as phenytoin administered exclusively without sedative coverage",
        "is_correct": false
      },
      {
        "id": "psych-sba-069-b",
        "text": "High-potency typical antipsychotic agents such as haloperidol utilized as standalone monotherapy",
        "is_correct": false
      },
      {
        "id": "psych-sba-069-d",
        "text": "Cardioselective beta-blocker agents such as propranolol prescribed alone to blunt sympathetic surges",
        "is_correct": false
      },
      {
        "id": "psych-sba-069-a",
        "text": "Benzodiazepines",
        "is_correct": true
      },
      {
        "id": "psych-sba-069-e",
        "text": "Controlled intravenous ethanol infusion therapy to slowly taper blood alcohol concentrations",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-070",
    "stem": "Wernicke Encephalopathy is caused by thiamine deficiency and is classically characterized by which clinical triad?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Wernicke encephalopathy is an acute neuroemergency due to thiamine deficiency (poor nutrition and impaired absorption in chronic alcoholism). Triad: confusion, ataxia, ophthalmoplegia/nystagmus. High-dose IV thiamine must be given BEFORE IV glucose.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-070-d",
        "text": "Resting hand tremor, muscular rigidity, and profound bradykinesia characteristic of idiopathic Parkinsonism",
        "is_correct": false
      },
      {
        "id": "psych-sba-070-c",
        "text": "Involuntary choreiform movements, progressive dementia, and prominent psychiatric symptoms in Huntington disease",
        "is_correct": false
      },
      {
        "id": "psych-sba-070-e",
        "text": "High fever, painful nuchal rigidity, and severe photophobia indicative of acute infectious bacterial meningitis",
        "is_correct": false
      },
      {
        "id": "psych-sba-070-b",
        "text": "Severe anterograde memory loss, confabulation, and visual agnosia diagnostic of advanced Korsakoff syndrome",
        "is_correct": false
      },
      {
        "id": "psych-sba-070-a",
        "text": "Encephalopathy, oculomotor dysfunction, and gait ataxia",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-071",
    "stem": "Why must intravenous thiamine be administered before or concurrently with intravenous dextrose in a malnourished patient with suspected alcohol use disorder?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Thiamine is a cofactor for enzymes in glucose metabolism (PDH, alpha-KGDH, transketolase). Giving glucose without thiamine accelerates cellular metabolic crises in thiamine-depleted brains, precipitating acute Wernicke encephalopathy.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-071-e",
        "text": "Glucose metabolism requires thiamine as a mandatory cofactor, and administering glucose alone rapidly depletes remaining stores",
        "is_correct": true
      },
      {
        "id": "psych-sba-071-b",
        "text": "Glucose suppresses thiamine absorption across the blood-brain barrier into cerebral tissue compartments",
        "is_correct": false
      },
      {
        "id": "psych-sba-071-a",
        "text": "Thiamine directly binds glucose to form an active transport complex within the systemic circulation",
        "is_correct": false
      },
      {
        "id": "psych-sba-071-c",
        "text": "Dextrose degrades thiamine into an inactive neurotoxic metabolite that precipitates acute encephalopathy",
        "is_correct": false
      },
      {
        "id": "psych-sba-071-d",
        "text": "Thiamine prevents the sudden development of acute diabetic ketoacidosis in vulnerable dependent patients",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-072",
    "stem": "What clinical presentation is produced by Korsakoff syndrome, which frequently follows untreated Wernicke encephalopathy and is characterized neuropathologically by lesions in the mammillary bodies and mediodorsal thalamus?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Korsakoff syndrome is a chronic amnestic disorder characterized by anterograde amnesia (inability to form new declarative memories), retrograde amnesia, and spontaneous or provoked Confabulation (unconsciously filling memory gaps with fabricated plausible stories).",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-072-d",
        "text": "Anterograde amnesia, retrograde amnesia, and confabulation with preserved intellect",
        "is_correct": true
      },
      {
        "id": "psych-sba-072-b",
        "text": "Profound cortical blindness accompanied by complete visual anosognosia and denial of deficit",
        "is_correct": false
      },
      {
        "id": "psych-sba-072-a",
        "text": "Severe expressive aphasia accompanied by ideomotor limb apraxia and agraphia symptoms",
        "is_correct": false
      },
      {
        "id": "psych-sba-072-e",
        "text": "Sudden recurrent episodes of daytime cataplexy and sleep paralysis associated with hypocretin loss",
        "is_correct": false
      },
      {
        "id": "psych-sba-072-c",
        "text": "Complete loss of long-term procedural motor skills and habit learning capabilities",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-073",
    "stem": "Which medication is an FDA-approved treatment for alcohol dependence that acts as an irreversible inhibitor of aldehyde dehydrogenase?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Disulfiram blocks ALDH, causing toxic acetaldehyde accumulation if ethanol is consumed. This causes flushing, throbbing headache, nausea, vomiting, diaphoresis, and hypotension (disulfiram-ethanol reaction) to serve as an aversive deterrent.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-073-e",
        "text": "Methadone administered as a synthetic opioid agonist maintenance therapy",
        "is_correct": false
      },
      {
        "id": "psych-sba-073-d",
        "text": "Varenicline functioning as a selective nicotinic receptor partial agonist",
        "is_correct": false
      },
      {
        "id": "psych-sba-073-c",
        "text": "Acamprosate functioning as a central nervous system NMDA receptor modulator",
        "is_correct": false
      },
      {
        "id": "psych-sba-073-b",
        "text": "Naltrexone functioning as a competitive mu-opioid receptor antagonist",
        "is_correct": false
      },
      {
        "id": "psych-sba-073-a",
        "text": "Disulfiram",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-074",
    "stem": "What is the primary mechanism of action of naltrexone in treating alcohol use disorder?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Naltrexone is a competitive mu-opioid receptor antagonist. By blocking endogenous opioid signaling that occurs during drinking, it decreases the euphoric 'reward' sensation and reduces heavy drinking days.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-074-a",
        "text": "Blocks mu-opioid receptors to reduce dopamine release and alcohol cravings",
        "is_correct": true
      },
      {
        "id": "psych-sba-074-b",
        "text": "Directly stimulates GABA-A inhibitory receptors to replace alcohol effects within the cortex",
        "is_correct": false
      },
      {
        "id": "psych-sba-074-e",
        "text": "Induces acute nausea and vomiting whenever ethanol odor is detected by the olfactory system",
        "is_correct": false
      },
      {
        "id": "psych-sba-074-c",
        "text": "Inactivates alcohol dehydrogenase enzymes located in the stomach lining and hepatic tissue",
        "is_correct": false
      },
      {
        "id": "psych-sba-074-d",
        "text": "Inhibits serotonin reuptake transporters in the brainstem raphe nuclei pathways",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-075",
    "stem": "What is the primary mechanism of action and route of elimination for acamprosate used in alcohol relapse prevention?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Acamprosate restores balance between neuronal excitation (glutamate/NMDA) and inhibition (GABA) altered by chronic alcohol. Because it is cleared purely renally and undergoes zero hepatic metabolism, it is the agent of choice in cirrhotic patients.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-075-d",
        "text": "Blocks central nicotinic receptors and is eliminated primarily by the respiratory system",
        "is_correct": false
      },
      {
        "id": "psych-sba-075-a",
        "text": "Modulates NMDA receptors and enhances GABAergic transmission; eliminated by the kidneys",
        "is_correct": true
      },
      {
        "id": "psych-sba-075-b",
        "text": "Inhibits hepatic cytochrome enzymes and is eliminated via the biliary system",
        "is_correct": false
      },
      {
        "id": "psych-sba-075-e",
        "text": "Binds central opioid receptors and is eliminated through cutaneous sweat glands",
        "is_correct": false
      },
      {
        "id": "psych-sba-075-c",
        "text": "Stimulates synaptic dopamine release and is metabolized by monoamine oxidase",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-076",
    "stem": "What constitutes the classic clinical triad of acute opioid overdose?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "The opioid overdose toxindrome consists of the classic triad: respiratory depression (rate < 8-10/min), altered mental status/coma, and pinpoint pupils (miosis). Prompt administration of the opioid antagonist Naloxone is life-saving.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-076-a",
        "text": "Respiratory depression, central nervous system depression, and miosis",
        "is_correct": true
      },
      {
        "id": "psych-sba-076-b",
        "text": "Systemic hypertension, severe hyperthermia, and marked pupillary mydriasis",
        "is_correct": false
      },
      {
        "id": "psych-sba-076-e",
        "text": "Severe secretory diarrhea, projectile vomiting, and diffuse piloerection",
        "is_correct": false
      },
      {
        "id": "psych-sba-076-d",
        "text": "Psychomotor agitation, visual hallucinations, and profound hypothermia",
        "is_correct": false
      },
      {
        "id": "psych-sba-076-c",
        "text": "Reflex tachycardia, generalized diaphoresis, and muscular hyperreflexia",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-077",
    "stem": "Why is close clinical monitoring required following the administration of naloxone for acute opioid overdose?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Naloxone competitively displaces opioids from mu, kappa, and delta receptors. Because its duration of action (~30-90 min) is shorter than most ingested opioids, repeated doses or continuous IV infusion are often required to prevent fatal renarcotization.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-077-e",
        "text": "It induces immediate hepatic glucuronidation of circulating fentanyl molecules",
        "is_correct": false
      },
      {
        "id": "psych-sba-077-d",
        "text": "It permanently blocks central GABA-A receptors and causes status epilepticus",
        "is_correct": false
      },
      {
        "id": "psych-sba-077-c",
        "text": "It destroys circulating opioid molecules and causes massive hyperkalemia",
        "is_correct": false
      },
      {
        "id": "psych-sba-077-b",
        "text": "It stimulates central respiratory centers directly and causes cardiac arrest",
        "is_correct": false
      },
      {
        "id": "psych-sba-077-a",
        "text": "Its short half-life creates a high risk of recurrent overdose",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-078",
    "stem": "What are the characteristic clinical signs and symptoms of acute opioid withdrawal?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Opioid withdrawal features flu-like misery: dilated pupils, piloerection ('goosebumps'), rhinorrhea, yawning, abdominal cramping, and diarrhea. Unlike alcohol or benzodiazepine withdrawal, uncomplicated opioid withdrawal is not directly fatal.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-078-c",
        "text": "Profound hypothermia, severe constipation, urinary retention, and miosis",
        "is_correct": false
      },
      {
        "id": "psych-sba-078-b",
        "text": "Generalized seizures, delirium tremens, hyperthermia, and vascular collapse",
        "is_correct": false
      },
      {
        "id": "psych-sba-078-e",
        "text": "Sudden irreversible respiratory arrest and loss of protective airway reflexes",
        "is_correct": false
      },
      {
        "id": "psych-sba-078-a",
        "text": "Lacrimation, rhinorrhea, piloerection, mydriasis, nausea, and muscle cramps",
        "is_correct": true
      },
      {
        "id": "psych-sba-078-d",
        "text": "Complete flaccid paralysis, expressive aphasia, and loss of consciousness",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-079",
    "stem": "Which medication is an orally administered, full Mu-Opioid Receptor Agonist with a long elimination half-life (24-36 hours), widely utilized in Opioid Maintenance Therapy to suppress withdrawal and eliminate cravings?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Methadone is a long-acting synthetic full mu-opioid agonist. Its slow onset and prolonged half-life (24-36 h) prevent withdrawal symptoms and drug cravings without producing sharp euphoria, enabling functional stability in opioid use disorder.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-079-d",
        "text": "Naloxone (pure antagonist)",
        "is_correct": false
      },
      {
        "id": "psych-sba-079-a",
        "text": "Methadone",
        "is_correct": true
      },
      {
        "id": "psych-sba-079-b",
        "text": "Buprenorphine (partial agonist)",
        "is_correct": false
      },
      {
        "id": "psych-sba-079-c",
        "text": "Naltrexone (pure antagonist)",
        "is_correct": false
      },
      {
        "id": "psych-sba-079-e",
        "text": "Fentanyl (short-acting agonist)",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-080",
    "stem": "What is the pharmacological rationale for combining buprenorphine with naloxone in a fixed ratio for substitution therapy?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Sublingually, naloxone has negligible oral/sublingual bioavailability (<10%) while buprenorphine is absorbed. If the tablet is melted down and injected intravenously by an abuser, naloxone has 100% IV bioavailability and precipitates instant withdrawal.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-080-c",
        "text": "Added naloxone prevents buprenorphine from causing severe constipation",
        "is_correct": false
      },
      {
        "id": "psych-sba-080-a",
        "text": "Naloxone has poor bioavailability sublingually but blocks receptors if injected",
        "is_correct": true
      },
      {
        "id": "psych-sba-080-b",
        "text": "Naloxone significantly enhances the sublingual absorption of buprenorphine",
        "is_correct": false
      },
      {
        "id": "psych-sba-080-e",
        "text": "The combination accelerates detoxification and cures dependence within days",
        "is_correct": false
      },
      {
        "id": "psych-sba-080-d",
        "text": "Naloxone stimulates hepatic clearance of active buprenorphine metabolites",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-081",
    "stem": "Through which primary mechanism does cocaine exert its potent stimulant and euphoric effects?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Cocaine competitively blocks dopamine, norepinephrine, and serotonin reuptake transporters, flooding synapses with monoamines (producing euphoria and sympathetic hyperarousal), while blocking voltage-gated Na+ channels (local anesthesia and cardiac arrhythmogenesis).",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-081-c",
        "text": "Reversing the normal concentration gradient of the vesicular monoamine transporter",
        "is_correct": false
      },
      {
        "id": "psych-sba-081-d",
        "text": "Promoting the synthesis and vesicular release of acetylcholine at synapses",
        "is_correct": false
      },
      {
        "id": "psych-sba-081-e",
        "text": "Inactivating monoamine oxidase enzymes located within the mitochondrial membrane",
        "is_correct": false
      },
      {
        "id": "psych-sba-081-b",
        "text": "Directly stimulating postsynaptic beta-1 adrenergic receptors in the myocardium",
        "is_correct": false
      },
      {
        "id": "psych-sba-081-a",
        "text": "Inhibiting monoamine reuptake transporters and blocking sodium channels",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-082",
    "stem": "In a patient presenting with cocaine-induced chest pain and acute coronary syndrome, which class of cardiovascular medications is traditionally contraindicated as monotherapy?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Pure beta-blockers block beta-2 vasodilatory receptors while leaving alpha-1 vasoconstrictor receptors stimulated by massive circulating catecholamines, potentially worsening coronary spasm and hypertension. Benzodiazepines and nitroglycerin are first-line.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-082-a",
        "text": "Pure beta-blockers due to the risk of unopposed alpha-1 vasoconstriction",
        "is_correct": true
      },
      {
        "id": "psych-sba-082-b",
        "text": "Benzodiazepines utilized as first-line treatment for agitation and chest pain",
        "is_correct": false
      },
      {
        "id": "psych-sba-082-c",
        "text": "Direct coronary vasodilators such as sublingual or intravenous nitroglycerin",
        "is_correct": false
      },
      {
        "id": "psych-sba-082-d",
        "text": "Nondihydropyridine calcium channel blockers such as intravenous diltiazem",
        "is_correct": false
      },
      {
        "id": "psych-sba-082-e",
        "text": "Antiplatelet agents such as chewable or enteric-coated oral aspirin",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-083",
    "stem": "By which primary mechanism do amphetamines stimulate the central nervous system?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Amphetamines enter dopaminergic terminals via DAT, disrupt VMAT2 to leak dopamine into the cytosol, and reverse the DAT transporter to pump large amounts of dopamine and norepinephrine out into the synapse.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-083-e",
        "text": "Inhibiting postsynaptic phosphodiesterase-5 enzymes in neuronal tissue",
        "is_correct": false
      },
      {
        "id": "psych-sba-083-c",
        "text": "Stimulating inhibitory GABA-A receptor chloride influx across membranes",
        "is_correct": false
      },
      {
        "id": "psych-sba-083-b",
        "text": "Blocking central muscarinic acetylcholine receptors throughout the brain",
        "is_correct": false
      },
      {
        "id": "psych-sba-083-a",
        "text": "Inverting VMAT2 and reverse-transporting dopamine and norepinephrine",
        "is_correct": true
      },
      {
        "id": "psych-sba-083-d",
        "text": "Directly agonizing mu-opioid receptors within the ventral tegmental area",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-084",
    "stem": "Chronic methamphetamine use is classically associated with which characteristic dental and cutaneous physical findings?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Methamphetamine causes severe bruxism, xerostomia (dry mouth), and craving for sugary drinks, destroying teeth ('meth mouth'). Tactile hallucinations (formication / 'crank bugs') prompt compulsive skin picking and ulcerations.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-084-a",
        "text": "Rampant dental caries and formication with skin excoriations",
        "is_correct": true
      },
      {
        "id": "psych-sba-084-b",
        "text": "Painful gingival hyperplasia and a generalized blanching purpuric rash",
        "is_correct": false
      },
      {
        "id": "psych-sba-084-d",
        "text": "Marked macroglossia and nonpitting pretibial myxedematous skin lesions",
        "is_correct": false
      },
      {
        "id": "psych-sba-084-e",
        "text": "Diffuse dental fluorosis combined with patchy autoimmune vitiligo",
        "is_correct": false
      },
      {
        "id": "psych-sba-084-c",
        "text": "Oral hairy leukoplakia and cutaneous nodular Kaposi sarcoma lesions",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-085",
    "stem": "Phencyclidine intoxication is characterized clinically by which distinctive physical examination sign?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "PCP (a non-competitive NMDA receptor antagonist) characteristically causes multidirectional (rotary or vertical and horizontal) nystagmus, combined with severe combativeness, superhuman strength (analgesia), amnesia, and autonomic instability.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-085-e",
        "text": "Complete loss of deep tendon reflexes accompanied by a clear sensorium",
        "is_correct": false
      },
      {
        "id": "psych-sba-085-d",
        "text": "Severe scleral icterus and flapping hepatic asterixis upon wrist extension",
        "is_correct": false
      },
      {
        "id": "psych-sba-085-c",
        "text": "Complete flaccid muscle paralysis accompanied by peripheral facial palsy",
        "is_correct": false
      },
      {
        "id": "psych-sba-085-b",
        "text": "Bilateral pinpoint pupils accompanied by profound systemic hypothermia",
        "is_correct": false
      },
      {
        "id": "psych-sba-085-a",
        "text": "Rotary nystagmus associated with violent agitation and muscular rigidity",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-086",
    "stem": "What is the primary psychoactive constituent of cannabis sativa that acts as an agonist at cannabinoid receptors?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Delta-9-THC is the principal psychoactive cannabinoid in marijuana, binding presynaptic CB1 receptors in the central nervous system (inhibiting neurotransmitter release) to produce euphoria, altered perception, increased appetite ('munchies'), and tachycardia.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-086-d",
        "text": "Tetrahydrocannabivarin acting as a neutral phytocannabinoid antagonist",
        "is_correct": false
      },
      {
        "id": "psych-sba-086-e",
        "text": "Anandamide functioning as an endogenous arachidonylethanolamide ligand",
        "is_correct": false
      },
      {
        "id": "psych-sba-086-c",
        "text": "Cannabinol functioning as a mildly psychoactive oxidative degradation product",
        "is_correct": false
      },
      {
        "id": "psych-sba-086-b",
        "text": "Cannabidiol functioning as a non-intoxicating phytocannabinoid modulator",
        "is_correct": false
      },
      {
        "id": "psych-sba-086-a",
        "text": "Delta-9-tetrahydrocannabinol",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-087",
    "stem": "Cannabinoid hyperemesis syndrome is classically characterized by which specific clinical presentation?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "CHS occurs in chronic heavy cannabis users: cyclic refractory nausea, intractable vomiting, and abdominal pain pathognomonically relieved by prolonged, scalding-hot showers/baths (which activate TRPV1 heat receptors).",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-087-b",
        "text": "Sudden intractable vomiting episodes relieved exclusively by cold ice packs",
        "is_correct": false
      },
      {
        "id": "psych-sba-087-a",
        "text": "Cyclic nausea and vomiting in chronic users relieved by hot showers",
        "is_correct": true
      },
      {
        "id": "psych-sba-087-d",
        "text": "Persistent vomiting occurring in first-time users that resolves with ethanol",
        "is_correct": false
      },
      {
        "id": "psych-sba-087-c",
        "text": "Chronic secretory diarrhea accompanied by massive lower gastrointestinal bleeding",
        "is_correct": false
      },
      {
        "id": "psych-sba-087-e",
        "text": "Acute gastric dilation requiring emergency decompressive surgical gastrostomy",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-088",
    "stem": "What is the pharmacological mechanism of action of varenicline when used as a smoking cessation aid?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Substance Use",
    "programme": "mbchb",
    "explanation": "Varenicline is a partial agonist at alpha-4-beta-2 nicotinic receptors: it stimulates low-level dopamine release to alleviate withdrawal/cravings, while blocking inhaled nicotine from binding and delivering its euphoric reward.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-088-c",
        "text": "Selective serotonin and norepinephrine reuptake inhibition in limbic pathways",
        "is_correct": false
      },
      {
        "id": "psych-sba-088-d",
        "text": "Direct enzymatic inhibition of hepatic nicotine metabolism pathways",
        "is_correct": false
      },
      {
        "id": "psych-sba-088-e",
        "text": "Irreversible pharmacological blockade of peripheral muscarinic receptors",
        "is_correct": false
      },
      {
        "id": "psych-sba-088-b",
        "text": "Full competitive antagonism at central dopamine D2 receptor subtypes",
        "is_correct": false
      },
      {
        "id": "psych-sba-088-a",
        "text": "Partial agonist at alpha-4-beta-2 nicotinic acetylcholine receptors",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-089",
    "stem": "What are the three cardinal clinical features that distinguish delirium from dementia?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "Delirium is an acute, fluctuating disturbance in attention, orientation, and awareness triggered by an underlying medical condition/toxicity. Dementia (Major Neurocognitive Disorder) has an insidious, progressive course with preserved alertness in early stages.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-089-a",
        "text": "Acute onset, fluctuating course, and primary disturbance in attention",
        "is_correct": true
      },
      {
        "id": "psych-sba-089-d",
        "text": "Permanent irreversible neuronal loss presenting with a clear sensorium",
        "is_correct": false
      },
      {
        "id": "psych-sba-089-e",
        "text": "Completely normal sleep-wake cycles accompanied by isolated personality change",
        "is_correct": false
      },
      {
        "id": "psych-sba-089-c",
        "text": "Presence of aphasia, apraxia, and agnosia with fully intact consciousness",
        "is_correct": false
      },
      {
        "id": "psych-sba-089-b",
        "text": "Insidious onset, progressive course, and preserved baseline attention span",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-090",
    "stem": "What are the two core neuropathological hallmarks of Alzheimer disease found within the cerebral cortex?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "Alzheimer's disease is pathologically defined by: 1) extracellular plaques composed of amyloid-beta (Aβ42 peptides derived from abnormal APP cleavage by beta- and gamma-secretases); 2) intracellular neurofibrillary tangles composed of hyperphosphorylated tau microtubule-associated protein.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-090-a",
        "text": "Extracellular amyloid plaques and intracellular neurofibrillary tangles",
        "is_correct": true
      },
      {
        "id": "psych-sba-090-b",
        "text": "Intracellular alpha-synuclein Lewy bodies and depigmented substantia nigra",
        "is_correct": false
      },
      {
        "id": "psych-sba-090-e",
        "text": "Extensive selective loss of GABAergic medium spiny neurons in the striatum",
        "is_correct": false
      },
      {
        "id": "psych-sba-090-c",
        "text": "Abnormal prion protein scrapie plaques with characteristic spongiform vacuolation",
        "is_correct": false
      },
      {
        "id": "psych-sba-090-d",
        "text": "Intracellular ubiquitinated inclusions of TDP-43 and frontotemporal Pick bodies",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-091",
    "stem": "Inheritance of which apolipoprotein E allele on chromosome 19 confers the highest genetic risk for developing sporadic late-onset Alzheimer disease?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "The APOE-ε4 allele increases the risk of sporadic late-onset AD in a gene-dose dependent manner (1 copy increases risk ~3-fold; 2 copies increase risk ~8-12-fold, shifting onset earlier). APOE-ε2 is protective.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-091-b",
        "text": "APOE epsilon-2 allele which typically exerts a neuroprotective physiological effect",
        "is_correct": false
      },
      {
        "id": "psych-sba-091-d",
        "text": "APOE epsilon-1 rare variant allele associated with altered lipid metabolism",
        "is_correct": false
      },
      {
        "id": "psych-sba-091-a",
        "text": "APOE epsilon-4",
        "is_correct": true
      },
      {
        "id": "psych-sba-091-c",
        "text": "APOE epsilon-3 allele which represents the standard neutral baseline risk",
        "is_correct": false
      },
      {
        "id": "psych-sba-091-e",
        "text": "APOE epsilon-5 atypical variant associated with accelerated atherosclerosis",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-092",
    "stem": "Mutations in which three genes cause Early-Onset Familial Alzheimer's Disease?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "Early-onset AD is caused by dominant mutations in APP (chr 21, explains early AD in Down syndrome due to trisomy 21 gene dosage), PSEN1 (chr 14, most common cause), or PSEN2 (chr 1), all shifting APP processing toward fibrillogenic Aβ42.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-092-b",
        "text": "Huntingtin (HTT), Ataxin-1, and Frataxin genes across different chromosomes",
        "is_correct": false
      },
      {
        "id": "psych-sba-092-c",
        "text": "Notch3, Presenilin 1, and Microtubule-associated protein tau genes",
        "is_correct": false
      },
      {
        "id": "psych-sba-092-d",
        "text": "Alpha-synuclein, Parkin, and PTEN-induced kinase 1 regulatory genes",
        "is_correct": false
      },
      {
        "id": "psych-sba-092-a",
        "text": "APP, Presenilin 1, and Presenilin 2",
        "is_correct": true
      },
      {
        "id": "psych-sba-092-e",
        "text": "Superoxide dismutase 1, Fused in sarcoma, and Chromosome 9 open reading frame 72",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-093",
    "stem": "Which classes of medications are FDA-approved as standard symptomatic treatment for mild-to-moderate and moderate-to-severe Alzheimer's Disease, respectively?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "Cholinesterase inhibitors (donepezil, rivastigmine, galantamine) compensate for basal forebrain cholinergic loss (nucleus basalis of Meynert). Memantine (an uncompetitive NMDA receptor antagonist) protects against glutamate excitotoxicity in moderate-to-severe AD.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-093-d",
        "text": "High-potency benzodiazepines and tricyclic antidepressants combined",
        "is_correct": false
      },
      {
        "id": "psych-sba-093-e",
        "text": "Selective serotonin reuptake inhibitors administered as monotherapy",
        "is_correct": false
      },
      {
        "id": "psych-sba-093-c",
        "text": "High-dose atypical antipsychotics combined with mood-stabilizing lithium",
        "is_correct": false
      },
      {
        "id": "psych-sba-093-b",
        "text": "Dopamine precursors combined with catechol-O-methyltransferase inhibitors",
        "is_correct": false
      },
      {
        "id": "psych-sba-093-a",
        "text": "Cholinesterase inhibitors and NMDA receptor antagonists",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-094",
    "stem": "What are the classic clinical characteristics of Vascular Dementia?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "Vascular dementia (second most common dementia) exhibits a stepwise, fluctuating progression: sudden dips in cognitive performance following small vessel ischemic strokes or lacunar infarcts, accompanied by early executive dysfunction and focal neurological signs.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-094-b",
        "text": "A slow, completely continuous smooth decline in episodic memory without motor signs",
        "is_correct": false
      },
      {
        "id": "psych-sba-094-d",
        "text": "Rapidly progressive fatal dementia with prominent startle myoclonus and seizures",
        "is_correct": false
      },
      {
        "id": "psych-sba-094-a",
        "text": "Stepwise cognitive deterioration with early executive dysfunction and focal signs",
        "is_correct": true
      },
      {
        "id": "psych-sba-094-c",
        "text": "Early prominent visual hallucinations and rapid eye movement sleep behavior disorder",
        "is_correct": false
      },
      {
        "id": "psych-sba-094-e",
        "text": "Profound hyperorality and loss of empathy with completely preserved memory",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-095",
    "stem": "Which triad of core diagnostic features clinically characterizes Dementia with Lewy Bodies?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "DLB features: 1) fluctuating cognition; 2) recurrent, vivid, detailed visual hallucinations (people or animals); 3) spontaneous parkinsonism (rigidity, bradykinesia). It also features REM sleep behavior disorder and severe neuroleptic sensitivity.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-095-d",
        "text": "Rapid myoclonus, cerebellar ataxia, and periodic sharp wave complexes on EEG",
        "is_correct": false
      },
      {
        "id": "psych-sba-095-c",
        "text": "Early prominent behavioral disinhibition, hyperorality, and loss of empathy",
        "is_correct": false
      },
      {
        "id": "psych-sba-095-b",
        "text": "Stepwise cognitive loss, focal hemiparesis, and pseudobulbar affect changes",
        "is_correct": false
      },
      {
        "id": "psych-sba-095-a",
        "text": "Fluctuating cognition, visual hallucinations, and parkinsonism",
        "is_correct": true
      },
      {
        "id": "psych-sba-095-e",
        "text": "Severe retrograde amnesia with pathological confabulation and ophthalmoplegia",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-096",
    "stem": "Patients with Dementia with Lewy Bodies exhibit a life-threatening adverse reaction to which class of medications?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "Patients with DLB have profound nigrostriatal D2 receptor loss and are extraordinarily sensitive to antipsychotics: up to 50% experience severe worsening of parkinsonism, acute catatonia, profound sedation, or death if given D2 blockers.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-096-a",
        "text": "Antipsychotics",
        "is_correct": true
      },
      {
        "id": "psych-sba-096-b",
        "text": "Cholinesterase inhibitors used for cognitive enhancement",
        "is_correct": false
      },
      {
        "id": "psych-sba-096-e",
        "text": "First-generation peripheral antihistamines for allergies",
        "is_correct": false
      },
      {
        "id": "psych-sba-096-c",
        "text": "Levodopa administered at low starting therapeutic doses",
        "is_correct": false
      },
      {
        "id": "psych-sba-096-d",
        "text": "Selective serotonin reuptake inhibitors for depression",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-097",
    "stem": "How is the 'One-Year Rule' applied to clinically distinguish Dementia with Lewy Bodies from Parkinson's Disease Dementia?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "The arbitrary 'one-year rule': if dementia and visual hallucinations precede or appear within 12 months of motor parkinsonian signs -> DLB. If motor Parkinson's disease is present for >1 year (often 5-10 years) before dementia develops -> PDD.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-097-a",
        "text": "In DLB, cognitive decline precedes or coincides with parkinsonism within one year",
        "is_correct": true
      },
      {
        "id": "psych-sba-097-b",
        "text": "DLB occurs exclusively in pediatric patients under one year of age globally",
        "is_correct": false
      },
      {
        "id": "psych-sba-097-e",
        "text": "There is no temporal rule because they represent identical pathological entities",
        "is_correct": false
      },
      {
        "id": "psych-sba-097-c",
        "text": "PDD responds completely to levodopa within one year while DLB fails to respond",
        "is_correct": false
      },
      {
        "id": "psych-sba-097-d",
        "text": "DLB patients survive for a mandatory duration of exactly one year after diagnosis",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-098",
    "stem": "What are the pathognomonic histological inclusions found in Dementia with Lewy Bodies and Parkinson's Disease?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "Lewy bodies are intracytoplasmic inclusions consisting of insoluble alpha-synuclein fibrils, ubiquitin, and neurofilaments, localized to brainstem and cortical neurons (staining positively with anti-alpha-synuclein immunohistochemistry).",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-098-b",
        "text": "Neurofibrillary tangles containing hyperphosphorylated tau protein filaments",
        "is_correct": false
      },
      {
        "id": "psych-sba-098-a",
        "text": "Lewy bodies",
        "is_correct": true
      },
      {
        "id": "psych-sba-098-d",
        "text": "Intranuclear polyglutamine inclusions within degenerating neurons",
        "is_correct": false
      },
      {
        "id": "psych-sba-098-e",
        "text": "Extracellular amyloid-beta plaques distributed across the neocortex",
        "is_correct": false
      },
      {
        "id": "psych-sba-098-c",
        "text": "Pick bodies composed of truncated 3-repeat tau protein aggregates",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-099",
    "stem": "What are the early presenting features of Behavioral-Variant Frontotemporal Dementia?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "bvFTD (Pick disease) manifests as personality breakdown: social disinhibition (inappropriate sexual remarks, shoplifting), apathy, loss of empathy, dietary changes (hyperorality, sweet cravings), and compulsive routines. Episodic memory is spared early.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-099-b",
        "text": "Early profound episodic anterograde amnesia with preserved social manners",
        "is_correct": false
      },
      {
        "id": "psych-sba-099-d",
        "text": "Acute onset of confusion with fluctuating attention and visual field loss",
        "is_correct": false
      },
      {
        "id": "psych-sba-099-c",
        "text": "Early recurrent visual hallucinations with resting pill-rolling tremor",
        "is_correct": false
      },
      {
        "id": "psych-sba-099-e",
        "text": "Sudden choreoathetosis with rapid executive deterioration and psychosis",
        "is_correct": false
      },
      {
        "id": "psych-sba-099-a",
        "text": "Early personality changes, disinhibition, and apathy with preserved memory",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-100",
    "stem": "Which distinct structural neuroimaging pattern is typically displayed in Frontotemporal Lobar Degeneration?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "FTD displays marked, circumscribed atrophy of the frontal and anterior temporal lobes, producing dramatic narrowing of gyri and widening of sulci resembling the thin edge of a knife ('knife-edge gyral atrophy').",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-100-c",
        "text": "Selective bilateral atrophy of the caudate nuclei with ventricular box-car dilatation",
        "is_correct": false
      },
      {
        "id": "psych-sba-100-d",
        "text": "Severe symmetric atrophy of the cerebellar hemispheres and brainstem pons only",
        "is_correct": false
      },
      {
        "id": "psych-sba-100-e",
        "text": "Multiple lacunar infarcts concentrated extensively within the internal capsule",
        "is_correct": false
      },
      {
        "id": "psych-sba-100-a",
        "text": "Asymmetric frontotemporal atrophy",
        "is_correct": true
      },
      {
        "id": "psych-sba-100-b",
        "text": "Diffuse, symmetrical cortical atrophy maximal in the medial temporal lobes",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-101",
    "stem": "Which clinical triad classically characterizes Normal Pressure Hydrocephalus?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "NPH (Hakim-Adams triad: 'wet, wobbly, and weird') features: 1) gait apraxia (broad-based, slow, magnetic gait - feet glued to floor); 2) urinary urgency/incontinence; 3) psychomotor slowing/dementia. Ventricles are dilated out of proportion to sulcal atrophy.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-101-d",
        "text": "Sensory aphasia, ideomotor apraxia, and visual agnosia syndromes",
        "is_correct": false
      },
      {
        "id": "psych-sba-101-c",
        "text": "Resting tremor, cogwheel rigidity, and progressive postural instability",
        "is_correct": false
      },
      {
        "id": "psych-sba-101-e",
        "text": "Visual hallucinations, persecutory paranoia, and somatic delusions",
        "is_correct": false
      },
      {
        "id": "psych-sba-101-b",
        "text": "Severe headache, bilateral papilledema, and projectile morning vomiting",
        "is_correct": false
      },
      {
        "id": "psych-sba-101-a",
        "text": "Gait disturbance, urinary incontinence, and dementia",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-102",
    "stem": "Which diagnostic and therapeutic procedure confirms Normal Pressure Hydrocephalus and predicts shunt response?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "A high-volume CSF tap test (removing 30-50 mL CSF) is diagnostic: significant improvement in gait velocity, balance, and turning steps evaluated within hours confirms NPH and strongly predicts positive response to VP shunting.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-102-e",
        "text": "Genetic testing for pathological huntingtin trinucleotide repeat expansions",
        "is_correct": false
      },
      {
        "id": "psych-sba-102-c",
        "text": "Serum measurement demonstrating an opening pressure greater than 300 mm H2O",
        "is_correct": false
      },
      {
        "id": "psych-sba-102-b",
        "text": "Transcranial Doppler ultrasound showing complete reversal of basilar flow",
        "is_correct": false
      },
      {
        "id": "psych-sba-102-d",
        "text": "Electroencephalogram showing periodic lateralized epileptiform discharges",
        "is_correct": false
      },
      {
        "id": "psych-sba-102-a",
        "text": "High-volume lumbar puncture",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-103",
    "stem": "What are the clinical characteristics of Creutzfeldt-Jakob Disease?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "CJD is a rapidly fatal neurodegenerative prion disease: rapid cognitive decline (weeks to months), myoclonus provoked by loud sounds/startle, ataxia, cortical blindness, and diagnostic periodic sharp-wave complexes on EEG.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-103-c",
        "text": "Stepwise cognitive deterioration following multiple transient ischemic attacks",
        "is_correct": false
      },
      {
        "id": "psych-sba-103-a",
        "text": "Rapidly progressive dementia, startle myoclonus, and periodic discharges on EEG",
        "is_correct": true
      },
      {
        "id": "psych-sba-103-b",
        "text": "Indolent memory loss developing over 15 years with a completely normal EEG",
        "is_correct": false
      },
      {
        "id": "psych-sba-103-d",
        "text": "Fluctuating attention with vivid animal hallucinations and parkinsonism signs",
        "is_correct": false
      },
      {
        "id": "psych-sba-103-e",
        "text": "Childhood onset of chorea, emotional lability, and marked caudate atrophy",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-104",
    "stem": "What is the characteristic neuropathological finding in brain biopsy or autopsy of a patient with Creutzfeldt-Jakob Disease?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "CJD is characterized by spongiform change (fine vacuolation of the neuropil and neuronal cytoplasm), marked neuronal loss, and reactive astrogliosis caused by conformational conversion of normal PrPC to beta-sheet-rich, protease-resistant PrPSc.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-104-c",
        "text": "Round intracytoplasmic alpha-synuclein inclusions within brainstem nuclei",
        "is_correct": false
      },
      {
        "id": "psych-sba-104-b",
        "text": "Dense extracellular plaques containing amyloid-beta with neurofibrillary tangles",
        "is_correct": false
      },
      {
        "id": "psych-sba-104-d",
        "text": "Perivascular cuffing of CD8+ T lymphocytes and extensive central demyelination",
        "is_correct": false
      },
      {
        "id": "psych-sba-104-e",
        "text": "Extensive caseous necrosis surrounded by multinucleated Langhans giant cells",
        "is_correct": false
      },
      {
        "id": "psych-sba-104-a",
        "text": "Spongiform encephalopathy",
        "is_correct": true
      }
    ]
  },
  {
    "id": "psych-sba-105",
    "stem": "Which cerebrospinal fluid laboratory finding is highly sensitive and specific for sporadic Creutzfeldt-Jakob Disease?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "The RT-QuIC assay directly detects minute quantities of misfolded prion protein (PrPSc) in CSF with >95% sensitivity and >98% specificity. Elevated 14-3-3 and total tau proteins indicate acute neuronal destruction.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-105-d",
        "text": "Significantly high levels of total tau protein combined with low amyloid-beta",
        "is_correct": false
      },
      {
        "id": "psych-sba-105-b",
        "text": "Elevated oligoclonal IgG bands and a persistently elevated calculated IgG index",
        "is_correct": false
      },
      {
        "id": "psych-sba-105-a",
        "text": "RT-QuIC assay and 14-3-3 protein",
        "is_correct": true
      },
      {
        "id": "psych-sba-105-c",
        "text": "Marked reduction in fluid glucose accompanied by polymorphonuclear pleocytosis",
        "is_correct": false
      },
      {
        "id": "psych-sba-105-e",
        "text": "Presence of multiple acid-fast bacilli identified on Ziehl-Neelsen staining",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-106",
    "stem": "Huntington's Disease is an autosomal dominant neurodegenerative disorder caused by which genetic mutation?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "Huntington's disease is caused by an expanded CAG trinucleotide repeat (>36 repeats; fully penetrant at ≥40) in the HTT gene on 4p16, encoding mutant huntingtin. Exhibits anticipation (earlier onset and greater severity in subsequent generations, especially paternal transmission).",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-106-e",
        "text": "A missense point mutation located in the superoxide dismutase gene",
        "is_correct": false
      },
      {
        "id": "psych-sba-106-c",
        "text": "A CTG trinucleotide repeat expansion in the DMPK gene on chromosome 19",
        "is_correct": false
      },
      {
        "id": "psych-sba-106-b",
        "text": "A CGG trinucleotide repeat expansion in the FMR1 gene on the X chromosome",
        "is_correct": false
      },
      {
        "id": "psych-sba-106-a",
        "text": "A CAG repeat expansion in the HTT gene",
        "is_correct": true
      },
      {
        "id": "psych-sba-106-d",
        "text": "A GAA trinucleotide repeat expansion in the FXN gene on chromosome 9",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-107",
    "stem": "Which brain structures undergo selective, profound atrophy in Huntington's Disease?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "Huntington's disease selectively destroys GABAergic, enkephalin-containing medium spiny neurons in the striatum (caudate nucleus and putamen). Caudate head atrophy flattens the lateral border of the frontal horn of the lateral ventricles.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-107-a",
        "text": "Caudate nucleus and putamen",
        "is_correct": true
      },
      {
        "id": "psych-sba-107-e",
        "text": "Mammillary bodies and anterior thalamic nuclei within the limbic system",
        "is_correct": false
      },
      {
        "id": "psych-sba-107-b",
        "text": "Substantia nigra pars compacta dopaminergic neurons exclusively",
        "is_correct": false
      },
      {
        "id": "psych-sba-107-d",
        "text": "Anterior horn motor neurons located throughout the spinal cord gray matter",
        "is_correct": false
      },
      {
        "id": "psych-sba-107-c",
        "text": "Hippocampus and adjacent entorhinal cortex structures only",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-108",
    "stem": "Which medication is FDA-approved for the treatment of chorea in Huntington's disease by inhibiting vesicular monoamine transporter 2?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "Tetrabenazine and deutetrabenazine reversibly inhibit VMAT2, depleting presynaptic dopamine stores and reducing hyperkinetic choreiform movements in Huntington's disease.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-108-d",
        "text": "Tetrabenazine",
        "is_correct": true
      },
      {
        "id": "psych-sba-108-c",
        "text": "Levodopa and carbidopa combination therapy",
        "is_correct": false
      },
      {
        "id": "psych-sba-108-b",
        "text": "Donepezil hydrochloride",
        "is_correct": false
      },
      {
        "id": "psych-sba-108-a",
        "text": "Memantine hydrochloride",
        "is_correct": false
      },
      {
        "id": "psych-sba-108-e",
        "text": "Riluzole suspension",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-109",
    "stem": "What is the primary neurochemical deficit in Alzheimer's disease that is targeted by first-line pharmacotherapies?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "The 'cholinergic hypothesis' of AD demonstrates that progressive loss of choline acetyltransferase (ChAT) and degeneration of cholinergic projection neurons from the basal forebrain (nucleus basalis of Meynert) causes memory loss, targeted by cholinesterase inhibitors.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-109-d",
        "text": "Acetylcholine deficiency",
        "is_correct": true
      },
      {
        "id": "psych-sba-109-c",
        "text": "Excessive dopamine synthesis in the ventral tegmental area",
        "is_correct": false
      },
      {
        "id": "psych-sba-109-e",
        "text": "Complete loss of serotonin receptors in the dorsal raphe nucleus",
        "is_correct": false
      },
      {
        "id": "psych-sba-109-b",
        "text": "Deficiency of GABA in the substantia nigra pars reticulata",
        "is_correct": false
      },
      {
        "id": "psych-sba-109-a",
        "text": "Hyperactivation of glycine receptors in the spinal cord",
        "is_correct": false
      }
    ]
  },
  {
    "id": "psych-sba-110",
    "stem": "In an elderly patient admitted to the hospital with acute delirium, what is the first and most essential clinical step in management?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Psychiatry",
    "section": "Neurocognitive Disorders",
    "programme": "mbchb",
    "explanation": "Delirium is a medical emergency representing brain failure secondary to systemic illness. Management requires identifying and reversing the precipitant (infection, drugs, metabolic derangement) and providing environmental support; sedatives are used only for severe agitation threatening safety.",
    "reference": "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    "options": [
      {
        "id": "psych-sba-110-e",
        "text": "Identify and treat the underlying medical etiology",
        "is_correct": true
      },
      {
        "id": "psych-sba-110-a",
        "text": "Immediately administer high-dose physical and chemical restraints",
        "is_correct": false
      },
      {
        "id": "psych-sba-110-b",
        "text": "Prescribe oral donepezil hydrochloride for cognitive enhancement",
        "is_correct": false
      },
      {
        "id": "psych-sba-110-c",
        "text": "Order immediate long-term nursing home placement",
        "is_correct": false
      },
      {
        "id": "psych-sba-110-d",
        "text": "Administer high-dose intravenous lorazepam as first-line monotherapy",
        "is_correct": false
      }
    ]
  }
]
