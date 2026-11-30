import { SURGERY_QUESTIONS } from "./questions/surgery"
import { INTERNAL_MEDICINE_QUESTIONS } from "./questions/internal-medicine"
import { PAEDIATRICS_QUESTIONS } from "./questions/paediatrics"
import { OBSTETRICS_GYNAECOLOGY_QUESTIONS } from "./questions/obstetrics-gynaecology"
import { PHARMACOLOGY_QUESTIONS } from "./questions/pharmacology"
import { ANATOMY_QUESTIONS } from "./questions/anatomy"
import { PHYSIOLOGY_QUESTIONS } from "./questions/physiology"
import { HISTOLOGY_QUESTIONS } from "./questions/histology"
import { EMBRYOLOGY_QUESTIONS } from "./questions/embryology"
import { HISTOPATHOLOGY_QUESTIONS } from "./questions/histopathology"
import { COMMUNITY_MEDICINE_QUESTIONS } from "./questions/community-medicine"
import { PSYCHIATRY_QUESTIONS } from "./questions/psychiatry"
import { DERMATOLOGY_QUESTIONS } from "./questions/dermatology"

export {
  SURGERY_QUESTIONS,
  INTERNAL_MEDICINE_QUESTIONS,
  PAEDIATRICS_QUESTIONS,
  OBSTETRICS_GYNAECOLOGY_QUESTIONS,
  PHARMACOLOGY_QUESTIONS,
  ANATOMY_QUESTIONS,
  PHYSIOLOGY_QUESTIONS,
  HISTOLOGY_QUESTIONS,
  EMBRYOLOGY_QUESTIONS,
  HISTOPATHOLOGY_QUESTIONS,
  COMMUNITY_MEDICINE_QUESTIONS,
  PSYCHIATRY_QUESTIONS,
  DERMATOLOGY_QUESTIONS,
}

/**
 * lib/data/mcq-bank.ts
 * PodMyth MCQ Question Bank
 * Sources: Snell (Anatomy), Junqueira (Histology), Langman (Embryology),
 * Ganong (Physiology), Robbins (Histopathology), Bailey & Love (Surgery),
 * Coovadia (Paediatrics), Macleod's (Internal Medicine), WHO Guidelines
 */

// ─── Types ────────────────────────────────────────────────────────────────────

export type QuestionType = "sba" | "true_false" | "multiple_true_false"

export interface MCQOption {
  id: string
  text: string
  is_correct: boolean
}

export interface MCQQuestion {
  id: string
  stem: string
  question_type: QuestionType
  difficulty: "easy" | "medium" | "hard"
  subject: string
  section: string
  programme: "mbchb" | "bds" | "both"
  explanation: string
  reference: string
  options: MCQOption[]
}

export interface MCQCourseSection {
  id: string
  name: string
  questionCount: number
}

export interface MCQCourse {
  id: string
  name: string
  icon: string
  sections: MCQCourseSection[]
  programme: "mbchb" | "bds" | "both"
  textbook: string
}

// ─── Question Bank ────────────────────────────────────────────────────────────

const ORIGINAL_INLINE_MCQ_BANK: MCQQuestion[] = [

  // ═══════════════════════════════════
  // PHYSIOLOGY — Cardiovascular
  // ═══════════════════════════════════
  {
    id: "sba-phys-cvs-001",
    stem: "A 68-year-old man is found to have a resting heart rate of 45 bpm. His ECG shows regular P waves followed by QRS complexes with a constant PR interval of 0.24 seconds. What is the MOST likely diagnosis?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Physiology",
    section: "Cardiovascular Physiology",
    programme: "both",
    explanation: "A PR interval >0.20 seconds (200 ms) defines first-degree heart block. All impulses are conducted, so P:QRS ratio is 1:1 and rhythm is regular. The long PR interval indicates delayed conduction through the AV node. It is not a 'block' in the strict sense — no beats are dropped.",
    reference: "Ganong's Review of Medical Physiology, 26th Ed. (Chapter 30: Heart as a Pump)",
    options: [
      { id: "sba-phys-cvs-001-a", text: "Third-degree (complete) heart block", is_correct: false },
      { id: "sba-phys-cvs-001-b", text: "Second-degree Mobitz type I block", is_correct: false },
      { id: "sba-phys-cvs-001-c", text: "First-degree heart block", is_correct: true },
      { id: "sba-phys-cvs-001-d", text: "Sinoatrial exit block", is_correct: false },
      { id: "sba-phys-cvs-001-e", text: "Junctional rhythm", is_correct: false },
    ],
  },
  {
    id: "tf-phys-cvs-001",
    stem: "The Frank-Starling mechanism states that an increase in end-diastolic volume leads to increased stroke volume.",
    question_type: "true_false",
    difficulty: "easy",
    subject: "Physiology",
    section: "Cardiovascular Physiology",
    programme: "both",
    explanation: "This is the core principle of the Frank-Starling law: as the ventricle fills more (greater preload/EDV), the myocardial fibres are stretched further, leading to more forceful contraction and increased stroke volume. This allows the heart to match output to venous return.",
    reference: "Ganong's Review of Medical Physiology, 26th Ed. (Chapter 30)",
    options: [
      { id: "tf-phys-cvs-001-t", text: "True", is_correct: true },
      { id: "tf-phys-cvs-001-f", text: "False", is_correct: false },
    ],
  },
  {
    id: "mtf-phys-cvs-001",
    stem: "Regarding the cardiac action potential in ventricular myocytes:",
    question_type: "multiple_true_false",
    difficulty: "medium",
    subject: "Physiology",
    section: "Cardiovascular Physiology",
    programme: "both",
    explanation: "Phase 0 (rapid depolarisation) is due to Na+ influx. Phase 2 (plateau) is due to Ca2+ influx via L-type channels, balanced by K+ efflux — unique to cardiac cells. The refractory period prevents tetanic contraction. The resting membrane potential is approximately -90 mV maintained by K+ leak channels.",
    reference: "Ganong's Review of Medical Physiology, 26th Ed. (Chapter 29: Excitable Tissue: Heart)",
    options: [
      { id: "mtf-phys-cvs-001-a", text: "Phase 0 (rapid upstroke) is caused by rapid influx of Na+ ions", is_correct: true },
      { id: "mtf-phys-cvs-001-b", text: "The plateau phase (Phase 2) is due to Ca2+ entry through L-type channels", is_correct: true },
      { id: "mtf-phys-cvs-001-c", text: "The resting membrane potential of ventricular cells is approximately -55 mV", is_correct: false },
      { id: "mtf-phys-cvs-001-d", text: "The long refractory period prevents tetanic contraction of the heart", is_correct: true },
    ],
  },
  {
    id: "sba-phys-cvs-002",
    stem: "A patient's arterial blood pressure is 120/80 mmHg and heart rate is 75 bpm. Stroke volume is 70 mL. What is the cardiac output?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Physiology",
    section: "Cardiovascular Physiology",
    programme: "both",
    explanation: "Cardiac output (CO) = Stroke Volume (SV) × Heart Rate (HR). CO = 70 mL × 75 beats/min = 5,250 mL/min ≈ 5.25 L/min. Normal resting CO is 4–8 L/min.",
    reference: "Ganong's Review of Medical Physiology, 26th Ed. (Chapter 30)",
    options: [
      { id: "sba-phys-cvs-002-a", text: "2.5 L/min", is_correct: false },
      { id: "sba-phys-cvs-002-b", text: "5.25 L/min", is_correct: true },
      { id: "sba-phys-cvs-002-c", text: "7.0 L/min", is_correct: false },
      { id: "sba-phys-cvs-002-d", text: "10.5 L/min", is_correct: false },
    ],
  },
  {
    id: "tf-phys-cvs-002",
    stem: "Baroreceptors in the carotid sinus respond to increased arterial pressure by decreasing heart rate.",
    question_type: "true_false",
    difficulty: "easy",
    subject: "Physiology",
    section: "Cardiovascular Physiology",
    programme: "both",
    explanation: "Stretch-sensitive baroreceptors in the carotid sinus and aortic arch detect increased arterial pressure. Afferent signals via CN IX (Hering's nerve) and CN X reach the nucleus tractus solitarius. This activates the vagus (CN X) and inhibits sympathetic outflow, causing bradycardia and vasodilation, thereby reducing BP — the baroreflex.",
    reference: "Ganong's Review of Medical Physiology, 26th Ed. (Chapter 32: Cardiovascular Regulatory Mechanisms)",
    options: [
      { id: "tf-phys-cvs-002-t", text: "True", is_correct: true },
      { id: "tf-phys-cvs-002-f", text: "False", is_correct: false },
    ],
  },

  // ═══════════════════════════════════
  // PHYSIOLOGY — Respiratory
  // ═══════════════════════════════════
  {
    id: "sba-phys-resp-001",
    stem: "A mountaineer at high altitude has an arterial PO2 of 50 mmHg. Which of the following physiological responses is MOST important in maintaining adequate tissue oxygen delivery in this acute setting?",
    question_type: "sba",
    difficulty: "hard",
    subject: "Physiology",
    section: "Respiratory Physiology",
    programme: "both",
    explanation: "The primary acute response to hypoxia at altitude is hyperventilation driven by peripheral chemoreceptors (carotid bodies), which detect low PO2. This reduces PaCO2 (hypocapnia) and raises PAO2. Polycythaemia and 2,3-DPG increases are chronic adaptations.",
    reference: "Ganong's Review of Medical Physiology, 26th Ed. (Chapter 36: Regulation of Respiration)",
    options: [
      { id: "sba-phys-resp-001-a", text: "Increased erythropoietin production", is_correct: false },
      { id: "sba-phys-resp-001-b", text: "Hyperventilation driven by peripheral chemoreceptors", is_correct: true },
      { id: "sba-phys-resp-001-c", text: "Increased 2,3-DPG production", is_correct: false },
      { id: "sba-phys-resp-001-d", text: "Pulmonary vasoconstriction", is_correct: false },
      { id: "sba-phys-resp-001-e", text: "Systemic vasodilation", is_correct: false },
    ],
  },
  {
    id: "tf-phys-resp-001",
    stem: "Surfactant produced by type II pneumocytes reduces alveolar surface tension and prevents alveolar collapse.",
    question_type: "true_false",
    difficulty: "easy",
    subject: "Physiology",
    section: "Respiratory Physiology",
    programme: "both",
    explanation: "Pulmonary surfactant (dipalmitoylphosphatidylcholine, DPPC) is produced by type II pneumocytes and lines the alveolar air-liquid interface. It reduces surface tension, thereby reducing the work of breathing, increasing lung compliance, and preventing end-expiratory alveolar collapse. Its deficiency in premature infants causes respiratory distress syndrome (RDS).",
    reference: "Ganong's Review of Medical Physiology, 26th Ed. (Chapter 34: Pulmonary Function)",
    options: [
      { id: "tf-phys-resp-001-t", text: "True", is_correct: true },
      { id: "tf-phys-resp-001-f", text: "False", is_correct: false },
    ],
  },
  {
    id: "mtf-phys-resp-001",
    stem: "Regarding oxygen transport in blood:",
    question_type: "multiple_true_false",
    difficulty: "medium",
    subject: "Physiology",
    section: "Respiratory Physiology",
    programme: "both",
    explanation: "About 98-99% of O2 is transported bound to haemoglobin; only ~1-2% is dissolved. Each haemoglobin molecule (4 haem groups) can carry 4 O2. The normal P50 (PO2 at which Hb is 50% saturated) is ~27 mmHg. Fetal haemoglobin (HbF) has a higher O2 affinity (shifted left) due to less binding of 2,3-DPG.",
    reference: "Ganong's Review of Medical Physiology, 26th Ed. (Chapter 35: Gas Transport & pH)",
    options: [
      { id: "mtf-phys-resp-001-a", text: "Approximately 98% of oxygen in blood is transported bound to haemoglobin", is_correct: true },
      { id: "mtf-phys-resp-001-b", text: "Fetal haemoglobin has a higher affinity for oxygen than adult haemoglobin", is_correct: true },
      { id: "mtf-phys-resp-001-c", text: "Increased 2,3-DPG causes a left shift in the oxygen-haemoglobin dissociation curve", is_correct: false },
      { id: "mtf-phys-resp-001-d", text: "Carbon dioxide is transported mainly as bicarbonate in plasma", is_correct: true },
    ],
  },

  // ═══════════════════════════════════
  // ANATOMY — Upper Limb
  // ═══════════════════════════════════
  {
    id: "sba-anat-ul-001",
    stem: "A 32-year-old construction worker sustains a fracture of the surgical neck of the humerus after falling from scaffolding. On examination he is unable to abduct the arm at the shoulder and has sensory loss over a small area on the lateral aspect of the upper arm. Which nerve has been injured?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Anatomy",
    section: "Upper Limb",
    programme: "both",
    explanation: "The axillary nerve (C5, C6) wraps around the surgical neck of the humerus in the quadrangular space. It supplies the deltoid (responsible for arm abduction beyond 15°) and teres minor, and provides cutaneous innervation to the regimental badge area over the lateral upper arm. Fracture of the surgical neck classically injures this nerve.",
    reference: "Snell's Clinical Anatomy by Regions, 10th Ed. (Upper Limb: Axillary Nerve)",
    options: [
      { id: "sba-anat-ul-001-a", text: "Radial nerve", is_correct: false },
      { id: "sba-anat-ul-001-b", text: "Axillary nerve", is_correct: true },
      { id: "sba-anat-ul-001-c", text: "Suprascapular nerve", is_correct: false },
      { id: "sba-anat-ul-001-d", text: "Musculocutaneous nerve", is_correct: false },
      { id: "sba-anat-ul-001-e", text: "Upper subscapular nerve", is_correct: false },
    ],
  },
  {
    id: "sba-anat-ul-002",
    stem: "A 50-year-old woman presents with wasting of the thenar eminence and tingling of the thumb, index, and middle fingers. Her symptoms worsen at night. Phalen's test is positive. What is the MOST likely diagnosis?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Anatomy",
    section: "Upper Limb",
    programme: "both",
    explanation: "Carpal tunnel syndrome results from compression of the median nerve within the carpal tunnel beneath the flexor retinaculum. The median nerve supplies the thenar muscles (abductor pollicis brevis, opponens pollicis, flexor pollicis brevis) and sensation to the lateral 3½ digits. Night worsening is characteristic. Phalen's test (sustained wrist flexion reproducing symptoms) is positive.",
    reference: "Snell's Clinical Anatomy by Regions, 10th Ed. (Upper Limb: Carpal Tunnel)",
    options: [
      { id: "sba-anat-ul-002-a", text: "Cubital tunnel syndrome", is_correct: false },
      { id: "sba-anat-ul-002-b", text: "Carpal tunnel syndrome", is_correct: true },
      { id: "sba-anat-ul-002-c", text: "Radial tunnel syndrome", is_correct: false },
      { id: "sba-anat-ul-002-d", text: "Pronator teres syndrome", is_correct: false },
      { id: "sba-anat-ul-002-e", text: "Thoracic outlet syndrome", is_correct: false },
    ],
  },
  {
    id: "tf-anat-ul-001",
    stem: "The ulnar nerve passes anterior to the medial epicondyle of the humerus in the cubital tunnel.",
    question_type: "true_false",
    difficulty: "easy",
    subject: "Anatomy",
    section: "Upper Limb",
    programme: "both",
    explanation: "FALSE. The ulnar nerve passes POSTERIOR to the medial epicondyle in the cubital tunnel (cubital tunnel = groove between medial epicondyle and olecranon). This is why a direct blow to the 'funny bone' causes ulnar paraesthesia. Anterior transposition of the ulnar nerve is a surgical option for cubital tunnel syndrome.",
    reference: "Snell's Clinical Anatomy by Regions, 10th Ed. (Upper Limb: Ulnar Nerve)",
    options: [
      { id: "tf-anat-ul-001-t", text: "True", is_correct: false },
      { id: "tf-anat-ul-001-f", text: "False", is_correct: true },
    ],
  },
  {
    id: "mtf-anat-ul-001",
    stem: "Regarding the brachial plexus:",
    question_type: "multiple_true_false",
    difficulty: "hard",
    subject: "Anatomy",
    section: "Upper Limb",
    programme: "both",
    explanation: "The brachial plexus arises from C5-T1. Erb's palsy (upper trunk injury, C5-C6) causes waiter's tip posture. Klumpke's palsy (lower trunk injury, C8-T1) causes claw hand and Horner's syndrome if T1 sympathetics are disrupted. The musculocutaneous nerve is a terminal branch of the lateral cord (C5, C6, C7).",
    reference: "Snell's Clinical Anatomy by Regions, 10th Ed. (Upper Limb: Brachial Plexus)",
    options: [
      { id: "mtf-anat-ul-001-a", text: "The brachial plexus is formed from the anterior primary rami of C5 to T1", is_correct: true },
      { id: "mtf-anat-ul-001-b", text: "Erb's palsy results from injury to the upper trunk (C5–C6)", is_correct: true },
      { id: "mtf-anat-ul-001-c", text: "Klumpke's palsy can cause Horner's syndrome due to involvement of T1", is_correct: true },
      { id: "mtf-anat-ul-001-d", text: "The musculocutaneous nerve is a branch of the medial cord", is_correct: false },
    ],
  },

  // ═══════════════════════════════════
  // ANATOMY — Head & Neck
  // ═══════════════════════════════════
  {
    id: "sba-anat-hn-001",
    stem: "During a right-sided radical neck dissection for metastatic thyroid carcinoma, the surgeon inadvertently injures a nerve running vertically in the posterior triangle. Post-operatively the patient is unable to shrug his right shoulder and has winging of the right scapula. Which nerve was injured?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Anatomy",
    section: "Head & Neck",
    programme: "both",
    explanation: "The accessory nerve (CN XI) runs through the posterior triangle of the neck, superficial to the deep cervical fascia. It supplies the sternocleidomastoid (neck rotation) and trapezius (shoulder shrug, scapular stabilisation). Injury during neck surgery causes inability to shrug the shoulder and trapezius wasting. Winging of the scapula due to serratus anterior is caused by long thoracic nerve injury — here the question describes trapezius winging.",
    reference: "Snell's Clinical Anatomy by Regions, 10th Ed. (Head & Neck: Posterior Triangle)",
    options: [
      { id: "sba-anat-hn-001-a", text: "Long thoracic nerve", is_correct: false },
      { id: "sba-anat-hn-001-b", text: "Phrenic nerve", is_correct: false },
      { id: "sba-anat-hn-001-c", text: "Accessory nerve (CN XI)", is_correct: true },
      { id: "sba-anat-hn-001-d", text: "Hypoglossal nerve", is_correct: false },
      { id: "sba-anat-hn-001-e", text: "Greater auricular nerve", is_correct: false },
    ],
  },

  // ═══════════════════════════════════
  // HISTOLOGY
  // ═══════════════════════════════════
  {
    id: "sba-histo-epi-001",
    stem: "On light microscopy of the small intestinal mucosa, tall columnar cells are seen with a prominent brush border and goblet cells interspersed among them. The epithelial layer rests on a thin basal lamina. What type of epithelium is this?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Histology",
    section: "GI Histology",
    programme: "both",
    explanation: "The small intestinal mucosa is lined by simple columnar epithelium with microvilli (brush border) that dramatically increase the absorptive surface area. Goblet cells secreting mucus are interspersed. The epithelium is 'simple' (single layer) because nutrient absorption requires direct access to the basal lamina.",
    reference: "Junqueira's Basic Histology, 16th Ed. (Chapter 15: Digestive Tract)",
    options: [
      { id: "sba-histo-epi-001-a", text: "Stratified squamous epithelium", is_correct: false },
      { id: "sba-histo-epi-001-b", text: "Simple columnar epithelium with brush border", is_correct: true },
      { id: "sba-histo-epi-001-c", text: "Pseudostratified columnar epithelium", is_correct: false },
      { id: "sba-histo-epi-001-d", text: "Transitional epithelium", is_correct: false },
      { id: "sba-histo-epi-001-e", text: "Simple cuboidal epithelium", is_correct: false },
    ],
  },
  {
    id: "tf-histo-ct-001",
    stem: "Collagen type IV is the main structural component of basement membranes.",
    question_type: "true_false",
    difficulty: "easy",
    subject: "Histology",
    section: "Connective Tissue",
    programme: "both",
    explanation: "Type IV collagen forms a sheet-like (non-fibrillar) network that is the principal structural component of basement membranes. It is associated with laminin, nidogen, and perlecan. It supports epithelial and endothelial cell attachment, filtration in the kidney, and acts as a scaffold for cell migration.",
    reference: "Junqueira's Basic Histology, 16th Ed. (Chapter 5: Connective Tissue)",
    options: [
      { id: "tf-histo-ct-001-t", text: "True", is_correct: true },
      { id: "tf-histo-ct-001-f", text: "False", is_correct: false },
    ],
  },
  {
    id: "mtf-histo-nt-001",
    stem: "Regarding neurons and neuroglia:",
    question_type: "multiple_true_false",
    difficulty: "medium",
    subject: "Histology",
    section: "Nervous Tissue",
    programme: "both",
    explanation: "Astrocytes (not oligodendrocytes) are the most numerous glial cells in the CNS. Oligodendrocytes produce CNS myelin; Schwann cells produce PNS myelin. Microglia are derived from mesoderm (monocyte lineage) and are the brain's immune effectors. The Nissl body represents rough ER and ribosomes, found in the soma and dendrites but NOT in the axon.",
    reference: "Junqueira's Basic Histology, 16th Ed. (Chapter 9: Nerve Tissue & Nervous System)",
    options: [
      { id: "mtf-histo-nt-001-a", text: "Oligodendrocytes are responsible for myelination in the central nervous system", is_correct: true },
      { id: "mtf-histo-nt-001-b", text: "Astrocytes are the most numerous type of glial cell in the CNS", is_correct: true },
      { id: "mtf-histo-nt-001-c", text: "Nissl bodies are found in the axon and dendrites of neurons", is_correct: false },
      { id: "mtf-histo-nt-001-d", text: "Microglia are derived from monocyte precursors originating in bone marrow", is_correct: true },
    ],
  },

  // ═══════════════════════════════════
  // EMBRYOLOGY
  // ═══════════════════════════════════
  {
    id: "sba-embr-cvd-001",
    stem: "A 6-week-old infant is noted to have cyanosis that improves when crying. Echocardiography shows posterior displacement of the aorta and an infundibular VSD. The great arteries are transposed. What is the embryological basis of this defect?",
    question_type: "sba",
    difficulty: "hard",
    subject: "Embryology",
    section: "Cardiovascular Development",
    programme: "both",
    explanation: "Transposition of the great arteries (TGA) results from failure of the aorticopulmonary septum to spiral (rotate) during division of the truncus arteriosus. Normally, the septum spirals 180° so the aorta arises from the left ventricle and pulmonary artery from the right. Without spiral rotation, the aorta connects to the right ventricle and the pulmonary artery to the left ventricle.",
    reference: "Langman's Medical Embryology, 14th Ed. (Chapter 12: Cardiovascular System)",
    options: [
      { id: "sba-embr-cvd-001-a", text: "Anterior deviation of the conotruncal septum", is_correct: false },
      { id: "sba-embr-cvd-001-b", text: "Failure of the aorticopulmonary septum to spiral during truncus division", is_correct: true },
      { id: "sba-embr-cvd-001-c", text: "Failure of endocardial cushion fusion", is_correct: false },
      { id: "sba-embr-cvd-001-d", text: "Persistence of the right umbilical vein", is_correct: false },
      { id: "sba-embr-cvd-001-e", text: "Abnormal regression of the left fourth aortic arch", is_correct: false },
    ],
  },
  {
    id: "tf-embr-gam-001",
    stem: "Primordial germ cells originate in the wall of the yolk sac and migrate to the gonadal ridges.",
    question_type: "true_false",
    difficulty: "easy",
    subject: "Embryology",
    section: "Gametogenesis",
    programme: "both",
    explanation: "Primordial germ cells (PGCs) first appear in the epiblast and then migrate to the wall of the yolk sac near the allantois by week 3. From there they migrate along the dorsal mesentery to colonise the gonadal ridges (future gonads) by week 5-6. Their migration is essential for normal gonadal development.",
    reference: "Langman's Medical Embryology, 14th Ed. (Chapter 1: Gametogenesis)",
    options: [
      { id: "tf-embr-gam-001-t", text: "True", is_correct: true },
      { id: "tf-embr-gam-001-f", text: "False", is_correct: false },
    ],
  },
  {
    id: "mtf-embr-cns-001",
    stem: "Regarding neural tube development:",
    question_type: "multiple_true_false",
    difficulty: "medium",
    subject: "Embryology",
    section: "CNS Development",
    programme: "both",
    explanation: "Neural tube closure begins at day 22-23 (Carnegie stage 10), occurring first in the cervical region and then proceeding cranially and caudally (like a zip). Failure of the anterior neuropore to close causes anencephaly; failure of the posterior neuropore causes spina bifida/myelomeningocele. Folic acid supplementation reduces neural tube defect risk by ~70%. Neural crest cells arise from the dorsal neural tube/neural fold junction.",
    reference: "Langman's Medical Embryology, 14th Ed. (Chapter 18: CNS)",
    options: [
      { id: "mtf-embr-cns-001-a", text: "Neural tube closure begins at the cervical region around day 22", is_correct: true },
      { id: "mtf-embr-cns-001-b", text: "Failure of the anterior neuropore to close results in anencephaly", is_correct: true },
      { id: "mtf-embr-cns-001-c", text: "Folic acid supplementation has no proven effect on neural tube defect prevention", is_correct: false },
      { id: "mtf-embr-cns-001-d", text: "Neural crest cells give rise to peripheral ganglia and adrenal medulla", is_correct: true },
    ],
  },

  // ═══════════════════════════════════
  // HISTOPATHOLOGY
  // ═══════════════════════════════════
  {
    id: "sba-path-ci-001",
    stem: "On autopsy of a patient who died 8 hours after an acute anterior myocardial infarction, which of the following histological findings would be MOST expected at the zone of infarction?",
    question_type: "sba",
    difficulty: "hard",
    subject: "Histopathology",
    section: "Cell Injury & Death",
    programme: "both",
    explanation: "In the first 12-24 hours after an MI, the hallmark is coagulative necrosis characterised by preserved cell outlines with loss of nuclei (pyknosis → karyolysis) and cytoplasmic eosinophilia. Oedema and wavy fibres appear earliest (1-3 hrs). Neutrophil infiltration begins at 12-24 hrs. At 8 hrs, coagulative necrosis with eosinophilic cardiomyocytes and early nuclear loss is the classic finding.",
    reference: "Robbins Basic Pathology, 10th Ed. (Chapter 3: Cell Injury & Death)",
    options: [
      { id: "sba-path-ci-001-a", text: "Granulation tissue with capillary proliferation", is_correct: false },
      { id: "sba-path-ci-001-b", text: "Dense fibrosis with collagen deposition", is_correct: false },
      { id: "sba-path-ci-001-c", text: "Coagulative necrosis with eosinophilic cardiomyocytes and nuclear loss", is_correct: true },
      { id: "sba-path-ci-001-d", text: "Extensive neutrophil infiltration throughout the necrotic zone", is_correct: false },
      { id: "sba-path-ci-001-e", text: "Complete macrophage infiltration with ghost cells", is_correct: false },
    ],
  },
  {
    id: "tf-path-neopl-001",
    stem: "Benign tumours are characterised by slow growth, well-defined margins, and an absence of metastasis.",
    question_type: "true_false",
    difficulty: "easy",
    subject: "Histopathology",
    section: "Neoplasia",
    programme: "both",
    explanation: "Benign tumours are typically slow-growing, well-circumscribed or encapsulated, have a low mitotic rate, do not invade adjacent tissues, and do NOT metastasise. They often closely resemble the tissue of origin (well-differentiated). However, benign tumours can still cause significant harm by compression of adjacent structures (e.g., benign brain meningioma).",
    reference: "Robbins Basic Pathology, 10th Ed. (Chapter 7: Neoplasia)",
    options: [
      { id: "tf-path-neopl-001-t", text: "True", is_correct: true },
      { id: "tf-path-neopl-001-f", text: "False", is_correct: false },
    ],
  },
  {
    id: "mtf-path-infl-001",
    stem: "Regarding acute inflammation:",
    question_type: "multiple_true_false",
    difficulty: "medium",
    subject: "Histopathology",
    section: "Inflammation",
    programme: "both",
    explanation: "Acute inflammation features the four cardinal signs (rubor, calor, tumor, dolor, plus loss of function). It is characterised by NEUTROPHIL (not lymphocyte) infiltration. Histamine from mast cells is an early mediator causing vasodilation and increased vascular permeability. Resolution is a possible outcome, but chronic inflammation, abscess formation, or scarring may also occur.",
    reference: "Robbins Basic Pathology, 10th Ed. (Chapter 2: Acute and Chronic Inflammation)",
    options: [
      { id: "mtf-path-infl-001-a", text: "Neutrophils are the predominant cell type in acute inflammation", is_correct: true },
      { id: "mtf-path-infl-001-b", text: "Histamine from mast cells is an early mediator of increased vascular permeability", is_correct: true },
      { id: "mtf-path-infl-001-c", text: "Acute inflammation invariably leads to full resolution", is_correct: false },
      { id: "mtf-path-infl-001-d", text: "The classic signs of inflammation include redness, heat, swelling, and pain", is_correct: true },
    ],
  },

  // ═══════════════════════════════════
  // INTERNAL MEDICINE — Cardiovascular
  // ═══════════════════════════════════
  {
    id: "sba-im-cvs-001",
    stem: "A 72-year-old man with hypertension presents with sudden-onset severe chest pain radiating to his back, described as 'tearing'. His BP is 180/100 mmHg in the right arm and 140/80 mmHg in the left arm. CXR shows widening of the mediastinum. What is the MOST likely diagnosis?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Internal Medicine",
    section: "Cardiovascular",
    programme: "mbchb",
    explanation: "Aortic dissection classically presents with sudden severe tearing or ripping chest pain radiating to the back, hypertension, and unequal blood pressures in the arms (>20 mmHg difference) due to involvement of subclavian branches. CXR widened mediastinum is a key clue. Type A involves the ascending aorta (surgical emergency); Type B involves the descending aorta.",
    reference: "Macleod's Clinical Examination, 14th Ed. (Cardiovascular System: Aortic Dissection)",
    options: [
      { id: "sba-im-cvs-001-a", text: "Acute myocardial infarction", is_correct: false },
      { id: "sba-im-cvs-001-b", text: "Pulmonary embolism", is_correct: false },
      { id: "sba-im-cvs-001-c", text: "Aortic dissection", is_correct: true },
      { id: "sba-im-cvs-001-d", text: "Hypertensive emergency with pulmonary oedema", is_correct: false },
      { id: "sba-im-cvs-001-e", text: "Oesophageal rupture (Boerhaave syndrome)", is_correct: false },
    ],
  },
  {
    id: "tf-im-cvs-001",
    stem: "In heart failure with reduced ejection fraction (HFrEF), the ejection fraction is defined as less than 40%.",
    question_type: "true_false",
    difficulty: "easy",
    subject: "Internal Medicine",
    section: "Cardiovascular",
    programme: "mbchb",
    explanation: "HFrEF (systolic heart failure) is defined as EF < 40%. HFmrEF (mildly reduced) = EF 40-49%. HFpEF (preserved EF) = EF ≥ 50%. Treatment differs: HFrEF benefits from ACE inhibitors/ARBs, beta-blockers, mineralocorticoid antagonists, and SGLT2 inhibitors; HFpEF has fewer proven disease-modifying therapies.",
    reference: "Macleod's Clinical Examination, 14th Ed. (Cardiovascular System: Heart Failure)",
    options: [
      { id: "tf-im-cvs-001-t", text: "True", is_correct: true },
      { id: "tf-im-cvs-001-f", text: "False", is_correct: false },
    ],
  },
  {
    id: "sba-im-resp-001",
    stem: "A 65-year-old long-term smoker presents with progressive dyspnoea, chronic productive cough for 3 years, and recurrent chest infections. Spirometry shows FEV1/FVC ratio of 0.55 and FEV1 of 55% predicted. What is the GOLD grade of COPD?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Internal Medicine",
    section: "Respiratory",
    programme: "mbchb",
    explanation: "GOLD grading of COPD is based on post-bronchodilator FEV1 as a percentage of predicted, when FEV1/FVC < 0.70: GOLD 1 (mild): FEV1 ≥ 80%. GOLD 2 (moderate): FEV1 50-79%. GOLD 3 (severe): FEV1 30-49%. GOLD 4 (very severe): FEV1 < 30%. FEV1 of 55% predicted = GOLD 2 (moderate).",
    reference: "Macleod's Clinical Examination, 14th Ed. (Respiratory System: COPD / GOLD Guidelines)",
    options: [
      { id: "sba-im-resp-001-a", text: "GOLD 1 (Mild)", is_correct: false },
      { id: "sba-im-resp-001-b", text: "GOLD 2 (Moderate)", is_correct: true },
      { id: "sba-im-resp-001-c", text: "GOLD 3 (Severe)", is_correct: false },
      { id: "sba-im-resp-001-d", text: "GOLD 4 (Very Severe)", is_correct: false },
      { id: "sba-im-resp-001-e", text: "Cannot be classified without full ABCD assessment", is_correct: false },
    ],
  },

  // ═══════════════════════════════════
  // SURGERY
  // ═══════════════════════════════════
  {
    id: "sba-surg-ug-001",
    stem: "A 55-year-old man presents with 6-hour history of severe epigastric pain radiating to the back, nausea, and vomiting. He has a history of gallstones and drinks 30 units of alcohol/week. On examination his abdomen is rigid with guarding. Serum amylase is 1,200 U/L (normal <100). What is the MOST likely diagnosis?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Surgery",
    section: "Upper GI Surgery",
    programme: "mbchb",
    explanation: "Acute pancreatitis presents with severe epigastric pain radiating to the back, nausea/vomiting, and markedly elevated serum amylase (>3× upper limit of normal is diagnostic). The two most common causes are gallstones (60%) and alcohol (30%). Rigid abdomen with guarding suggests peritoneal irritation from enzyme leakage.",
    reference: "Bailey & Love's Short Practice of Surgery, 27th Ed. (Chapter 65: Pancreas)",
    options: [
      { id: "sba-surg-ug-001-a", text: "Perforated duodenal ulcer", is_correct: false },
      { id: "sba-surg-ug-001-b", text: "Acute pancreatitis", is_correct: true },
      { id: "sba-surg-ug-001-c", text: "Acute cholecystitis", is_correct: false },
      { id: "sba-surg-ug-001-d", text: "Mesenteric ischaemia", is_correct: false },
      { id: "sba-surg-ug-001-e", text: "Aortic aneurysm rupture", is_correct: false },
    ],
  },
  {
    id: "tf-surg-gen-001",
    stem: "The most common cause of acute intestinal obstruction in adults in sub-Saharan Africa is adhesions from previous abdominal surgery.",
    question_type: "true_false",
    difficulty: "medium",
    subject: "Surgery",
    section: "Lower GI Surgery",
    programme: "mbchb",
    explanation: "In high-income countries, adhesions from previous surgery are the most common cause. However, in sub-Saharan Africa, strangulated hernias (especially inguinal and umbilical) remain the most common cause of small bowel obstruction in many settings, as access to elective hernia repair is limited. This epidemiological difference is important in the African clinical context.",
    reference: "Bailey & Love's Short Practice of Surgery, 27th Ed. (Chapter 68: Small Intestine)",
    options: [
      { id: "tf-surg-gen-001-t", text: "True", is_correct: false },
      { id: "tf-surg-gen-001-f", text: "False", is_correct: true },
    ],
  },
  {
    id: "mtf-surg-gen-001",
    stem: "Regarding Hartmann's operation for sigmoid colon perforation:",
    question_type: "multiple_true_false",
    difficulty: "hard",
    subject: "Surgery",
    section: "Lower GI Surgery",
    programme: "mbchb",
    explanation: "Hartmann's procedure involves resection of the diseased sigmoid colon segment, closure of the rectal stump, and formation of an end colostomy. It avoids anastomosis in a contaminated field. Reversal (restoring bowel continuity) is possible in fit patients but carries significant morbidity. It is commonly used for perforated diverticulitis (Hinchey III/IV) or perforated colorectal cancer.",
    reference: "Bailey & Love's Short Practice of Surgery, 27th Ed. (Chapter 70: Large Intestine)",
    options: [
      { id: "mtf-surg-gen-001-a", text: "Hartmann's operation involves resection of the diseased bowel and formation of an end colostomy", is_correct: true },
      { id: "mtf-surg-gen-001-b", text: "The rectal stump is oversewn and left in situ during Hartmann's procedure", is_correct: true },
      { id: "mtf-surg-gen-001-c", text: "Reversal of a Hartmann's procedure is not possible once performed", is_correct: false },
      { id: "mtf-surg-gen-001-d", text: "Hartmann's procedure is used to avoid a primary anastomosis in a contaminated field", is_correct: true },
    ],
  },

  // ═══════════════════════════════════
  // PAEDIATRICS
  // ═══════════════════════════════════
  {
    id: "sba-paed-neo-001",
    stem: "A neonate born at 30 weeks gestation develops progressive respiratory distress 2 hours after birth, with grunting, intercostal retractions, nasal flaring, and central cyanosis. CXR shows bilateral ground-glass opacities with air bronchograms. What is the MOST likely diagnosis?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Paediatrics",
    section: "Neonatology",
    programme: "mbchb",
    explanation: "Respiratory Distress Syndrome (RDS/HMD) of the newborn is the most common cause of respiratory failure in premature infants. It is caused by surfactant deficiency, leading to alveolar collapse (atelectasis). Characteristic CXR shows diffuse bilateral ground-glass opacification with air bronchograms (patent bronchi surrounded by collapsed alveoli). Treatment: antenatal corticosteroids, exogenous surfactant, CPAP/ventilation.",
    reference: "Coovadia's Paediatrics and Child Health, 7th Ed. (Chapter 15: Neonatal Respiratory Distress)",
    options: [
      { id: "sba-paed-neo-001-a", text: "Meconium aspiration syndrome", is_correct: false },
      { id: "sba-paed-neo-001-b", text: "Neonatal pneumonia", is_correct: false },
      { id: "sba-paed-neo-001-c", text: "Respiratory distress syndrome (hyaline membrane disease)", is_correct: true },
      { id: "sba-paed-neo-001-d", text: "Transient tachypnoea of the newborn", is_correct: false },
      { id: "sba-paed-neo-001-e", text: "Congenital diaphragmatic hernia", is_correct: false },
    ],
  },
  {
    id: "tf-paed-nut-001",
    stem: "Kwashiorkor is characterised by oedema, skin changes (flaky paint dermatosis), and preserved subcutaneous fat, in contrast to marasmus which shows severe muscle and fat wasting.",
    question_type: "true_false",
    difficulty: "easy",
    subject: "Paediatrics",
    section: "Nutrition & Growth",
    programme: "mbchb",
    explanation: "Kwashiorkor (protein-energy malnutrition predominantly protein-deficient) is characterised by oedema (hypoalbuminaemia), flaky paint/crazy paving dermatosis, moon face, hepatomegaly (fatty liver), misery/apathy, and relatively preserved weight due to oedema. Subcutaneous fat may be relatively preserved. Marasmus (severe energy deficiency) shows severe wasting of muscle and fat with little or no oedema, the 'skin and bones' appearance.",
    reference: "Coovadia's Paediatrics and Child Health, 7th Ed. (Chapter 9: Nutrition)",
    options: [
      { id: "tf-paed-nut-001-t", text: "True", is_correct: true },
      { id: "tf-paed-nut-001-f", text: "False", is_correct: false },
    ],
  },
  {
    id: "sba-paed-inf-001",
    stem: "A 2-year-old child in Zimbabwe presents with fever, severe pallor, and mild jaundice. He has splenomegaly. Blood film shows ring-form trophozoites and infected erythrocytes that do not contain Schüffner's dots. Parasite count is 8% of RBCs. What is the MOST appropriate immediate management?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Paediatrics",
    section: "Infectious Diseases",
    programme: "mbchb",
    explanation: "Plasmodium falciparum malaria is the most dangerous species, characterised by high-density parasitaemia, ring-form trophozoites in RBCs WITHOUT Schüffner's dots (P. vivax/ovale have Schüffner's dots), and ability to cause severe disease. With >5% parasitaemia and severe anaemia, this is severe malaria. IV artesunate is the first-line treatment for severe P. falciparum malaria per WHO guidelines.",
    reference: "Coovadia's Paediatrics and Child Health, 7th Ed. (Chapter 22: Malaria) + WHO Malaria Guidelines 2023",
    options: [
      { id: "sba-paed-inf-001-a", text: "Oral artemether-lumefantrine", is_correct: false },
      { id: "sba-paed-inf-001-b", text: "Intravenous artesunate", is_correct: true },
      { id: "sba-paed-inf-001-c", text: "Intravenous quinine", is_correct: false },
      { id: "sba-paed-inf-001-d", text: "Intramuscular mefloquine", is_correct: false },
      { id: "sba-paed-inf-001-e", text: "Oral hydroxychloroquine", is_correct: false },
    ],
  },
  {
    id: "mtf-paed-neo-001",
    stem: "Regarding neonatal jaundice:",
    question_type: "multiple_true_false",
    difficulty: "medium",
    subject: "Paediatrics",
    section: "Neonatology",
    programme: "mbchb",
    explanation: "Physiological jaundice appears after 24 hours (not before) and resolves by day 7-10. Jaundice within the first 24 hours is always pathological (consider haemolytic disease of the newborn — Rh/ABO incompatibility). Phototherapy converts unconjugated bilirubin to water-soluble photoisomers excreted in urine and bile. Kernicterus (bilirubin encephalopathy) is caused by unconjugated (indirect) bilirubin depositing in the basal ganglia and brainstem.",
    reference: "Coovadia's Paediatrics and Child Health, 7th Ed. (Chapter 14: Neonatal Jaundice)",
    options: [
      { id: "mtf-paed-neo-001-a", text: "Physiological neonatal jaundice typically appears after the first 24 hours of life", is_correct: true },
      { id: "mtf-paed-neo-001-b", text: "Jaundice appearing within the first 24 hours of life is always pathological", is_correct: true },
      { id: "mtf-paed-neo-001-c", text: "Phototherapy works by conjugating bilirubin in the liver", is_correct: false },
      { id: "mtf-paed-neo-001-d", text: "Kernicterus is caused by deposition of unconjugated bilirubin in the brain", is_correct: true },
    ],
  },

  // ═══════════════════════════════════
  // COMMUNITY MEDICINE
  // ═══════════════════════════════════
  {
    id: "sba-comm-epi-001",
    stem: "A study follows 10,000 non-smoking adults and 5,000 smoking adults for 10 years, recording new cases of lung cancer. At the end, there are 50 new lung cancer cases among non-smokers and 200 among smokers. What is the relative risk (RR) of lung cancer in smokers compared to non-smokers?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Community Medicine",
    section: "Epidemiology",
    programme: "both",
    explanation: "RR = Incidence in exposed / Incidence in unexposed. Incidence in smokers = 200/5000 = 0.04 (4%). Incidence in non-smokers = 50/10,000 = 0.005 (0.5%). RR = 0.04/0.005 = 8. Smokers have 8 times the risk of developing lung cancer compared to non-smokers in this cohort study.",
    reference: "WHO Guidelines + Epidemiology & Biostatistics (Core Curriculum)",
    options: [
      { id: "sba-comm-epi-001-a", text: "RR = 2", is_correct: false },
      { id: "sba-comm-epi-001-b", text: "RR = 4", is_correct: false },
      { id: "sba-comm-epi-001-c", text: "RR = 8", is_correct: true },
      { id: "sba-comm-epi-001-d", text: "RR = 16", is_correct: false },
      { id: "sba-comm-epi-001-e", text: "RR = 0.5", is_correct: false },
    ],
  },
  {
    id: "tf-comm-epi-001",
    stem: "Sensitivity of a diagnostic test is defined as the proportion of true positives correctly identified by the test.",
    question_type: "true_false",
    difficulty: "easy",
    subject: "Community Medicine",
    section: "Epidemiology",
    programme: "both",
    explanation: "Sensitivity = TP / (TP + FN). It measures the test's ability to correctly identify people WITH the disease. A highly sensitive test has few false negatives and is used for screening ('rule out' — SnNout: Sensitive test with Negative result rules OUT disease). Specificity = TN / (TN + FP) — ability to correctly identify people WITHOUT the disease.",
    reference: "WHO Guidelines + Epidemiology & Biostatistics (Core Curriculum)",
    options: [
      { id: "tf-comm-epi-001-t", text: "True", is_correct: true },
      { id: "tf-comm-epi-001-f", text: "False", is_correct: false },
    ],
  },

  // ═══════════════════════════════════
  // OBSTETRICS & GYNAECOLOGY
  // ═══════════════════════════════════
  {
    id: "sba-obgyn-obst-001",
    stem: "A 28-year-old primigravida at 38 weeks gestation presents with a 2-day history of headache, blurred vision, and right upper quadrant pain. Her BP is 165/110 mmHg on two readings 4 hours apart. Urinalysis shows 3+ protein. Platelet count is 85 × 10⁹/L and serum LDH is markedly elevated. What is the diagnosis?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Obstetrics & Gynaecology",
    section: "Obstetric Complications",
    programme: "mbchb",
    explanation: "HELLP syndrome (Haemolysis, Elevated Liver enzymes, Low Platelets) is a severe complication of pre-eclampsia. This patient has hypertension (≥160/110), proteinuria, thrombocytopaenia (platelets <100×10⁹/L), elevated LDH (haemolysis), and right upper quadrant pain (hepatic capsule stretching). This is a severe variant requiring urgent delivery.",
    reference: "WHO Recommendations for Prevention and Treatment of Pre-eclampsia and Eclampsia, 2011",
    options: [
      { id: "sba-obgyn-obst-001-a", text: "Gestational hypertension", is_correct: false },
      { id: "sba-obgyn-obst-001-b", text: "Pre-eclampsia without severe features", is_correct: false },
      { id: "sba-obgyn-obst-001-c", text: "HELLP syndrome", is_correct: true },
      { id: "sba-obgyn-obst-001-d", text: "Acute fatty liver of pregnancy", is_correct: false },
      { id: "sba-obgyn-obst-001-e", text: "Immune thrombocytopenic purpura (ITP) in pregnancy", is_correct: false },
    ],
  },
  {
    id: "tf-obgyn-obst-001",
    stem: "Magnesium sulphate is the drug of choice for prevention and treatment of eclamptic seizures.",
    question_type: "true_false",
    difficulty: "easy",
    subject: "Obstetrics & Gynaecology",
    section: "Obstetric Complications",
    programme: "mbchb",
    explanation: "Magnesium sulphate (MgSO4) is the drug of choice for both prevention of eclampsia in women with severe pre-eclampsia and treatment of eclamptic seizures. It is superior to diazepam and phenytoin. The Magpie trial (2002) definitively established this. It acts as an NMDA receptor antagonist and reduces cerebral vasospasm. The loading dose is 4g IV over 15-20 minutes, followed by maintenance infusion.",
    reference: "WHO Recommendations for Prevention and Treatment of Pre-eclampsia and Eclampsia, 2011",
    options: [
      { id: "tf-obgyn-obst-001-t", text: "True", is_correct: true },
      { id: "tf-obgyn-obst-001-f", text: "False", is_correct: false },
    ],
  },

  // ═══════════════════════════════════
  // PSYCHIATRY
  // ═══════════════════════════════════
  {
    id: "sba-psych-mood-001",
    stem: "A 35-year-old woman presents with a 3-week history of elevated mood, decreased need for sleep (sleeping 3-4 hours/night and feeling rested), pressured speech, grandiose ideas (believes she is about to discover a cure for cancer), and spending large amounts of money recklessly. She has no prior psychiatric history. What is the MOST likely diagnosis?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Psychiatry",
    section: "Mood Disorders",
    programme: "mbchb",
    explanation: "A manic episode is defined as a distinct period of abnormally and persistently elevated, expansive, or irritable mood and increased goal-directed activity lasting ≥1 week (ICD-11/DSM-5), with features including decreased need for sleep, pressured speech, grandiosity, and reckless behaviour. First manic episode = Bipolar I disorder. No prior depressive episode is required for diagnosis.",
    reference: "ICD-11 / DSM-5 (Bipolar and Related Disorders)",
    options: [
      { id: "sba-psych-mood-001-a", text: "Hypomanic episode", is_correct: false },
      { id: "sba-psych-mood-001-b", text: "Manic episode (Bipolar I)", is_correct: true },
      { id: "sba-psych-mood-001-c", text: "Major depressive episode with psychotic features", is_correct: false },
      { id: "sba-psych-mood-001-d", text: "Schizophrenia", is_correct: false },
      { id: "sba-psych-mood-001-e", text: "Cyclothymic disorder", is_correct: false },
    ],
  },
  {
    id: "tf-psych-mood-001",
    stem: "Lithium is the first-line mood stabiliser for acute mania and long-term prevention of bipolar disorder relapse.",
    question_type: "true_false",
    difficulty: "medium",
    subject: "Psychiatry",
    section: "Mood Disorders",
    programme: "mbchb",
    explanation: "Lithium remains first-line for long-term prophylaxis of bipolar disorder and has the strongest evidence for suicide prevention. For acute mania, antipsychotics (e.g., haloperidol, olanzapine, risperidone) or valproate are often used first (especially if agitated) as lithium takes 5-14 days for full effect. Lithium requires monitoring of serum levels, renal function, and thyroid function due to narrow therapeutic index (0.6-1.2 mmol/L therapeutic, >1.5 toxic).",
    reference: "ICD-11 / DSM-5 + NICE Guidelines (Bipolar Disorder)",
    options: [
      { id: "tf-psych-mood-001-t", text: "True", is_correct: false },
      { id: "tf-psych-mood-001-f", text: "False", is_correct: true },
    ],
  },

  // ═══════════════════════════════════
  // PHARMACOLOGY
  // ═══════════════════════════════════
  {
    id: "sba-pharm-anti-001",
    stem: "A 25-year-old woman develops severe anaphylaxis following a penicillin injection. She is given intramuscular adrenaline (epinephrine) 0.5 mg. What is the PRIMARY mechanism by which adrenaline reverses anaphylaxis?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Pharmacology",
    section: "Autonomic Pharmacology",
    programme: "both",
    explanation: "Adrenaline (epinephrine) acts on α1 receptors (causing vasoconstriction, reducing oedema and hypotension) and β2 receptors (causing bronchodilation, reversing bronchoconstriction). It also acts on β1 receptors (increasing heart rate and contractility). Its α1-mediated vasoconstriction to reverse vasodilation/hypotension and β2-mediated bronchodilation are the primary life-saving effects in anaphylaxis.",
    reference: "Katzung Basic & Clinical Pharmacology, 15th Ed. (Chapter 9: Adrenoceptor Agonists)",
    options: [
      { id: "sba-pharm-anti-001-a", text: "Activation of muscarinic M2 receptors increasing vagal tone", is_correct: false },
      { id: "sba-pharm-anti-001-b", text: "Inhibition of mast cell degranulation via H1 receptors", is_correct: false },
      { id: "sba-pharm-anti-001-c", text: "α1 and β2 adrenoceptor activation causing vasoconstriction and bronchodilation", is_correct: true },
      { id: "sba-pharm-anti-001-d", text: "Competitive antagonism of histamine at H1 receptors", is_correct: false },
      { id: "sba-pharm-anti-001-e", text: "Activation of dopamine D1 receptors in peripheral vasculature", is_correct: false },
    ],
  },
  {
    id: "tf-pharm-anti-001",
    stem: "Beta-lactam antibiotics act by inhibiting bacterial cell wall synthesis through binding to penicillin-binding proteins (PBPs).",
    question_type: "true_false",
    difficulty: "easy",
    subject: "Pharmacology",
    section: "Antimicrobials",
    programme: "both",
    explanation: "Beta-lactam antibiotics (penicillins, cephalosporins, carbapenems, monobactams) contain a β-lactam ring that binds covalently to and irreversibly inhibits penicillin-binding proteins (PBPs), which are enzymes (transpeptidases) essential for cross-linking peptidoglycan strands in bacterial cell walls. This leads to defective cell walls, cell lysis, and death. Beta-lactamases produced by resistant bacteria hydrolyse the β-lactam ring.",
    reference: "Katzung Basic & Clinical Pharmacology, 15th Ed. (Chapter 43: Beta-Lactam Antibiotics)",
    options: [
      { id: "tf-pharm-anti-001-t", text: "True", is_correct: true },
      { id: "tf-pharm-anti-001-f", text: "False", is_correct: false },
    ],
  },
  {
    id: "mtf-pharm-anti-001",
    stem: "Regarding mechanisms of antibiotic resistance:",
    question_type: "multiple_true_false",
    difficulty: "hard",
    subject: "Pharmacology",
    section: "Antimicrobials",
    programme: "both",
    explanation: "Methicillin-resistant Staphylococcus aureus (MRSA) produces an altered PBP (PBP2a) encoded by mecA gene, with reduced beta-lactam affinity. ESBL-producing organisms (e.g., Klebsiella, E. coli) produce extended-spectrum beta-lactamases that hydrolyse most penicillins and cephalosporins. Efflux pumps expel antibiotics from the bacterial cell; reduced porin expression reduces drug entry into gram-negative bacteria.",
    reference: "Katzung Basic & Clinical Pharmacology, 15th Ed. (Chapter 51: Antimicrobial Resistance)",
    options: [
      { id: "mtf-pharm-anti-001-a", text: "MRSA confers resistance by producing an altered penicillin-binding protein (PBP2a)", is_correct: true },
      { id: "mtf-pharm-anti-001-b", text: "Beta-lactamase production is the most common mechanism of penicillin resistance", is_correct: true },
      { id: "mtf-pharm-anti-001-c", text: "Efflux pumps decrease the intracellular concentration of antibiotics in resistant bacteria", is_correct: true },
      { id: "mtf-pharm-anti-001-d", text: "Resistance genes can only be transmitted vertically (from parent to daughter cells)", is_correct: false },
    ],
  },

  // ═══════════════════════════════════
  // DERMATOLOGY
  // ═══════════════════════════════════
  {
    id: "sba-derm-infl-001",
    stem: "A 22-year-old medical student presents with intensely pruritic, erythematous, vesicular lesions affecting the antecubital fossae, popliteal fossae, neck, and wrists. His mother has asthma. Skin prick tests are positive to house dust mite and cat dander. What is the MOST likely diagnosis?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Dermatology",
    section: "Inflammatory Dermatoses",
    programme: "mbchb",
    explanation: "Atopic dermatitis (eczema) is characterised by intensely pruritic, inflamed skin affecting the flexural surfaces (antecubital and popliteal fossae), neck, and face. It is associated with the atopic triad (eczema, asthma, allergic rhinitis), family history of atopy, raised IgE, and positive skin prick tests. It follows a chronic relapsing course.",
    reference: "Rook's Textbook of Dermatology, 9th Ed. (Chapter 41: Atopic Dermatitis)",
    options: [
      { id: "sba-derm-infl-001-a", text: "Contact dermatitis", is_correct: false },
      { id: "sba-derm-infl-001-b", text: "Atopic dermatitis (eczema)", is_correct: true },
      { id: "sba-derm-infl-001-c", text: "Psoriasis vulgaris", is_correct: false },
      { id: "sba-derm-infl-001-d", text: "Seborrhoeic dermatitis", is_correct: false },
      { id: "sba-derm-infl-001-e", text: "Scabies", is_correct: false },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // EXPANDED HIGH-YIELD CLINICAL MCQS (STRICTLY CATEGORISED)
  // ═══════════════════════════════════════════════════════════

  // ── SURGERY ──
  {
    id: "sba-surg-app-002",
    stem: "A 19-year-old university student presents with 14 hours of central periumbilical colicky abdominal pain that has shifted to the right iliac fossa (RIF) and become continuous. He has anorexia, low-grade pyrexia of 37.9°C, and marked rebound tenderness at McBurney's point with a positive Rovsing sign. What is the MOST appropriate next management step?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Surgery",
    section: "Lower GI Surgery",
    programme: "mbchb",
    explanation: "Classic migratory abdominal pain shifting from periumbilical to RIF with local peritonism in a young male is acute appendicitis (Alvarado score >=7). In young males with unambiguous clinical findings, urgent diagnostic and therapeutic appendicectomy (open or laparoscopic) is the gold standard without delaying for unnecessary CT imaging. Ref: Bailey & Love 27th Ed. (Chapter 71).",
    reference: "Bailey & Love's Short Practice of Surgery, 27th Ed. (Chapter 71: The Vermiform Appendix)",
    options: [
      { id: "sba-surg-app-002-a", text: "Discharge home on oral amoxicillin-clavulanic acid with review in 48 hours", is_correct: false },
      { id: "sba-surg-app-002-b", text: "Urgent diagnostic laparoscopy / appendicectomy with perioperative intravenous antibiotics", is_correct: true },
      { id: "sba-surg-app-002-c", text: "Immediate barium enema to confirm appendiceal lumen occlusion", is_correct: false },
      { id: "sba-surg-app-002-d", text: "Serial abdominal X-rays every 6 hours while observing nil-by-mouth", is_correct: false },
      { id: "sba-surg-app-002-e", text: "Colonoscopy to rule out Crohn's ileitis before considering surgery", is_correct: false },
    ],
  },
  {
    id: "sba-surg-trauma-003",
    stem: "A 32-year-old man involved in a high-speed road traffic collision arrives in the trauma resuscitation bay tachypnoeic (RR 34/min), cyanosed, and hypotensive (BP 75/45 mmHg). Physical examination reveals a trachea deviated to the left side, absent breath sounds over the right hemithorax, and distended neck veins. What is the IMMEDIATE life-saving intervention?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Surgery",
    section: "General Surgery",
    programme: "mbchb",
    explanation: "This patient has a tension pneumothorax: respiratory distress, unilateral absent breath sounds with hyper-resonance, tracheal deviation away from the affected side, and obstructive shock from caval compression. It is a strictly clinical diagnosis requiring immediate needle decompression (ATLS guidelines: 2nd intercostal space midclavicular line or 4th/5th space anterior axillary line) followed immediately by a wide-bore intercostal chest tube. Immediate imaging is contraindicated.",
    reference: "Bailey & Love's Short Practice of Surgery, 27th Ed. (Chapter 26: Trauma & Critical Care)",
    options: [
      { id: "sba-surg-trauma-003-a", text: "Immediate needle thoracocentesis followed by insertion of an intercostal chest tube", is_correct: true },
      { id: "sba-surg-trauma-003-b", text: "Transfer directly to the radiology suite for a stat portable chest X-ray", is_correct: false },
      { id: "sba-surg-trauma-003-c", text: "Rapid infusion of 2 units of un-crossmatched whole blood", is_correct: false },
      { id: "sba-surg-trauma-003-d", text: "Emergency bedside subxiphoid pericardiocentesis", is_correct: false },
      { id: "sba-surg-trauma-003-e", text: "Immediate endotracheal intubation with high-pressure positive pressure ventilation", is_correct: false },
    ],
  },
  {
    id: "sba-surg-burn-004",
    stem: "A 70 kg man sustains deep second-degree and third-degree flame burns involving both anterior and posterior lower limbs and the entire anterior torso. Using the Wallace Rule of Nines and the Parkland formula (4 mL x kg x %TBSA), what volume of Ringer's lactate should be administered in the FIRST 8 hours following the burn?",
    question_type: "sba",
    difficulty: "hard",
    subject: "Surgery",
    section: "General Surgery",
    programme: "mbchb",
    explanation: "Wallace Rule of Nines: Both lower limbs anterior & posterior = 18% + 18% = 36%. Anterior torso = 18%. Total TBSA = 36% + 18% = 54%. Parkland Formula = 4 mL x 70 kg x 54% = 15,120 mL of Ringer's Lactate in 24 hours. Half of this total volume (7,560 mL) must be infused in the first 8 hours calculated from the time of burn injury.",
    reference: "Bailey & Love's Short Practice of Surgery, 27th Ed. (Chapter 5: Burns)",
    options: [
      { id: "sba-surg-burn-004-a", text: "3,780 mL", is_correct: false },
      { id: "sba-surg-burn-004-b", text: "5,040 mL", is_correct: false },
      { id: "sba-surg-burn-004-c", text: "7,560 mL", is_correct: true },
      { id: "sba-surg-burn-004-d", text: "10,080 mL", is_correct: false },
      { id: "sba-surg-burn-004-e", text: "15,120 mL", is_correct: false },
    ],
  },
  {
    id: "tf-surg-thyroid-005",
    stem: "Trousseau's sign (carpopedal spasm elicited by inflating a sphygmomanometer cuff above systolic pressure for 3 minutes) is an early physical sign of acute hypocalcaemia following total thyroidectomy.",
    question_type: "true_false",
    difficulty: "easy",
    subject: "Surgery",
    section: "Head and Neck Surgery",
    programme: "mbchb",
    explanation: "Trousseau's sign is highly specific and more sensitive than Chvostek's sign for latent tetany secondary to acute hypocalcaemia, which occurs if parathyroid glands are devascularized or inadvertently removed during total thyroidectomy. Ref: Bailey & Love 27th Ed.",
    reference: "Bailey & Love's Short Practice of Surgery, 27th Ed. (Chapter 51: The Thyroid Gland)",
    options: [
      { id: "tf-surg-thyroid-005-t", text: "True", is_correct: true },
      { id: "tf-surg-thyroid-005-f", text: "False", is_correct: false },
    ],
  },

  // ── ANATOMY ──
  {
    id: "sba-anat-femoral-002",
    stem: "A 48-year-old multiparous woman presents with an irreducible tender groin lump located below and lateral to the pubic tubercle. A diagnosis of strangulated femoral hernia is made. What structure forms the MEDIAL boundary of the femoral ring, which is divided during surgical release with risk of injury to an aberrant obturator artery?",
    question_type: "sba",
    difficulty: "hard",
    subject: "Anatomy",
    section: "Lower Limb",
    programme: "both",
    explanation: "The boundaries of the femoral ring are: Anterior = Inguinal ligament; Posterior = Pectineal ligament (of Astley Cooper); Lateral = Femoral vein in the femoral sheath; Medial = Lacunar ligament (of Gimbernat). An accessory/aberrant obturator artery (corona mortis) arches over the lacunar ligament in ~20% of individuals and is at risk of severe haemorrhage when the lacunar ligament is incised. Ref: Snell Clinical Anatomy 10th Ed.",
    reference: "Snell's Clinical Anatomy by Regions, 10th Ed. (Chapter 6: Lower Limb)",
    options: [
      { id: "sba-anat-femoral-002-a", text: "Femoral vein", is_correct: false },
      { id: "sba-anat-femoral-002-b", text: "Lacunar ligament (Gimbernat's ligament)", is_correct: true },
      { id: "sba-anat-femoral-002-c", text: "Pectineal ligament (Cooper's ligament)", is_correct: false },
      { id: "sba-anat-femoral-002-d", text: "Inguinal ligament (Poupart's ligament)", is_correct: false },
      { id: "sba-anat-femoral-002-e", text: "Pectineus muscle fascia", is_correct: false },
    ],
  },
  {
    id: "sba-anat-circle-003",
    stem: "A 52-year-old man presents with sudden catastrophic 'thunderclap' headache followed by ptosis and a dilated, non-reactive right pupil with the eye turned 'down and out'. A non-contrast head CT demonstrates subarachnoid haemorrhage. An aneurysm at which arterial junction is the MOST common cause of compressive third cranial nerve (oculomotor) palsy?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Anatomy",
    section: "Neuroanatomy",
    programme: "both",
    explanation: "The oculomotor nerve (CN III) emerges from the midbrain and passes between the posterior cerebral artery and the superior cerebellar artery before running parallel to the posterior communicating artery (PCoA). An aneurysm at the junction of the internal carotid artery and posterior communicating artery compresses the outer parasympathetic pupillary fibers of CN III, producing acute pupillary dilation (mydriasis) accompanied by ptosis and downward-outward deviation. Ref: Snell Clinical Anatomy 10th Ed.",
    reference: "Snell's Clinical Anatomy by Regions, 10th Ed. (Chapter 11: Cranial Cavity & Blood Supply)",
    options: [
      { id: "sba-anat-circle-003-a", text: "Junction of Anterior Communicating Artery and Anterior Cerebral Artery", is_correct: false },
      { id: "sba-anat-circle-003-b", text: "Junction of Internal Carotid Artery and Posterior Communicating Artery", is_correct: true },
      { id: "sba-anat-circle-003-c", text: "Bifurcation of the Basilar Artery into Posterior Cerebral Arteries", is_correct: false },
      { id: "sba-anat-circle-003-d", text: "Origin of Posterior Inferior Cerebellar Artery (PICA)", is_correct: false },
      { id: "sba-anat-circle-003-e", text: "Middle Cerebral Artery bifurcation in the Sylvian fissure", is_correct: false },
    ],
  },
  {
    id: "mtf-anat-brachial-004",
    stem: "Regarding Erb-Duchenne palsy resulting from traction injury to the upper trunk of the brachial plexus (C5-C6 roots):",
    question_type: "multiple_true_false",
    difficulty: "medium",
    subject: "Anatomy",
    section: "Upper Limb",
    programme: "both",
    explanation: "Erb-Duchenne palsy (C5-C6 injury) causes paralysis of abductors/lateral rotators of shoulder (deltoid, supraspinatus, infraspinatus) and flexors/supinators of forearm (biceps brachii, brachialis, supinator). The limb hangs adducted, medially rotated, with forearm pronated ('waiter's tip' posture). The grasp reflex is preserved (supplied by T1 intrinsics). Biceps tendon reflex (C5-C6) is lost.",
    reference: "Snell's Clinical Anatomy by Regions, 10th Ed. (Chapter 9: The Upper Limb)",
    options: [
      { id: "mtf-anat-brachial-004-a", text: "The arm hangs limp by the side in adduction and medial rotation ('waiter's tip' position)", is_correct: true },
      { id: "mtf-anat-brachial-004-b", text: "The biceps jerk reflex is abolished or markedly diminished", is_correct: true },
      { id: "mtf-anat-brachial-004-c", text: "The small intrinsic muscles of the hand are paralyzed producing a claw hand", is_correct: false },
      { id: "mtf-anat-brachial-004-d", text: "It commonly occurs during difficult breech deliveries or motorcycle falls onto shoulder", is_correct: true },
    ],
  },

  // ── INTERNAL MEDICINE ──
  {
    id: "sba-med-dka-002",
    stem: "A 22-year-old woman with Type 1 Diabetes Mellitus presents to the acute medical unit with lethargy, deep sighing (Kussmaul) respirations, vomiting, and abdominal pain. Arterial blood gas shows pH 7.15, pCO2 22 mmHg, HCO3- 9 mmol/L, blood glucose 28 mmol/L, and capillary blood ketones 5.4 mmol/L. What is the fundamental priority of initial emergency medical management?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Internal Medicine",
    section: "Endocrinology & Diabetes",
    programme: "mbchb",
    explanation: "The management of Diabetic Ketoacidosis (DKA) requires immediate, aggressive fluid resuscitation with 0.9% Normal Saline (1 L in first hour) combined with a fixed-rate intravenous insulin infusion (0.1 units/kg/hour). Potassium replacement is vital once potassium drops below 5.5 mmol/L. Bicarbonate infusion is contraindicated unless pH is <6.9 due to risk of paradoxical CSF acidosis and hypokalaemia. Ref: Macleod's / Kumar & Clark.",
    reference: "Kumar and Clark's Clinical Medicine, 10th Ed. (Chapter 21: Diabetes Mellitus)",
    options: [
      { id: "sba-med-dka-002-a", text: "Immediate intravenous infusion of 100 mmol 8.4% Sodium Bicarbonate", is_correct: false },
      { id: "sba-med-dka-002-b", text: "Aggressive intravenous 0.9% Normal Saline fluid replacement and fixed-rate IV soluble insulin", is_correct: true },
      { id: "sba-med-dka-002-c", text: "Subcutaneous sliding-scale insulin every 4 hours with oral rehydration therapy", is_correct: false },
      { id: "sba-med-dka-002-d", text: "High-dose intravenous broad-spectrum cephalosporin before any fluid therapy", is_correct: false },
      { id: "sba-med-dka-002-e", text: "Immediate intravenous push of 50% Dextrose followed by continuous glucagon", is_correct: false },
    ],
  },
  {
    id: "sba-med-pe-003",
    stem: "A 64-year-old man who underwent total hip arthroplasty 10 days ago presents with sudden-onset pleuritic chest pain, dyspnoea, and haemoptysis. He is tachycardic (pulse 118 bpm), tachypnoeic (RR 26/min), with oxygen saturation 89% on room air. ECG reveals sinus tachycardia with S1Q3T3 pattern. What is the gold-standard diagnostic imaging investigation of choice?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Internal Medicine",
    section: "Respiratory Medicine",
    programme: "mbchb",
    explanation: "Computed Tomography Pulmonary Angiography (CTPA) is the gold standard imaging modality for confirming acute Pulmonary Embolism (PE) in haemodynamically stable patients. It directly visualizes filling defects in pulmonary arterial branches. D-dimer has high negative predictive value but is non-specific in postoperative patients. Ref: Macleod's Clinical Examination.",
    reference: "Macleod's Clinical Examination, 14th Ed. (Chapter 8: The Respiratory System)",
    options: [
      { id: "sba-med-pe-003-a", text: "Transthoracic echocardiogram alone", is_correct: false },
      { id: "sba-med-pe-003-b", text: "Computed Tomography Pulmonary Angiography (CTPA)", is_correct: true },
      { id: "sba-med-pe-003-c", text: "Posterior-anterior erect Chest X-Ray", is_correct: false },
      { id: "sba-med-pe-003-d", text: "Quantitative D-dimer enzyme-linked immunosorbent assay (ELISA)", is_correct: false },
      { id: "sba-med-pe-003-e", text: "Standard 12-lead Electrocardiogram", is_correct: false },
    ],
  },

  // ── PAEDIATRICS ──
  {
    id: "sba-paeds-mal-002",
    stem: "An 18-month-old girl is brought to the malnutrition clinic with bilateral pitting pedal oedema extending to the shins, generalized abdominal distension, dry scaly 'flaky-paint' dermatosis, and sparse reddish hypopigmented hair. Her weight-for-age is 68% of median. What is the classic clinical diagnosis?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Paediatrics",
    section: "Nutrition & Growth",
    programme: "mbchb",
    explanation: "Bilateral pitting oedema of nutritional origin is the hallmark diagnostic feature that differentiates Kwashiorkor (hypoalbuminaemic severe acute malnutrition from severe protein deficiency with adequate caloric intake) from Marasmus (severe wasting without oedema). Associated signs include flaky-paint dermatosis, flag sign in hair, apathy, and enlarged fatty liver. Ref: Coovadia Paediatrics 7th Ed.",
    reference: "Coovadia's Paediatrics and Child Health, 7th Ed. (Chapter 14: Nutritional Disorders)",
    options: [
      { id: "sba-paeds-mal-002-a", text: "Marasmus", is_correct: false },
      { id: "sba-paeds-mal-002-b", text: "Kwashiorkor", is_correct: true },
      { id: "sba-paeds-mal-002-c", text: "Congenital Nephrotic Syndrome", is_correct: false },
      { id: "sba-paeds-mal-002-d", text: "Protein-Losing Enteropathy", is_correct: false },
      { id: "sba-paeds-mal-002-e", text: "Congestive Cardiac Failure", is_correct: false },
    ],
  },
  {
    id: "sba-paeds-malaria-003",
    stem: "A 4-year-old boy in an endemic rural region presents with 3 days of high-grade fever, repeated unprovoked generalized tonic-clonic convulsions, prostration, deep acidotic breathing, and impaired consciousness (Blantyre Coma Score 2/5). A rapid diagnostic test confirms Plasmodium falciparum. According to WHO guidelines, what is the first-line medication of choice?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Paediatrics",
    section: "Childhood Infections & Malaria",
    programme: "mbchb",
    explanation: "This child has Severe (Cerebral) Malaria fulfilling WHO criteria (impaired consciousness, repetitive seizures, acidotic breathing). WHO guidelines stipulate intravenous or intramuscular Artesunate (2.4 mg/kg at 0, 12, and 24 hours, then daily) as the absolute first-line treatment. Artesunate significantly reduces mortality compared to intravenous Quinine and has a superior safety profile.",
    reference: "WHO Guidelines for Malaria, Coovadia's Paediatrics and Child Health (Chapter 19)",
    options: [
      { id: "sba-paeds-malaria-003-a", text: "Oral Artemether-Lumefantrine (Coartem) crushed in milk", is_correct: false },
      { id: "sba-paeds-malaria-003-b", text: "Intravenous or intramuscular Artesunate", is_correct: true },
      { id: "sba-paeds-malaria-003-c", text: "Intravenous Chloramphenicol plus Ceftriaxone monotherapy", is_correct: false },
      { id: "sba-paeds-malaria-003-d", text: "Oral Chloroquine phosphate syrup", is_correct: false },
      { id: "sba-paeds-malaria-003-e", text: "Intravenous Dexamethasone bolus for cerebral oedema", is_correct: false },
    ],
  },

  // ── PHARMACOLOGY ──
  {
    id: "sba-pharma-para-002",
    stem: "A 21-year-old student is brought to the emergency department 6 hours after ingesting 30 tablets (15 grams) of paracetamol in a suicide gesture. Plasma paracetamol concentration plotted on the Prescott nomogram falls well above the treatment line. What is the specific therapeutic antidote and its mechanism of action?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Pharmacology",
    section: "Antimicrobials & Toxicology",
    programme: "both",
    explanation: "Paracetamol overdose saturates normal glucuronidation/sulfation pathways and is metabolized by CYP2E1 into the toxic reactive electrophile NAPQI. NAPQI depletes hepatic glutathione and causes centrilobular hepatic necrosis. Intravenous N-acetylcysteine (NAC) acts as a glutathione precursor and glutathione substitute, directly conjugating and detoxifying NAPQI. Ref: Katzung 15th Ed.",
    reference: "Katzung's Basic & Clinical Pharmacology, 15th Ed. (Chapter 58: Heavy Metal Intoxication & Chelators)",
    options: [
      { id: "sba-pharma-para-002-a", text: "Flumazenil, which competitively antagonizes central GABA-A receptors", is_correct: false },
      { id: "sba-pharma-para-002-b", text: "N-acetylcysteine (NAC), which replenishes hepatic glutathione stores", is_correct: true },
      { id: "sba-pharma-para-002-c", text: "Naloxone, which blocks mu-opioid receptors", is_correct: false },
      { id: "sba-pharma-para-002-d", text: "Deferoxamine, which chelates free toxic iron ions", is_correct: false },
      { id: "sba-pharma-para-002-e", text: "Atropine sulfate, which competitively blocks muscarinic receptors", is_correct: false },
    ],
  },
  {
    id: "sba-pharma-warf-003",
    stem: "A 68-year-old woman with mechanical mitral valve prosthesis taking Warfarin presents with gross haematuria and epistaxis. Her INR is markedly elevated at 10.5 with no life-threatening major intracranial bleeding. Which agent provides rapid, physiological restoration of Vitamin K-dependent clotting factors (II, VII, IX, X)?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Pharmacology",
    section: "Cardiovascular Pharmacology",
    programme: "both",
    explanation: "Warfarin inhibits Vitamin K epoxide reductase (VKORC1), blocking gamma-carboxylation of clotting factors II, VII, IX, and X, as well as proteins C and S. For major bleeding or severe coagulopathy (INR >8), the fastest reversal is achieved with Prothrombin Complex Concentrate (PCC / Beriplex), which contains concentrated factors II, VII, IX, and X, alongside IV Vitamin K (Phytomenadione) for sustained synthesis. Ref: Katzung 15th Ed.",
    reference: "Katzung's Basic & Clinical Pharmacology, 15th Ed. (Chapter 34: Drugs Used in Disorders of Coagulation)",
    options: [
      { id: "sba-pharma-warf-003-a", text: "Protamine sulfate intravenous infusion", is_correct: false },
      { id: "sba-pharma-warf-003-b", text: "Four-factor Prothrombin Complex Concentrate (PCC) and IV Vitamin K (Phytomenadione)", is_correct: true },
      { id: "sba-pharma-warf-003-c", text: "Intravenous Tranexamic Acid monotherapy", is_correct: false },
      { id: "sba-pharma-warf-003-d", text: "Platelet concentrate transfusion (6 units)", is_correct: false },
      { id: "sba-pharma-warf-003-e", text: "Idarucizumab humanized monoclonal antibody fragment", is_correct: false },
    ],
  },

  // ── OBSTETRICS & GYNAECOLOGY ──
  {
    id: "sba-obgyn-pph-001",
    stem: "A 28-year-old Para 3+0 delivers a 4.2 kg infant vaginally following prolonged obstructed labor. Ten minutes post-delivery, she has sudden brisk vaginal bleeding totaling 750 mL. On abdominal palpation, the uterine fundus is soft, boggy, and palpated 4 cm above the umbilicus. What is the MOST common cause of Primary Postpartum Haemorrhage (PPH) in this clinical setting?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Obstetrics & Gynaecology",
    section: "Obstetric Emergencies",
    programme: "mbchb",
    explanation: "Uterine atony (the failure of the myometrium to contract and compress spiral arterioles) accounts for over 70-80% of all cases of primary postpartum haemorrhage (the 4 Ts: Tone, Trauma, Tissue, Thrombin). Palpation of a soft, boggy, enlarged fundus is pathognomonic. Immediate management is bimanual uterine compression, bladder emptying, and uterotonic administration (Oxytocin, Ergometrine, Misoprostol). Ref: WHO Guidelines.",
    reference: "WHO Guidelines for the Management of Postpartum Haemorrhage",
    options: [
      { id: "sba-obgyn-pph-001-a", text: "Retained succenturiate placental lobe", is_correct: false },
      { id: "sba-obgyn-pph-001-b", text: "Uterine atony (loss of myometrial tone)", is_correct: true },
      { id: "sba-obgyn-pph-001-c", text: "Cervical laceration extending into the lower uterine segment", is_correct: false },
      { id: "sba-obgyn-pph-001-d", text: "Acquired coagulopathy and consumption of fibrinogen", is_correct: false },
      { id: "sba-obgyn-pph-001-e", text: "Acute complete uterine inversion", is_correct: false },
    ],
  },
  {
    id: "sba-obgyn-mag-002",
    stem: "A 24-year-old primigravida at 36 weeks gestation presents with headache, scotomas, BP 165/110 mmHg, and 3+ proteinuria. While awaiting delivery, she develops a generalized tonic-clonic convulsion. What is the drug of choice for arresting and preventing further eclamptic seizures, and what sign indicates impending toxicity?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Obstetrics & Gynaecology",
    section: "Obstetric Emergencies",
    programme: "mbchb",
    explanation: "Magnesium sulphate (MgSO4, Pritchard or Zuspan regimen: 4g IV loading dose + 10g IM, followed by 5g IM every 4 hours) is the global gold standard for seizure control and prophylaxis in severe pre-eclampsia and eclampsia. Magnesium toxicity manifests sequentially: loss of deep patellar tendon reflexes (at 3.5-5.0 mmol/L), followed by respiratory depression (<12/min), and cardiac arrest (>7.0 mmol/L). The antidote is 10% Calcium Gluconate (10 mL IV over 10 min). Ref: WHO / Collaborative Eclampsia Trial.",
    reference: "WHO Recommendations for Prevention and Treatment of Pre-eclampsia and Eclampsia",
    options: [
      { id: "sba-obgyn-mag-002-a", text: "Intravenous Diazepam; toxicity heralded by hypertension", is_correct: false },
      { id: "sba-obgyn-mag-002-b", text: "Magnesium sulphate (MgSO4); toxicity heralded by loss of deep tendon (patellar) reflexes", is_correct: true },
      { id: "sba-obgyn-mag-002-c", text: "Intravenous Phenytoin sodium; toxicity heralded by pupillary constriction", is_correct: false },
      { id: "sba-obgyn-mag-002-d", text: "Sodium Nitroprusside; toxicity heralded by metabolic alkalosis", is_correct: false },
      { id: "sba-obgyn-mag-002-e", text: "Intravenous Hydralazine; toxicity heralded by hyperreflexia", is_correct: false },
    ],
  },



  // ═══════════════════════════════════════════════════════════
  // POPULATED GOLD-STANDARD CLINICAL CURRICULUM QUESTIONS
  // ═══════════════════════════════════════════════════════════
  {
    id: "sba-surg-peptic-005",
    stem: "A 48-year-old chronic smoker presents to the emergency department with sudden-onset, severe epigastric pain that started 2 hours ago like a 'thunderclap'. On examination, he is lying rigidly still, breathing shallowly, with board-like generalized abdominal rigidity and absent bowel sounds. An erect chest radiograph demonstrates crescentic free gas under the right hemidiaphragm. What is the MOST appropriate immediate operative strategy?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Surgery",
    section: "Upper GI Surgery",
    programme: "mbchb",
    explanation: "Perforated peptic ulcer presents acutely with peritonitis and pneumoperitoneum (subdiaphragmatic free air). Following intravenous fluid resuscitation, analgesia, IV proton pump inhibitors, and broad-spectrum antibiotics, emergency laparotomy or laparoscopy with simple closure of the perforation reinforced with a pedicled omental patch (Cellan-Jones or Graham patch) is the definitive surgical treatment. Major gastrectomy is unnecessary in acute unheralded perforations.",
    reference: "Bailey & Love's Short Practice of Surgery, 27th Ed. (Chapter 65: The Stomach and Duodenum)",
    options: [
      { id: "sba-surg-peptic-005-a", text: "Emergency laparotomy and Graham omental patch repair with peritoneal washout", is_correct: true },
      { id: "sba-surg-peptic-005-b", text: "Immediate total gastrectomy with Roux-en-Y oesophagojejunostomy", is_correct: false },
      { id: "sba-surg-peptic-005-c", text: "Trunkal vagotomy and antrectomy with Billroth I gastroduodenostomy", is_correct: false },
      { id: "sba-surg-peptic-005-d", text: "Conservative management with nasogastric decompression and oral antacids", is_correct: false },
      { id: "sba-surg-peptic-005-e", text: "Endoscopic hemoclip placement and tissue glue injection", is_correct: false },
    ],
  },
  {
    id: "sba-surg-biliary-006",
    stem: "A 52-year-old multiparous woman with a BMI of 33 kg/m2 presents with severe, constant right upper quadrant (RUQ) abdominal pain radiating to the right inferior scapular tip, accompanied by nausea, vomiting, and a temperature of 38.4°C. On palpation of the RUQ during deep inspiration, the patient arrests inspiration due to acute sharp pain. Murphy's sign is positive. Transabdominal ultrasound reveals gallstones, gallbladder wall thickening of 5 mm, and pericholecystic fluid. What is the gold-standard definitive management?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Surgery",
    section: "Hepatobiliary Surgery",
    programme: "mbchb",
    explanation: "Acute calculous cholecystitis is characterized by right upper quadrant tenderness, Murphy's sign, leukocytosis, and ultrasonographic triad of gallstones, thickened gallbladder wall (>4 mm), and pericholecystic fluid. The international Tokyo Guidelines and Bailey & Love recommend early laparoscopic cholecystectomy (within 72 hours of symptom onset) as the gold standard over delayed elective interval surgery.",
    reference: "Bailey & Love's Short Practice of Surgery, 27th Ed. (Chapter 68: The Gallbladder and Bile Ducts)",
    options: [
      { id: "sba-surg-biliary-006-a", text: "Early laparoscopic cholecystectomy within 72 hours of hospital admission", is_correct: true },
      { id: "sba-surg-biliary-006-b", text: "Oral ursodeoxycholic acid therapy for 6 months to dissolve cholesterol stones", is_correct: false },
      { id: "sba-surg-biliary-006-c", text: "Extracorporeal shockwave lithotripsy (ESWL) under conscious sedation", is_correct: false },
      { id: "sba-surg-biliary-006-d", text: "Long-term prophylactic intravenous ciprofloxacin without surgical intervention", is_correct: false },
      { id: "sba-surg-biliary-006-e", text: "Endoscopic sphincterotomy alone without gallbladder resection", is_correct: false },
    ],
  },
  {
    id: "sba-surg-sbo-007",
    stem: "A 64-year-old male who underwent an open appendicectomy 15 years ago presents with a 2-day history of colicky central abdominal pain, bilious vomiting, progressive abdominal distension, and absolute obstipation. Abdominal examination reveals hyperactive 'tinkling' bowel sounds. Plain abdominal radiography demonstrates centrally located dilated loops of small bowel with plicae circulares spanning the full width of the lumen and multiple air-fluid levels in a 'stepladder' pattern. What is the MOST common underlying aetiology?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Surgery",
    section: "Lower GI Surgery",
    programme: "mbchb",
    explanation: "Postoperative peritoneal adhesions and bands account for >60-70% of mechanical small bowel obstruction in patients with a history of prior abdominopelvic surgery. Valvulae conniventes (plicae circulares) traverse the full diameter of the small bowel, distinguishing it from large bowel haustra. Incarcerated external hernias are the second most common cause, especially in virgin abdomens.",
    reference: "Bailey & Love's Short Practice of Surgery, 27th Ed. (Chapter 72: Intestinal Obstruction)",
    options: [
      { id: "sba-surg-sbo-007-a", text: "Postoperative intra-abdominal adhesions", is_correct: true },
      { id: "sba-surg-sbo-007-b", text: "Sigmoid colon volvulus", is_correct: false },
      { id: "sba-surg-sbo-007-c", text: "Intussusception of the terminal ileum", is_correct: false },
      { id: "sba-surg-sbo-007-d", text: "Gallstone ileus secondary to cholecystoduodenal fistula", is_correct: false },
      { id: "sba-surg-sbo-007-e", text: "Mesenteric arterial thrombosis", is_correct: false },
    ],
  },
  {
    id: "sba-surg-vasc-008",
    stem: "A 71-year-old hypertensive male with known peripheral vascular disease suddenly collapses with severe, tearing lower back and hypogastric pain radiating to the groin. On examination, he is pale and diaphoretic with BP 82/50 mmHg and pulse 124 bpm. Palpation of the abdomen reveals a tender, expansile, pulsatile mass above the umbilicus. What is the definitive management of choice?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Surgery",
    section: "Vascular Surgery",
    programme: "mbchb",
    explanation: "Ruptured abdominal aortic aneurysm (AAA) is a hyper-acute vascular emergency triad: sudden severe abdominal/back pain, pulsatile expansile abdominal mass, and hypotension/hypovolaemic shock. An unstable patient should be transferred immediately to the operating theatre for emergency open vascular repair or emergency endovascular aneurysm repair (EVAR) under permissive hypotension without delaying for contrast CT imaging in the radiology department.",
    reference: "Bailey & Love's Short Practice of Surgery, 27th Ed. (Chapter 59: The Arterial System)",
    options: [
      { id: "sba-surg-vasc-008-a", text: "Immediate transfer to operating theatre for emergency vascular repair / aortic cross-clamping", is_correct: true },
      { id: "sba-surg-vasc-008-b", text: "Transfer to radiology suite for a contrast-enhanced 64-slice CT angiogram", is_correct: false },
      { id: "sba-surg-vasc-008-c", text: "Intensive care unit admission for aggressive fluid resuscitation to normal blood pressure (BP 130/80)", is_correct: false },
      { id: "sba-surg-vasc-008-d", text: "Bedside needle aspiration of the retroperitoneal hematoma", is_correct: false },
      { id: "sba-surg-vasc-008-e", text: "Administration of high-dose intravenous heparin infusion", is_correct: false },
    ],
  },
  {
    id: "sba-surg-uro-009",
    stem: "A 16-year-old boy is brought to the emergency department with sudden, excruciating left hemiscrotal pain that woke him from sleep 3 hours ago, accompanied by nausea and lower abdominal pain. Examination shows a tender, swollen, high-riding left testis with horizontal lie. Stroking the inner aspect of the left thigh fails to elicit ipsilateral testicular elevation (absent cremasteric reflex). What is the REQUIRED management?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Surgery",
    section: "Urology",
    programme: "mbchb",
    explanation: "Testicular torsion is a surgical emergency with a golden window of 4-6 hours to prevent testicular ischaemia and irreversible necrosis. High-riding testis with horizontal lie (bell-clapper deformity) and absent cremasteric reflex are diagnostic. Surgical exploration must never be delayed for Doppler ultrasound when suspicion is high; both the affected and contralateral testicles must undergo orchidopexy to prevent future torsion.",
    reference: "Bailey & Love's Short Practice of Surgery, 27th Ed. (Chapter 76: The Testis and Scrotum)",
    options: [
      { id: "sba-surg-uro-009-a", text: "Immediate surgical scrotal exploration and bilateral orchidopexy", is_correct: true },
      { id: "sba-surg-uro-009-b", text: "Wait for elective Doppler ultrasonography scheduled for the next morning", is_correct: false },
      { id: "sba-surg-uro-009-c", text: "Empirical prescription of oral ciprofloxacin for bacterial epididymo-orchitis", is_correct: false },
      { id: "sba-surg-uro-009-d", text: "Application of scrotal ice packs and discharge with tight scrotal support", is_correct: false },
      { id: "sba-surg-uro-009-e", text: "Diagnostic fine-needle aspiration of the left tunica vaginalis", is_correct: false },
    ],
  },
  {
    id: "sba-surg-ortho-010",
    stem: "A 24-year-old motorcyclist sustains a closed mid-shaft tibial fracture. Following closed reduction and application of a full lower-leg plaster of Paris cast, he develops progressive, unrelenting, deep burning leg pain that is completely disproportionate to the injury and unresponsive to intravenous morphine. Passive dorsiflexion of the great toe elicits agonizing pain. What is the diagnosis and urgent definitive management?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Surgery",
    section: "Orthopaedics",
    programme: "mbchb",
    explanation: "Acute compartment syndrome occurs when intracompartmental tissue pressure exceeds capillary perfusion pressure within an unyielding osteofascial compartment. Pain out of proportion to injury and pain on passive stretch of the muscle group are the earliest and most reliable clinical indicators (pulselessness is a very late sign indicating irreversible muscle infarction). Management requires immediate split/removal of all circumferential dressings and emergency decompressive four-compartment fasciotomy.",
    reference: "Bailey & Love's Short Practice of Surgery, 27th Ed. (Chapter 34: Principles of Orthopaedics)",
    options: [
      { id: "sba-surg-ortho-010-a", text: "Acute compartment syndrome; emergency split of cast and four-compartment fasciotomy", is_correct: true },
      { id: "sba-surg-ortho-010-b", text: "Deep venous thrombosis; start weight-adjusted therapeutic low molecular weight heparin", is_correct: false },
      { id: "sba-surg-ortho-010-c", text: "Complex regional pain syndrome; initiate oral gabapentin and physiotherapy", is_correct: false },
      { id: "sba-surg-ortho-010-d", text: "Acute common peroneal nerve severance; perform immediate nerve graft reconstruction", is_correct: false },
      { id: "sba-surg-ortho-010-e", text: "Normal post-reduction fracture haematoma pain; increase intravenous opioid dose and elevate leg", is_correct: false },
    ],
  },
  {
    id: "sba-surg-breast-011",
    stem: "A 54-year-old postmenopausal woman notices a painless, firm lump in the upper outer quadrant of her right breast. Examination confirms an irregular, non-tender 2.5 cm mass with slight skin tethering and a solitary, firm, mobile ipsilateral axillary lymph node. What constitutes the mandatory diagnostic pathway for this presentation?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Surgery",
    section: "Breast Surgery",
    programme: "mbchb",
    explanation: "Triple assessment is the international gold standard in the evaluation of breast lumps: (1) Clinical examination, (2) Imaging (bilateral mammography and breast ultrasound, particularly in women >40 years), and (3) Tissue pathology (core needle biopsy or vacuum-assisted biopsy). Sensitivity of triple assessment reaches >99% when all three concord.",
    reference: "Bailey & Love's Short Practice of Surgery, 27th Ed. (Chapter 53: The Breast)",
    options: [
      { id: "sba-surg-breast-011-a", text: "Triple assessment: Clinical examination, Mammography/Ultrasound imaging, and Core needle biopsy", is_correct: true },
      { id: "sba-surg-breast-011-b", text: "Immediate modified radical mastectomy without preoperative biopsy", is_correct: false },
      { id: "sba-surg-breast-011-c", text: "Excisional frozen section biopsy under general anaesthesia as the first-line investigation", is_correct: false },
      { id: "sba-surg-breast-011-d", text: "Serum CA 15-3 and CEA tumour markers alone with review in 3 months", is_correct: false },
      { id: "sba-surg-breast-011-e", text: "Positron emission tomography (PET-CT) whole-body scan without tissue sampling", is_correct: false },
    ],
  },
  {
    id: "sba-med-resp-asthma-006",
    stem: "A 22-year-old woman with known bronchial asthma is brought to the resuscitation room in acute respiratory distress. She is exhausted, unable to complete sentences in one breath, has a respiratory rate of 34 breaths/min, pulse 135 bpm, and pulsus paradoxus. On chest auscultation, breath sounds are markedly reduced with absent wheezing ('silent chest'). Her peak expiratory flow (PEF) is 28% of her personal best. What does the 'silent chest' signify?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Internal Medicine",
    section: "Respiratory",
    programme: "mbchb",
    explanation: "A 'silent chest' in acute severe asthma indicates life-threatening asthma due to extreme airflow limitation and severe bronchial airway obstruction where airflow velocity is insufficient to generate audible wheezing. Features of life-threatening asthma include PEF <33%, silent chest, cyanosis, feeble respiratory effort, bradycardia/dysrhythmia, fatigue, and altered sensorium. Immediate intensive management with high-flow oxygen, continuous nebulized beta-2 agonists with ipratropium, and IV hydrocortisone / magnesium sulfate is required.",
    reference: "Harrison's Principles of Internal Medicine, 21st Ed. (Chapter 281: Asthma) / BTS/SIGN Asthma Guidelines",
    options: [
      { id: "sba-med-resp-asthma-006-a", text: "Life-threatening asthma due to severe airflow obstruction and inadequate air movement to produce wheeze", is_correct: true },
      { id: "sba-med-resp-asthma-006-b", text: "Rapid spontaneous resolution of bronchospasm following endogenous adrenaline release", is_correct: false },
      { id: "sba-med-resp-asthma-006-c", text: "Development of extensive bilateral lobar atelectasis without respiratory failure", is_correct: false },
      { id: "sba-med-resp-asthma-006-d", text: "Tracheal foreign body impaction with proximal bronchial spasm", is_correct: false },
      { id: "sba-med-resp-asthma-006-e", text: "Transition of extrinsic asthma into intrinsic non-atopic reactive airways", is_correct: false },
    ],
  },
  {
    id: "sba-med-resp-cap-007",
    stem: "A 72-year-old man presents with a 3-day history of productive cough with rusty sputum, pleuritic right-sided chest pain, fever of 39.1°C, and new-onset confusion (AMTS 6/10). Vital signs: BP 88/54 mmHg, pulse 110 bpm, respiratory rate 32 breaths/min, and blood urea 9.4 mmol/L. Chest radiograph demonstrates right middle lobe consolidation. Based on the CURB-65 criteria, what is his risk score and appropriate site of care?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Internal Medicine",
    section: "Respiratory",
    programme: "mbchb",
    explanation: "CURB-65 criteria allocate 1 point each for: Confusion (AMTS <=8), Urea >7 mmol/L, Respiratory rate >=30/min, Blood pressure (SBP <90 or DBP <=60 mmHg), and Age >=65 years. This patient scores 5 out of 5 (Confusion = 1, Urea = 1, RR = 1, BP = 1, Age >=65 = 1). A score of 3-5 indicates high-risk severe community-acquired pneumonia with mortality exceeding 20-30%, requiring urgent hospital admission and evaluation for intensive care / HDU care with dual IV antibiotics.",
    reference: "Macleod's Clinical Examination, 14th Ed. / BTS Guidelines for Management of Community Acquired Pneumonia",
    options: [
      { id: "sba-med-resp-cap-007-a", text: "CURB-65 score = 5; urgent hospital admission with consideration for ICU/HDU admission", is_correct: true },
      { id: "sba-med-resp-cap-007-b", text: "CURB-65 score = 2; short hospital stay in ambulatory care with oral amoxicillin", is_correct: false },
      { id: "sba-med-resp-cap-007-c", text: "CURB-65 score = 1; suitable for outpatient home management with oral clarithromycin", is_correct: false },
      { id: "sba-med-resp-cap-007-d", text: "CURB-65 score = 3; outpatient parenteral antibiotic therapy (OPAT) review in 48 hours", is_correct: false },
      { id: "sba-med-resp-cap-007-e", text: "CURB-65 score = 0; reassurance and symptomatic treatment with paracetamol", is_correct: false },
    ],
  },
  {
    id: "sba-med-cardio-hf-008",
    stem: "A 68-year-old male with a history of ischaemic cardiomyopathy presents with worsening orthopnoea requiring 4 pillows, paroxysmal nocturnal dyspnoea, and bilateral pedal oedema up to the mid-shins. Examination reveals a raised jugular venous pressure (JVP +6 cm), a third heart sound (S3 gallop), and bilateral lung base crackles. Echocardiogram reveals a left ventricular ejection fraction (LVEF) of 28%. According to international guidelines, which four drug classes form the guideline-directed medical therapy (GDMT 'four pillars') that confer mortality benefit?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Internal Medicine",
    section: "Cardiovascular",
    programme: "mbchb",
    explanation: "In heart failure with reduced ejection fraction (HFrEF, LVEF <=40%), guideline-directed medical therapy (GDMT) comprises the 'four pillars' proven to reduce cardiovascular mortality and hospitalization: (1) ARNI (sacubitril/valsartan) or ACEi/ARB, (2) Evidence-based Beta-blocker (carvedilol, bisoprolol, or metoprolol succinate), (3) Mineralocorticoid receptor antagonist (spironolactone or eplerenone), and (4) SGLT2 inhibitor (dapagliflozin or empagliflozin). Loop diuretics relieve congestion but do not improve survival.",
    reference: "Harrison's Principles of Internal Medicine, 21st Ed. (Chapter 252: Heart Failure) / ESC HF Guidelines",
    options: [
      { id: "sba-med-cardio-hf-008-a", text: "ARNI/ACEi + Beta-blocker + Mineralocorticoid receptor antagonist (MRA) + SGLT2 inhibitor", is_correct: true },
      { id: "sba-med-cardio-hf-008-b", text: "Loop diuretic + Thiazide diuretic + Digoxin + Nitrate vasodilator", is_correct: false },
      { id: "sba-med-cardio-hf-008-c", text: "Calcium channel blocker + Aspirin + Statin + Sublingual Nitroglycerin", is_correct: false },
      { id: "sba-med-cardio-hf-008-d", text: "Warfarin + Furosemide + Dobutamine + Amiodarone", is_correct: false },
      { id: "sba-med-cardio-hf-008-e", text: "Beta-blocker + Ivabradine + Hydralazine + Aspirin", is_correct: false },
    ],
  },
  {
    id: "sba-med-endo-dka-009",
    stem: "A 19-year-old woman with Type 1 Diabetes Mellitus presents with 24 hours of vomiting, abdominal pain, deep rapid sighing respirations (Kussmaul breathing), and fruity-smelling breath. Arterial blood gas reveals: pH 7.15, pCO2 22 mmHg, HCO3 9 mmol/L. Blood glucose is 28 mmol/L, serum potassium is 5.2 mmol/L, and urine dipstick shows 4+ ketones. What is the FIRST and MOST critical step in resuscitation?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Internal Medicine",
    section: "Endocrinology",
    programme: "mbchb",
    explanation: "In Diabetic Ketoacidosis (DKA), patients have a profound fluid deficit typically between 5 to 8 litres (100 mL/kg) due to osmotic diuresis. The immediate and most critical initial intervention is aggressive volume resuscitation with intravenous isotonic 0.9% sodium chloride (typically 1000 mL in the first hour), before or alongside commencing fixed-rate intravenous insulin infusion (0.1 units/kg/h). Insulin without fluid resuscitation can precipitate vascular collapse.",
    reference: "Harrison's Principles of Internal Medicine, 21st Ed. (Chapter 398: Diabetes Mellitus: Complications)",
    options: [
      { id: "sba-med-endo-dka-009-a", text: "Intravenous fluid expansion with 0.9% normal saline (1 litre in the first hour)", is_correct: true },
      { id: "sba-med-endo-dka-009-b", text: "Intravenous sodium bicarbonate 8.4% bolus to rapidly normalize pH", is_correct: false },
      { id: "sba-med-endo-dka-009-c", text: "Intravenous potassium chloride infusion bolus without fluids", is_correct: false },
      { id: "sba-med-endo-dka-009-d", text: "Immediate subcutaneous injection of ultra-long-acting degludec insulin", is_correct: false },
      { id: "sba-med-endo-dka-009-e", text: "Oral rehydration solution with high glucose content", is_correct: false },
    ],
  },
  {
    id: "sba-med-neph-aki-010",
    stem: "An 82-year-old dehydrated woman treated with lisinopril and ibuprofen for osteoarthritis develops oliguria. Laboratory tests show serum creatinine has spiked from a baseline of 75 umol/L to 235 umol/L over 48 hours, with fractional excretion of sodium (FeNa) <1% and urine osmolality >500 mOsm/kg. Microscopic examination of urine reveals normal sediment with occasional hyaline casts. What is the mechanism of her acute kidney injury?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Internal Medicine",
    section: "Nephrology",
    programme: "mbchb",
    explanation: "This patient has pre-renal acute kidney injury caused by the synergistic hemodynamic disruption of an ACE inhibitor (lisinopril dilates the efferent arteriole, reducing glomerular filtration pressure) and an NSAID (ibuprofen blocks renal prostaglandins, causing afferent arteriolar vasoconstriction) in the setting of hypovolaemia. FeNa <1%, high urine osmolality (>500 mOsm/kg), and hyaline casts confirm intact tubular reabsorptive capacity characteristic of pre-renal azotaemia.",
    reference: "Harrison's Principles of Internal Medicine, 21st Ed. (Chapter 304: Acute Kidney Injury)",
    options: [
      { id: "sba-med-neph-aki-010-a", text: "Pre-renal azotaemia due to combined afferent vasoconstriction (NSAID) and efferent vasodilation (ACEi)", is_correct: true },
      { id: "sba-med-neph-aki-010-b", text: "Acute tubular necrosis with extensive muddy brown granular cast obstruction", is_correct: false },
      { id: "sba-med-neph-aki-010-c", text: "Post-renal obstructive uropathy due to bilateral ureteric stones", is_correct: false },
      { id: "sba-med-neph-aki-010-d", text: "Rapidly progressive crescentic glomerulonephritis with nephritic sediment", is_correct: false },
      { id: "sba-med-neph-aki-010-e", text: "Renal amyloidosis with light chain precipitation in proximal tubules", is_correct: false },
    ],
  },
  {
    id: "sba-med-inf-mening-011",
    stem: "A 21-year-old student residing in a university hall presents with a 12-hour history of severe headache, photophobia, fever of 39.4°C, neck stiffness, and non-blanching purpuric skin lesions on his lower limbs. Kernig's and Brudzinski's signs are positive. Lumbar puncture reveals turbid CSF with opening pressure 320 mmH2O, neutrophils 2,400/uL, protein 2.8 g/L (markedly elevated), and CSF-to-serum glucose ratio of 0.15. Gram stain reveals Gram-negative kidney-shaped diplococci. What is the causative pathogen?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Internal Medicine",
    section: "Infectious Disease",
    programme: "mbchb",
    explanation: "Neisseria meningitidis (meningococcus) is a Gram-negative diplococcus causing acute bacterial meningitis typically accompanied by a characteristic non-blanching purpuric or petechial rash. Bacterial meningitis CSF profile features marked polymorphonuclear leukocytosis, markedly elevated protein, elevated opening pressure, and profoundly low CSF glucose (<40% of blood glucose). Urgent parenteral third-generation cephalosporins (ceftriaxone) plus dexamethasone are life-saving.",
    reference: "Harrison's Principles of Internal Medicine, 21st Ed. (Chapter 133: Meningitis, Encephalitis, and Brain Abscess)",
    options: [
      { id: "sba-med-inf-mening-011-a", text: "Neisseria meningitidis", is_correct: true },
      { id: "sba-med-inf-mening-011-b", text: "Streptococcus pneumoniae", is_correct: false },
      { id: "sba-med-inf-mening-011-c", text: "Listeria monocytogenes", is_correct: false },
      { id: "sba-med-inf-mening-011-d", text: "Cryptococcus neoformans", is_correct: false },
      { id: "sba-med-inf-mening-011-e", text: "Herpes simplex virus type 1", is_correct: false },
    ],
  },
  {
    id: "sba-paeds-neo-rds-007",
    stem: "A premature male infant born at 29 weeks of gestation by emergency caesarean section without maternal antenatal corticosteroid cover develops grunting respirations, nasal flaring, tachypnoea (RR 82/min), and intercostal retractions within 30 minutes of delivery. A chest radiograph reveals diffuse, uniform ground-glass reticulogranular opacities with prominent air bronchograms and low lung volumes. What is the fundamental pathophysiological cause?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Paediatrics",
    section: "Neonatology",
    programme: "mbchb",
    explanation: "Neonatal Respiratory Distress Syndrome (RDS) / Hyaline Membrane Disease results from qualitative and quantitative deficiency of pulmonary surfactant (dipalmitoylphosphatidylcholine), normally synthesized by type II pneumocytes after 34 weeks of gestation. Without surfactant, alveolar surface tension rises, precipitating widespread microatelectasis, hypoxaemia, and characteristic reticulogranular ground-glass appearance on chest X-ray. Treatment involves early CPAP and exogenous surfactant instillation.",
    reference: "Nelson Textbook of Pediatrics, 21st Ed. (Chapter 103: Respiratory Distress Syndrome) / Coovadia's Paediatrics",
    options: [
      { id: "sba-paeds-neo-rds-007-a", text: "Deficiency of pulmonary surfactant synthesized by type II pneumocytes", is_correct: true },
      { id: "sba-paeds-neo-rds-007-b", text: "Delayed clearance of fetal lung alveolar fluid across lymphatic channels", is_correct: false },
      { id: "sba-paeds-neo-rds-007-c", text: "Intrauterine aspiration of particulate meconium into terminal bronchioles", is_correct: false },
      { id: "sba-paeds-neo-rds-007-d", text: "Congenital diaphragmatic herniation of intestinal loops into the thorax", is_correct: false },
      { id: "sba-paeds-neo-rds-007-e", text: "Primary pulmonary hypoplasia secondary to oligohydramnios", is_correct: false },
    ],
  },
  {
    id: "sba-paeds-inf-measles-008",
    stem: "A 3-year-old unvaccinated boy presents with high fever (39.8°C), cough, coryza, and bilateral non-purulent conjunctivitis (the 3 Cs) for 4 days. On examination of the oral cavity, tiny, irregular 1-2 mm white spots surrounded by an erythematous ring are seen on the buccal mucosa opposite the lower second molars. A maculopapular rash has begun to emerge at the hairline behind his ears and is spreading downwards over his face and trunk. What are the buccal mucosal lesions and which vitamin supplementation reduces mortality?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Paediatrics",
    section: "Infectious Diseases",
    programme: "mbchb",
    explanation: "The child presents with classic Measles (Rubeola): fever with the triad of cough, coryza, and conjunctivitis. Koplik's spots on the buccal mucosa are pathognomonic and precede the craniocaudal maculopapular rash. WHO guidelines mandate high-dose Vitamin A supplementation (100,000 to 200,000 IU daily for 2 days) in all children diagnosed with measles to prevent blinding corneal ulceration, pneumonia complications, and reduce overall mortality.",
    reference: "Coovadia's Paediatrics and Child Health, 8th Ed. / WHO Guidelines on Measles Management",
    options: [
      { id: "sba-paeds-inf-measles-008-a", text: "Koplik spots; high-dose Vitamin A supplementation", is_correct: true },
      { id: "sba-paeds-inf-measles-008-b", text: "Forchheimer spots; high-dose Vitamin C supplementation", is_correct: false },
      { id: "sba-paeds-inf-measles-008-c", text: "Aphthous ulcers; oral Vitamin B12 replacement", is_correct: false },
      { id: "sba-paeds-inf-measles-008-d", text: "Strawberry tongue spots; intramuscular Vitamin K injection", is_correct: false },
      { id: "sba-paeds-inf-measles-008-e", text: "Herpetic gingivostomatitis; Vitamin D cholecalciferol supplementation", is_correct: false },
    ],
  },
  {
    id: "sba-paeds-resp-croup-009",
    stem: "An 18-month-old toddler presents to the paediatric emergency department in the middle of the night with a sudden onset of a harsh, barking, seal-like cough, inspiratory stridor at rest, hoarse cry, and subcostal retractions. He had mild nasal congestion for the preceding 2 days. An anteroposterior soft-tissue neck X-ray reveals subglottic narrowing known as the 'steeple sign'. What is the MOST appropriate first-line medical intervention?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Paediatrics",
    section: "Respiratory Paediatrics",
    programme: "mbchb",
    explanation: "Acute laryngotracheobronchitis (Croup), most commonly caused by Parainfluenza virus type 1, causes subglottic inflammatory oedema producing the characteristic barking cough, inspiratory stridor, and radiologic 'steeple sign'. First-line therapy for moderate-to-severe croup is oral or IM single-dose Dexamethasone (0.15 to 0.6 mg/kg) along with nebulized L-adrenaline (epinephrine) for immediate relief of airway oedema in stridor at rest.",
    reference: "Nelson Textbook of Pediatrics, 21st Ed. (Chapter 412: Croup) / Coovadia's Paediatrics",
    options: [
      { id: "sba-paeds-resp-croup-009-a", text: "Single dose of oral or intramuscular Dexamethasone plus nebulized adrenaline", is_correct: true },
      { id: "sba-paeds-resp-croup-009-b", text: "Intravenous ampicillin plus flucloxacillin for 7 days", is_correct: false },
      { id: "sba-paeds-resp-croup-009-c", text: "Warm water steam inhalation over a boiling pot at home", is_correct: false },
      { id: "sba-paeds-resp-croup-009-d", text: "Immediate rigid bronchoscopy and tracheal stent placement", is_correct: false },
      { id: "sba-paeds-resp-croup-009-e", text: "Inhaled short-acting beta-2 agonist (Salbutamol) every 20 minutes alone", is_correct: false },
    ],
  },
  {
    id: "sba-paeds-gastro-dehyd-010",
    stem: "A 10-month-old infant is brought with 2 days of profuse watery diarrhoea and vomiting. On assessment, the infant is lethargic and floppy, eyes are deeply sunken, the anterior fontanelle is markedly depressed, skin pinch on the abdomen goes back very slowly (>2 seconds), radial pulse is weak and thready, and capillary refill time is 4 seconds. What is the WHO dehydration category and immediate treatment?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Paediatrics",
    section: "Nutrition & Growth",
    programme: "mbchb",
    explanation: "According to WHO Integrated Management of Childhood Illness (IMCI), the presence of two or more of: lethargy/unconsciousness, sunken eyes, inability to drink, and skin pinch going back very slowly (>2 seconds) defines 'Severe Dehydration' (Plan C). This is a shock emergency requiring immediate IV rehydration with Ringer's lactate or normal saline: 30 mL/kg over 1 hour in infants <12 months, followed by 70 mL/kg over 5 hours.",
    reference: "WHO Pocket Book of Hospital Care for Children, 2nd Ed. / Coovadia's Paediatrics and Child Health",
    options: [
      { id: "sba-paeds-gastro-dehyd-010-a", text: "Severe dehydration (Plan C); immediate IV resuscitation with Ringer's lactate or 0.9% saline", is_correct: true },
      { id: "sba-paeds-gastro-dehyd-010-b", text: "Some dehydration (Plan B); oral rehydration salts (ORS) 75 mL/kg over 4 hours by spoon", is_correct: false },
      { id: "sba-paeds-gastro-dehyd-010-c", text: "No dehydration (Plan A); extra home fluids and continued breastfeeding", is_correct: false },
      { id: "sba-paeds-gastro-dehyd-010-d", text: "Hypoglycaemic shock; rapid bolus of 50% hypertonic dextrose without electrolyte solution", is_correct: false },
      { id: "sba-paeds-gastro-dehyd-010-e", text: "Septic ileus; insert nasogastric tube and maintain strict nil per os for 24 hours", is_correct: false },
    ],
  },
  {
    id: "sba-paeds-cardio-vsd-011",
    stem: "A 6-week-old full-term infant presents for routine review. The mother notes the baby sweats profusely during feeds and takes prolonged pauses when breastfeeding, but is not cyanosed. On auscultation, there is a loud, harsh, holosystolic (pansystolic) murmur heard loudest at the left lower sternal border, accompanied by a systolic thrill. What is the MOST likely congenital heart lesion?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Paediatrics",
    section: "Cardiovascular Paediatrics",
    programme: "mbchb",
    explanation: "Ventricular Septal Defect (VSD) is the most common congenital heart anomaly (excluding bicuspid aortic valve). Left-to-right shunting causes a harsh pansystolic murmur at the left lower sternal border. Moderate to large defects cause heart failure in infancy as pulmonary vascular resistance drops around 4-8 weeks, manifesting as failure to thrive, feeding diaphoresis, and tachypnoea without central cyanosis (acyanotic congenital heart disease).",
    reference: "Nelson Textbook of Pediatrics, 21st Ed. (Chapter 455: Congenital Heart Disease)",
    options: [
      { id: "sba-paeds-cardio-vsd-011-a", text: "Ventricular Septal Defect (VSD)", is_correct: true },
      { id: "sba-paeds-cardio-vsd-011-b", text: "Tetralogy of Fallot", is_correct: false },
      { id: "sba-paeds-cardio-vsd-011-c", text: "Coarctation of the aorta", is_correct: false },
      { id: "sba-paeds-cardio-vsd-011-d", text: "Patent Ductus Arteriosus (PDA)", is_correct: false },
      { id: "sba-paeds-cardio-vsd-011-e", text: "Transposition of the Great Arteries", is_correct: false },
    ],
  },
  {
    id: "sba-obgyn-aph-abrupt-005",
    stem: "A 32-year-old multigravida at 34 weeks of gestation presents with sudden-onset, severe, continuous abdominal and back pain accompanied by dark vaginal bleeding. She has a history of poorly controlled chronic hypertension. On examination, the uterus is tense, woody hard ('board-like'), and exquisitely tender to palpation. Fetal heart rate monitoring demonstrates repetitive late decelerations and persistent bradycardia. What is the diagnosis and urgent management?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Obstetrics & Gynaecology",
    section: "Obstetric Complications",
    programme: "mbchb",
    explanation: "Placental abruption (abruptio placentae) is the premature separation of a normally implanted placenta from the uterine wall. Classic presentation is dark vaginal bleeding (can be concealed in 20%), severe continuous abdominal/back pain, a woody/hypertonic tender uterus, and fetal compromise. With active fetal distress and maternal instability, immediate resuscitation followed by emergency caesarean section is life-saving.",
    reference: "Williams Obstetrics, 25th Ed. (Chapter 41: Obstetrical Hemorrhage)",
    options: [
      { id: "sba-obgyn-aph-abrupt-005-a", text: "Placental abruption; immediate resuscitation and emergency caesarean delivery", is_correct: true },
      { id: "sba-obgyn-aph-abrupt-005-b", text: "Placenta praevia; perform immediate digital vaginal examination in triage", is_correct: false },
      { id: "sba-obgyn-aph-abrupt-005-c", text: "Vasa praevia; send blood for Apt test and wait 6 hours", is_correct: false },
      { id: "sba-obgyn-aph-abrupt-005-d", text: "Normal Braxton Hicks contractions; administer oral tocolytics and discharge home", is_correct: false },
      { id: "sba-obgyn-aph-abrupt-005-e", text: "Uterine fibroid red degeneration; manage conservatively with oral paracetamol", is_correct: false },
    ],
  },
  {
    id: "sba-obgyn-pph-006",
    stem: "A 28-year-old primipara delivers a 4.2 kg baby vaginally following a prolonged second stage of labour. Ten minutes following placental delivery with controlled cord traction, the midwife notices brisk, continuous vaginal bleeding exceeding 700 mL. On palpation, the uterine fundus is soft, boggy, and located 3 cm above the umbilicus. What is the primary cause and first-line pharmacological treatment?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Obstetrics & Gynaecology",
    section: "Labour & Delivery",
    programme: "mbchb",
    explanation: "Primary Postpartum Haemorrhage (PPH) is blood loss >=500 mL following vaginal delivery. Uterine atony (lack of myometrial contraction to compress spiral arterioles) accounts for >70-80% of cases (Tone in the '4 Ts' mnemonic). First-line management is immediate bimanual uterine massage and administration of uterotonic agents, with Oxytocin (10 IU IM or slow IV infusion) being the gold standard first-line uterotonic according to WHO guidelines.",
    reference: "Dewhurst's Textbook of Obstetrics & Gynaecology, 9th Ed. / WHO Guidelines for the Prevention and Treatment of PPH",
    options: [
      { id: "sba-obgyn-pph-006-a", text: "Uterine atony; bimanual uterine massage and intravenous/intramuscular Oxytocin", is_correct: true },
      { id: "sba-obgyn-pph-006-b", text: "Retained placental cotyledon; immediate hysterectomy without exploring the cavity", is_correct: false },
      { id: "sba-obgyn-pph-006-c", text: "Cervical laceration; packing the vagina with dry gauze for 24 hours", is_correct: false },
      { id: "sba-obgyn-pph-006-d", text: "Disseminated intravascular coagulation; initiate therapeutic heparinization", is_correct: false },
      { id: "sba-obgyn-pph-006-e", text: "Uterine inversion; perform uterine curettage with sharp instrument", is_correct: false },
    ],
  },
  {
    id: "sba-obgyn-ectopic-007",
    stem: "A 26-year-old woman with a history of Chlamydia trachomatis pelvic inflammatory disease presents with a 6-week history of amenorrhoea followed by unilateral right iliac fossa pain and dark brown vaginal spotting. Transvaginal ultrasound demonstrates an empty uterine cavity with an endometrial thickness of 12 mm, a 2.8 cm adnexal mass containing a gestational sac with fetal cardiac activity, and a moderate pool of free fluid in the pouch of Douglas. Serum quantitative beta-hCG is 7,800 IU/L. What is the definitive management?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Obstetrics & Gynaecology",
    section: "Gynaecology",
    programme: "mbchb",
    explanation: "This patient has an unruptured tubal ectopic pregnancy with live fetal cardiac activity, adnexal mass size approaching 3 cm, and beta-hCG >5000 IU/L. These features represent absolute contraindications to medical management with methotrexate (which requires beta-hCG <1500-3000 IU/L, no fetal heart activity, and mass <3.5 cm). Laparoscopic salpingectomy (or salpingostomy if the contralateral tube is damaged) is the definitive surgical treatment of choice.",
    reference: "Ten Teachers Obstetrics and Gynaecology, 20th Ed. / RCOG Green-top Guideline on Ectopic Pregnancy",
    options: [
      { id: "sba-obgyn-ectopic-007-a", text: "Laparoscopic salpingectomy (or salpingostomy)", is_correct: true },
      { id: "sba-obgyn-ectopic-007-b", text: "Single-dose systemic intramuscular Methotrexate injection", is_correct: false },
      { id: "sba-obgyn-ectopic-007-c", text: "Expectant management with serial beta-hCG measurement every 48 hours", is_correct: false },
      { id: "sba-obgyn-ectopic-007-d", text: "Dilatation and curettage (D&C) of the endometrium alone", is_correct: false },
      { id: "sba-obgyn-ectopic-007-e", text: "Oral mifepristone followed 48 hours later by misoprostol", is_correct: false },
    ],
  },
  {
    id: "sba-obgyn-gyn-endo-008",
    stem: "A 27-year-old nulliparous woman complains of severe, progressively worsening secondary dysmenorrhoea that starts 3 days before menstruation and continues throughout menses. She also reports deep dyspareunia and cyclical dyschezia (pain on defecation during menses). Pelvic examination reveals tenderness in the posterior fornix and nodularity along the uterosacral ligaments. What is the gold standard diagnostic method?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Obstetrics & Gynaecology",
    section: "Gynaecology",
    programme: "mbchb",
    explanation: "Endometriosis is the presence of functioning endometrial glands and stroma outside the uterine cavity. The classic triad is dysmenorrhoea, deep dyspareunia, and cyclical dyschezia/subfertility. Palpable nodularity of the uterosacral ligaments in the pouch of Douglas is characteristic. Diagnostic laparoscopy with direct visualization and histological biopsy confirmation of endometriotic deposits is the gold standard investigation.",
    reference: "Dewhurst's Textbook of Obstetrics & Gynaecology, 9th Ed. (Chapter 48: Endometriosis)",
    options: [
      { id: "sba-obgyn-gyn-endo-008-a", text: "Diagnostic laparoscopy with visual inspection and histological biopsy of lesions", is_correct: true },
      { id: "sba-obgyn-gyn-endo-008-b", text: "Serum CA-125 measurement alone", is_correct: false },
      { id: "sba-obgyn-gyn-endo-008-c", text: "Pelvic X-ray series and barium swallow", is_correct: false },
      { id: "sba-obgyn-gyn-endo-008-d", text: "Hysteroscopy with cervical canal curettage", is_correct: false },
      { id: "sba-obgyn-gyn-endo-008-e", text: "Urine cytology and cystometry", is_correct: false },
    ],
  },
  {
    id: "sba-pharm-anti-beta-006",
    stem: "A 35-year-old man receives intravenous Ceftriaxone for lobar pneumonia. Beta-lactam antibiotics exert their bactericidal action by interfering with bacterial cell wall synthesis. Which bacterial enzyme/target do beta-lactams primarily bind to and inhibit?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Pharmacology",
    section: "Antimicrobials",
    programme: "both",
    explanation: "Beta-lactam antibiotics (penicillins, cephalosporins, carbapenems, monobactams) are structural analogues of the D-alanyl-D-alanine substrate. They covalently bind to and inhibit Penicillin-Binding Proteins (PBPs), specifically transpeptidase enzymes that catalyze cross-linking of adjacent peptidoglycan strands in the bacterial cell wall, leading to autolysin activation and osmotic bacterial lysis.",
    reference: "Katzung's Basic & Clinical Pharmacology, 15th Ed. (Chapter 43: Beta-Lactam & Other Cell Wall-Active Antibiotics)",
    options: [
      { id: "sba-pharm-anti-beta-006-a", text: "Transpeptidase enzymes (Penicillin-Binding Proteins) preventing peptidoglycan cross-linking", is_correct: true },
      { id: "sba-pharm-anti-beta-006-b", text: "DNA gyrase (topoisomerase II) preventing negative supercoiling", is_correct: false },
      { id: "sba-pharm-anti-beta-006-c", text: "30S ribosomal subunit inhibiting aminoacyl-tRNA translocation", is_correct: false },
      { id: "sba-pharm-anti-beta-006-d", text: "Dihydropteroate synthase preventing bacterial folate synthesis", is_correct: false },
      { id: "sba-pharm-anti-beta-006-e", text: "50S peptidyl transferase inhibiting peptide bond synthesis", is_correct: false },
    ],
  },
  {
    id: "sba-pharm-tox-paracet-007",
    stem: "A 23-year-old male is brought to the hospital 6 hours after ingesting 30 tablets of 500 mg Paracetamol (Acetaminophen) in an intentional overdose. In paracetamol toxicity, cytochrome P450 (CYP2E1) converts paracetamol into a highly toxic, electrophilic reactive metabolite that depletes hepatic glutathione stores. What is this toxic metabolite and what is the specific antidotal therapy?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Pharmacology",
    section: "General Pharmacology",
    programme: "both",
    explanation: "Paracetamol overdose saturates normal glucuronidation and sulfation pathways, shunting metabolism to CYP2E1 which produces N-acetyl-p-benzoquinone imine (NAPQI). Once hepatocellular glutathione is depleted (>70%), NAPQI binds covalently to hepatic macromolecular proteins, causing centrilobular hepatic necrosis. N-acetylcysteine (NAC) acts as a glutathione precursor and sulfhydryl donor that detoxifies NAPQI, preventing fatal hepatotoxicity when given early.",
    reference: "Katzung's Basic & Clinical Pharmacology, 15th Ed. (Chapter 58: Management of the Poisoned Patient)",
    options: [
      { id: "sba-pharm-tox-paracet-007-a", text: "N-acetyl-p-benzoquinone imine (NAPQI); N-acetylcysteine (NAC)", is_correct: true },
      { id: "sba-pharm-tox-paracet-007-b", text: "Benzoic acid; Sodium benzoate", is_correct: false },
      { id: "sba-pharm-tox-paracet-007-c", text: "Salicyluric acid; Sodium bicarbonate", is_correct: false },
      { id: "sba-pharm-tox-paracet-007-d", text: "Paraoxon; Atropine sulfate", is_correct: false },
      { id: "sba-pharm-tox-paracet-007-e", text: "Formic acid; Fomepizole", is_correct: false },
    ],
  },
  {
    id: "sba-pharm-cv-acei-008",
    stem: "A 56-year-old hypertensive patient started on Enalapril 3 weeks ago presents with a distressing, dry, hacking nocturnal cough without wheezing or dyspnoea. He has no prior history of respiratory disease and his chest X-ray is entirely normal. Which accumulated endogenous substance is responsible for this adverse class effect of ACE inhibitors?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Pharmacology",
    section: "Cardiovascular Drugs",
    programme: "both",
    explanation: "Angiotensin-Converting Enzyme (ACE, also known as kininase II) is responsible for both converting angiotensin I to angiotensin II and breaking down Bradykinin and Substance P. Pharmacological inhibition of ACE leads to the accumulation of bradykinin in the upper respiratory tract and lungs, stimulating C-fibres and triggering bronchopulmonary irritation and a dry, intractable cough in 10-20% of patients. Switching to an Angiotensin Receptor Blocker (ARB) resolves the cough because ARBs do not inhibit kininase II.",
    reference: "Katzung's Basic & Clinical Pharmacology, 15th Ed. (Chapter 11: Antihypertensive Agents)",
    options: [
      { id: "sba-pharm-cv-acei-008-a", text: "Bradykinin and Substance P accumulation", is_correct: true },
      { id: "sba-pharm-cv-acei-008-b", text: "Histamine release from mast cells", is_correct: false },
      { id: "sba-pharm-cv-acei-008-c", text: "Leukotriene C4 and D4 overproduction", is_correct: false },
      { id: "sba-pharm-cv-acei-008-d", text: "Prostaglandin E2 deficiency", is_correct: false },
      { id: "sba-pharm-cv-acei-008-e", text: "Nitric oxide depletion in bronchial vascular beds", is_correct: false },
    ],
  },
  {
    id: "sba-pharm-auto-organo-009",
    stem: "An agricultural worker is brought to casualty comatose, smelling strongly of petroleum solvents, with pinpoint pupils (miosis), profuse salivation, lacrimation, urinary incontinence, diarrhoea, bronchospasm, and muscle fasciculations (DUMBBELLS toxidrome). What is the mechanism of toxicity and which pharmacological agent reverses BOTH the muscarinic and nicotinic manifestations?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Pharmacology",
    section: "Autonomic Pharmacology",
    programme: "both",
    explanation: "Organophosphates irreversibly phosphorylate and inhibit acetylcholinesterase (AChE), leading to massive acetylcholine accumulation at muscarinic and nicotinic synapses. While Atropine competitively blocks muscarinic receptors (drying secretions and reversing bradycardia/bronchoconstriction), it has zero effect at nicotinic neuromuscular junctions. Pralidoxime (2-PAM) is a cholinesterase regenerator that cleaves the organophosphate-enzyme bond before 'aging' occurs, restoring enzyme activity at BOTH nicotinic (muscle weakness/fasciculations) and muscarinic sites.",
    reference: "Katzung's Basic & Clinical Pharmacology, 15th Ed. (Chapter 7: Cholinoceptor-Activating & Cholinesterase-Inhibiting Drugs)",
    options: [
      { id: "sba-pharm-auto-organo-009-a", text: "Acetylcholinesterase inhibition; Atropine (muscarinic) + Pralidoxime (reactivates AChE at muscarinic and nicotinic sites)", is_correct: true },
      { id: "sba-pharm-auto-organo-009-b", text: "Monoamine oxidase inhibition; Flumazenil", is_correct: false },
      { id: "sba-pharm-auto-organo-009-c", text: "Adrenergic beta-2 blockade; Glucagon infusion", is_correct: false },
      { id: "sba-pharm-auto-organo-009-d", text: "Voltage-gated sodium channel blockade; Intralipid emulsion", is_correct: false },
      { id: "sba-pharm-auto-organo-009-e", text: "GABA-A receptor agonism; Naloxone", is_correct: false },
    ],
  },
  {
    id: "sba-pharm-anti-amino-010",
    stem: "A 62-year-old patient with severe Pseudomonas aeruginosa sepsis is treated with intravenous Gentamicin. Serum trough levels must be strictly monitored to minimize concentration-dependent toxicity. Which two major organ toxicities are characteristically associated with aminoglycoside therapy?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Pharmacology",
    section: "Antimicrobials",
    programme: "both",
    explanation: "Aminoglycosides (gentamicin, amikacin, tobramycin) accumulate in renal proximal tubular cells and perilymph/endolymph of the inner ear. Consequently, their principal dose-limiting toxicities are Nephrotoxicity (non-oliguric acute tubular necrosis, usually reversible) and Ototoxicity (irreversible sensory hair cell damage causing auditory deafness and vestibular ataxia). Trough levels guide safe dosing.",
    reference: "Katzung's Basic & Clinical Pharmacology, 15th Ed. (Chapter 45: Aminoglycosides & Spectinomycin)",
    options: [
      { id: "sba-pharm-anti-amino-010-a", text: "Nephrotoxicity and Ototoxicity (auditory and vestibular)", is_correct: true },
      { id: "sba-pharm-anti-amino-010-b", text: "Hepatotoxicity and Aplastic anaemia", is_correct: false },
      { id: "sba-pharm-anti-amino-010-c", text: "Pulmonary fibrosis and Thyroid dysfunction", is_correct: false },
      { id: "sba-pharm-anti-amino-010-d", text: "Cardiomyopathy and Retinopathy", is_correct: false },
      { id: "sba-pharm-anti-amino-010-e", text: "Rhabdomyolysis and Peripheral neuropathy", is_correct: false },
    ],
  },
  {
    id: "sba-anat-ul-radial-009",
    stem: "A 28-year-old man sustains a midshaft fracture of the humerus in a sporting accident. Examination reveals inability to extend the wrist (wrist drop) and loss of sensation over the dorsal surface of the first web space between the thumb and index finger. Which peripheral nerve traverses the spiral (radial) groove of the humerus and is damaged in this injury?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Anatomy",
    section: "Upper Limb",
    programme: "both",
    explanation: "The Radial nerve (roots C5-T1) winds around the posterior aspect of the humeral shaft within the radial (spiral) groove alongside the profunda brachii artery. Midshaft humerus fractures directly jeopardize this nerve, paralyzing the wrist extensors (extensor carpi radialis longus/brevis, extensor digitorum) producing characteristic wrist drop and sensory deficit over the dorsum of the first web space.",
    reference: "Snell's Clinical Anatomy by Regions, 10th Ed. (Chapter 9: The Upper Limb)",
    options: [
      { id: "sba-anat-ul-radial-009-a", text: "Radial nerve", is_correct: true },
      { id: "sba-anat-ul-radial-009-b", text: "Median nerve", is_correct: false },
      { id: "sba-anat-ul-radial-009-c", text: "Ulnar nerve", is_correct: false },
      { id: "sba-anat-ul-radial-009-d", text: "Musculocutaneous nerve", is_correct: false },
      { id: "sba-anat-ul-radial-009-e", text: "Axillary nerve", is_correct: false },
    ],
  },
  {
    id: "sba-anat-ul-median-010",
    stem: "A 45-year-old typist complains of nocturnal burning pain, numbness, and tingling (paraesthesia) involving the palmar aspect of her thumb, index, middle finger, and radial half of the ring finger. On examination, Phalen's wrist flexion test reproduces symptoms, and there is visible wasting of the thenar eminence. Which anatomical structure compresses the affected nerve within the carpal tunnel?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Anatomy",
    section: "Upper Limb",
    programme: "both",
    explanation: "Carpal Tunnel Syndrome involves entrapment of the Median nerve deep to the flexor retinaculum (transverse carpal ligament). The carpal tunnel contains 9 flexor tendons (4 FDS, 4 FDP, 1 FPL) and the median nerve. Compression causes sensory disturbance across the median nerve cutaneous distribution (lateral 3.5 digits) and motor weakness/atrophy of the thenar muscles (LOAF: lateral two lumbricals, Opponens pollicis, Abductor pollicis brevis, Flexor pollicis brevis).",
    reference: "Snell's Clinical Anatomy by Regions, 10th Ed. (Chapter 9: The Upper Limb)",
    options: [
      { id: "sba-anat-ul-median-010-a", text: "Compression of the Median nerve beneath the Flexor Retinaculum (transverse carpal ligament)", is_correct: true },
      { id: "sba-anat-ul-median-010-b", text: "Entrapment of the Ulnar nerve within Guyon's canal", is_correct: false },
      { id: "sba-anat-ul-median-010-c", text: "Compression of the Radial nerve within the anatomical snuffbox", is_correct: false },
      { id: "sba-anat-ul-median-010-d", text: "Thrombosis of the superficial palmar arterial arch", is_correct: false },
      { id: "sba-anat-ul-median-010-e", text: "Tenosynovitis of the extensor pollicis brevis tendon", is_correct: false },
    ],
  },
  {
    id: "sba-anat-ll-peroneal-011",
    stem: "A 22-year-old soccer player suffers a direct kick to the lateral aspect of his knee, sustaining a fracture of the neck of the fibula. Following the injury, he is unable to dorsiflex or evert his foot, walking with a 'high-stepping' gait (foot drop), and has sensory loss over the anterolateral leg and dorsum of the foot. Which nerve is injured?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Anatomy",
    section: "Lower Limb",
    programme: "both",
    explanation: "The Common Fibular (Peroneal) nerve winds subcutaneous and vulnerable around the lateral aspect of the neck of the fibula before dividing into the deep and superficial fibular nerves. Fractures of the fibular neck or tight casts commonly injure it, paralyzing ankle dorsiflexors (deep fibular: tibialis anterior) and foot everters (superficial fibular: fibularis longus/brevis), causing foot drop and loss of sensation over the anterolateral lower leg and foot dorsum.",
    reference: "Snell's Clinical Anatomy by Regions, 10th Ed. (Chapter 14: The Lower Limb)",
    options: [
      { id: "sba-anat-ll-peroneal-011-a", text: "Common fibular (peroneal) nerve", is_correct: true },
      { id: "sba-anat-ll-peroneal-011-b", text: "Tibial nerve", is_correct: false },
      { id: "sba-anat-ll-peroneal-011-c", text: "Femoral nerve", is_correct: false },
      { id: "sba-anat-ll-peroneal-011-d", text: "Obturator nerve", is_correct: false },
      { id: "sba-anat-ll-peroneal-011-e", text: "Saphenous nerve", is_correct: false },
    ],
  },
  {
    id: "sba-anat-ab-hernia-012",
    stem: "During surgical repair of an indirect inguinal hernia, the surgeon identifies the deep inguinal ring. In relation to the inferior epigastric artery, where does the neck of an indirect inguinal hernia sac originate?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Anatomy",
    section: "Abdomen & Pelvis",
    programme: "both",
    explanation: "The deep inguinal ring is an opening in the transversalis fascia located lateral to the inferior epigastric artery. An indirect inguinal hernia enters the deep ring LATERAL to the inferior epigastric vessels and traverses the entire inguinal canal inside the spermatic cord coverings. In contrast, a direct inguinal hernia pushes directly through Hesselbach's triangle MEDIAL to the inferior epigastric vessels.",
    reference: "Snell's Clinical Anatomy by Regions, 10th Ed. (Chapter 4: The Abdominal Wall)",
    options: [
      { id: "sba-anat-ab-hernia-012-a", text: "Lateral to the inferior epigastric vessels", is_correct: true },
      { id: "sba-anat-ab-hernia-012-b", text: "Medial to the inferior epigastric vessels", is_correct: false },
      { id: "sba-anat-ab-hernia-012-c", text: "Directly posterior to the rectus abdominis muscle belly", is_correct: false },
      { id: "sba-anat-ab-hernia-012-d", text: "Inferior to the inguinal ligament through the femoral ring", is_correct: false },
      { id: "sba-anat-ab-hernia-012-e", text: "Through the obturator foramen", is_correct: false },
    ],
  },
  {
    id: "sba-anat-hn-cn7-013",
    stem: "A 40-year-old man wakes up with complete unilateral paralysis of all muscles of facial expression on the right side of his face. He is unable to wrinkle his forehead on the right, cannot close his right eye (lagophthalmos), and his right angle of mouth droops. Sensation over the face is completely intact. He is diagnosed with Bell's palsy. Which cranial nerve is affected and where does it exit the skull base?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Anatomy",
    section: "Head & Neck",
    programme: "both",
    explanation: "Bell's palsy is an acute lower motor neuron (LMN) paralysis of Cranial Nerve VII (Facial nerve). Unlike upper motor neuron lesions (such as an MCA stroke) where forehead wrinkling is preserved due to bilateral corticobulbar innervation of the frontalis muscle, LMN lesions paralyze both upper and lower facial muscles. The facial nerve exits the posterior cranial fossa via the internal acoustic meatus, travels through the facial canal in the petrous temporal bone, and exits the skull base through the Stylomastoid Foramen.",
    reference: "Snell's Clinical Anatomy by Regions, 10th Ed. (Chapter 11: The Head and Neck)",
    options: [
      { id: "sba-anat-hn-cn7-013-a", text: "Facial nerve (CN VII); exits via the Stylomastoid Foramen", is_correct: true },
      { id: "sba-anat-hn-cn7-013-b", text: "Trigeminal nerve (CN V3); exits via the Foramen Ovale", is_correct: false },
      { id: "sba-anat-hn-cn7-013-c", text: "Glossopharyngeal nerve (CN IX); exits via the Jugular Foramen", is_correct: false },
      { id: "sba-anat-hn-cn7-013-d", text: "Hypoglossal nerve (CN XII); exits via the Hypoglossal Canal", is_correct: false },
      { id: "sba-anat-hn-cn7-013-e", text: "Vagus nerve (CN X); exits via the Foramen Lacerum", is_correct: false },
    ],
  },
  {
    id: "sba-phys-renal-gfr-009",
    stem: "In renal physiology, autoregulation of Glomerular Filtration Rate (GFR) maintains relatively constant renal blood flow between arterial pressures of 80 to 180 mmHg. Tubuloglomerular feedback is mediated by the juxtaglomerular apparatus. Which specialized sensor cells within the wall of the thick ascending limb/early distal convoluted tubule detect changes in tubular fluid sodium chloride (NaCl) delivery?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Physiology",
    section: "Renal Physiology",
    programme: "both",
    explanation: "The Macula Densa consists of specialized columnar epithelial cells in the thick ascending limb of the loop of Henle / early distal tubule that abut the afferent and efferent arterioles. When GFR rises, increased luminal delivery of NaCl is sensed by macula densa NKCC2 cotransporters, causing ATP/adenosine release which constricts the adjacent afferent arteriole, restoring GFR back to normal (tubuloglomerular feedback).",
    reference: "Guyton and Hall Textbook of Medical Physiology, 14th Ed. (Chapter 27: Glomerular Filtration, Renal Blood Flow)",
    options: [
      { id: "sba-phys-renal-gfr-009-a", text: "Macula Densa cells", is_correct: true },
      { id: "sba-phys-renal-gfr-009-b", text: "Granular juxtaglomerular cells", is_correct: false },
      { id: "sba-phys-renal-gfr-009-c", text: "Extraglomerular mesangial (Lacis) cells", is_correct: false },
      { id: "sba-phys-renal-gfr-009-d", text: "Intercalated type A cells", is_correct: false },
      { id: "sba-phys-renal-gfr-009-e", text: "Podocyte slit diaphragms", is_correct: false },
    ],
  },
  {
    id: "sba-phys-resp-o2diss-010",
    stem: "During strenuous aerobic exercise, active skeletal muscle undergoes increased metabolic rate resulting in local tissue acidosis, hypercapnia (raised pCO2), hyperthermia, and accumulation of 2,3-bisphosphoglycerate (2,3-BPG). How do these changes affect the haemoglobin-oxygen dissociation curve and tissue oxygen unloading (the Bohr effect)?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Physiology",
    section: "Respiratory Physiology",
    programme: "both",
    explanation: "Increased hydrogen ions (low pH), increased pCO2, elevated temperature, and increased 2,3-BPG all stabilize the deoxygenated, low-affinity T (tense) state of haemoglobin, shifting the oxygen-haemoglobin dissociation curve to the RIGHT (increased P50). This rightward shift (the Bohr effect) decreases haemoglobin's affinity for oxygen, promoting rapid and efficient unloading of O2 to actively metabolizing skeletal muscle tissues.",
    reference: "Ganong's Review of Medical Physiology, 26th Ed. (Chapter 35: Gas Transport & pH in the Lung)",
    options: [
      { id: "sba-phys-resp-o2diss-010-a", text: "Shifts curve to the RIGHT, decreasing O2 affinity and facilitating O2 release to active tissues", is_correct: true },
      { id: "sba-phys-resp-o2diss-010-b", text: "Shifts curve to the LEFT, increasing O2 affinity and preventing O2 offloading", is_correct: false },
      { id: "sba-phys-resp-o2diss-010-c", text: "Transforms the sigmoidal curve into a hyperbolic non-cooperative curve", is_correct: false },
      { id: "sba-phys-resp-o2diss-010-d", text: "Abolishes the P50 without altering arterial oxygen saturation", is_correct: false },
      { id: "sba-phys-resp-o2diss-010-e", text: "Prevents cooperativity between alpha and beta globin chains", is_correct: false },
    ],
  },
  {
    id: "sba-phys-cv-baro-011",
    stem: "A soldier standing at attention on a hot parade ground suddenly suffers acute hypovolaemia following blood loss. In response to the fall in systemic arterial blood pressure, which primary reflex mechanism is initiated by the carotid sinus and aortic arch baroreceptors?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Physiology",
    section: "Cardiovascular Physiology",
    programme: "both",
    explanation: "Carotid sinus baroreceptors (innervated by CN IX) and aortic arch baroreceptors (CN X) fire continuously at baseline. A sudden decrease in mean arterial pressure decreases stretch on the arterial walls, resulting in a DECREASE in afferent baroreceptor nerve firing to the nucleus tractus solitarius (NTS). This disinhibits the rostral ventrolateral medulla, causing increased sympathetic outflow (tachycardia, positive inotropy, arteriolar vasoconstriction, venoconstriction) and decreased vagal parasympathetic tone to restore blood pressure.",
    reference: "Guyton and Hall Textbook of Medical Physiology, 14th Ed. (Chapter 18: Nervous Regulation of the Circulation)",
    options: [
      { id: "sba-phys-cv-baro-011-a", text: "Decreased baroreceptor firing, triggering increased sympathetic and decreased parasympathetic outflow", is_correct: true },
      { id: "sba-phys-cv-baro-011-b", text: "Increased baroreceptor firing, causing profound vagal bradycardia and splanchnic vasodilation", is_correct: false },
      { id: "sba-phys-cv-baro-011-c", text: "Direct stimulation of atrial natriuretic peptide (ANP) release from cardiac myocytes", is_correct: false },
      { id: "sba-phys-cv-baro-011-d", text: "Inhibition of the renin-angiotensin-aldosterone axis by medullary centres", is_correct: false },
      { id: "sba-phys-cv-baro-011-e", text: "Vasomotor centre depression leading to reduced peripheral vascular resistance", is_correct: false },
    ],
  },
  {
    id: "sba-phys-endo-pth-012",
    stem: "A 42-year-old woman develops tingling around her mouth (circumoral paraesthesia) and carpopedal spasm (Trousseau's sign) 24 hours after an accidental total excision of her parathyroid glands during thyroidectomy. What is the fundamental hormonal action of Parathyroid Hormone (PTH) on renal calcium and phosphate handling?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Physiology",
    section: "Endocrine Physiology",
    programme: "both",
    explanation: "Parathyroid Hormone (PTH) is the primary regulator of serum calcium. In the kidneys, PTH increases calcium reabsorption in the distal convoluted tubule and INHIBITS phosphate reabsorption in the proximal convoluted tubule (by promoting endocytosis of NaPi-IIa cotransporters), leading to a phosphaturic effect. Additionally, PTH stimulates renal 1-alpha-hydroxylase to convert 25-hydroxyvitamin D into active 1,25-dihydroxyvitamin D (calcitriol).",
    reference: "Ganong's Review of Medical Physiology, 26th Ed. (Chapter 21: Hormonal Control of Calcium & Phosphate Metabolism)",
    options: [
      { id: "sba-phys-endo-pth-012-a", text: "Increases renal distal tubular calcium reabsorption and increases renal phosphate excretion (phosphaturia)", is_correct: true },
      { id: "sba-phys-endo-pth-012-b", text: "Decreases renal calcium reabsorption and increases renal phosphate retention", is_correct: false },
      { id: "sba-phys-endo-pth-012-c", text: "Inhibits renal 1-alpha-hydroxylase conversion of Vitamin D", is_correct: false },
      { id: "sba-phys-endo-pth-012-d", text: "Decreases osteoclast bone resorption by stimulating osteoprotegerin", is_correct: false },
      { id: "sba-phys-endo-pth-012-e", text: "Promotes intestinal calcium excretion and renal bicarbonate retention", is_correct: false },
    ],
  },
  {
    id: "sba-path-cell-necrosis-004",
    stem: "A 65-year-old male with a history of hypertension suffers an acute cerebral infarction resulting from a thromboembolic middle cerebral artery occlusion. Two weeks later, autopsy examination reveals a softened, cystic, fluid-filled cavity within the cerebral cortex where brain parenchyma has completely dissolved. Which pattern of tissue necrosis is characteristically seen in hypoxic death of central nervous system tissue?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Histopathology",
    section: "Cell Injury & Death",
    programme: "both",
    explanation: "Liquefactive necrosis characteristically occurs in hypoxic/ischaemic death of tissues within the central nervous system (brain and spinal cord). Microglial and lysosomal hydrolytic enzymes rapidly digest dead brain parenchyma, transforming the infarcted tissue into a viscous liquid mass that resolves as a cystic cavity. In contrast, ischaemia in solid organs (heart, kidney, spleen) yields coagulative necrosis.",
    reference: "Robbins & Cotran Pathologic Basis of Disease, 10th Ed. (Chapter 2: Cellular Responses to Stress and Toxic Insults)",
    options: [
      { id: "sba-path-cell-necrosis-004-a", text: "Liquefactive necrosis", is_correct: true },
      { id: "sba-path-cell-necrosis-004-b", text: "Coagulative necrosis", is_correct: false },
      { id: "sba-path-cell-necrosis-004-c", text: "Caseous necrosis", is_correct: false },
      { id: "sba-path-cell-necrosis-004-d", text: "Fat necrosis", is_correct: false },
      { id: "sba-path-cell-necrosis-004-e", text: "Fibrinoid necrosis", is_correct: false },
    ],
  },
  {
    id: "sba-path-infl-gran-005",
    stem: "A 34-year-old immigrant presents with chronic cough, night sweats, haemoptysis, and weight loss. A lung biopsy reveals areas of chronic inflammation composed of central amorphous granular eosinophilic debris (caseation) surrounded by activated epithelioid histiocytes, Langhans multinucleated giant cells with nuclei arranged in a horseshoe pattern, and a peripheral rim of lymphocytes. What type of chronic inflammatory response is this?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Histopathology",
    section: "Inflammation",
    programme: "both",
    explanation: "Caseating granulomatous inflammation is the hallmark pathological manifestation of Mycobacterium tuberculosis infection. Granulomas form when cellular immunity (CD4+ T-helper 1 lymphocytes) secretes interferon-gamma, activating macrophages into epithelioid histiocytes and Langhans giant cells (horseshoe-shaped peripheral nuclei) to wall off non-digestible mycobacterial antigens.",
    reference: "Robbins & Cotran Pathologic Basis of Disease, 10th Ed. (Chapter 3: Inflammation and Repair)",
    options: [
      { id: "sba-path-infl-gran-005-a", text: "Caseating granulomatous inflammation (tuberculous granuloma)", is_correct: true },
      { id: "sba-path-infl-gran-005-b", text: "Acute suppurative bronchopneumonia with abscess formation", is_correct: false },
      { id: "sba-path-infl-gran-005-c", text: "Non-caseating sarcoid granulomatosis without necrosis", is_correct: false },
      { id: "sba-path-infl-gran-005-d", text: "Foreign body reaction to exogenous inhaled dust particles", is_correct: false },
      { id: "sba-path-infl-gran-005-e", text: "Diffuse alveolar interstitial fibrosis with honeycombing", is_correct: false },
    ],
  },
  {
    id: "sba-path-neo-p53-006",
    stem: "In molecular oncology, TP53 is known as the 'guardian of the genome'. Following ultraviolet light or ionizing radiation-induced DNA double-strand breaks, what is the primary biochemical role of activated p53 in preventing neoplastic transformation?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Histopathology",
    section: "Neoplasia",
    programme: "both",
    explanation: "p53 senses DNA damage. When DNA damage occurs, p53 transactivates p21 (a cyclin-dependent kinase inhibitor) to arrest the cell cycle at the G1/S checkpoint to permit DNA repair. If DNA damage is beyond repair, p53 upregulates pro-apoptotic genes (such as BAX and PUMA), triggering mitochondrial outer membrane permeabilization, cytochrome c release, and apoptosis. Loss of both TP53 alleles is observed in >50% of human malignancies.",
    reference: "Robbins & Cotran Pathologic Basis of Disease, 10th Ed. (Chapter 7: Diseases of the Immune System / Neoplasia)",
    options: [
      { id: "sba-path-neo-p53-006-a", text: "Arrests cell cycle at G1/S via p21 induction to permit repair, or triggers apoptosis via BAX if damage is irreparable", is_correct: true },
      { id: "sba-path-neo-p53-006-b", text: "Directly phosphorylates retinoblastoma (Rb) protein to release E2F transcription factor", is_correct: false },
      { id: "sba-path-neo-p53-006-c", text: "Stimulates telomerase reverse transcriptase to lengthen telomeric ends", is_correct: false },
      { id: "sba-path-neo-p53-006-d", text: "Promotes vascular endothelial growth factor (VEGF) secretion for tumour angiogenesis", is_correct: false },
      { id: "sba-path-neo-p53-006-e", text: "Inactivates caspases 3 and 9 to enhance cellular survival in hypoxia", is_correct: false },
    ],
  },
  {
    id: "sba-histo-epith-resp-004",
    stem: "A microscopic section taken from the normal human trachea reveals a single layer of cells that all rest on the basement membrane, although their nuclei lie at different levels, giving the false impression of stratification. The apical surface displays numerous motile cilia interspersed with mucus-secreting goblet cells. What is this histological epithelium classified as?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Histology",
    section: "Epithelium",
    programme: "both",
    explanation: "The conducting airway from the nasal cavity through the trachea and bronchi is lined by 'respiratory epithelium', classified histologically as Pseudostratified Ciliated Columnar Epithelium with Goblet Cells. While nuclei appear stratified across different layers, electron microscopy demonstrates that every single cell makes contact with the basement membrane.",
    reference: "Junqueira's Basic Histology: Text and Atlas, 15th Ed. (Chapter 4: Epithelial Tissue)",
    options: [
      { id: "sba-histo-epith-resp-004-a", text: "Pseudostratified ciliated columnar epithelium", is_correct: true },
      { id: "sba-histo-epith-resp-004-b", text: "Simple columnar epithelium with microvilli", is_correct: false },
      { id: "sba-histo-epith-resp-004-c", text: "Stratified squamous non-keratinized epithelium", is_correct: false },
      { id: "sba-histo-epith-resp-004-d", text: "Transitional epithelium (urothelium)", is_correct: false },
      { id: "sba-histo-epith-resp-004-e", text: "Simple cuboidal ciliated epithelium", is_correct: false },
    ],
  },
  {
    id: "sba-histo-urinary-uro-005",
    stem: "Histological evaluation of the urinary bladder mucosal lining reveals specialized dome-shaped superficial 'umbrella cells' with specialized rigid plaques in their apical plasma membrane capable of accommodating substantial changes in luminal volume during bladder filling. What type of epithelium lines the renal pelvis, ureters, and urinary bladder?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Histology",
    section: "Urinary Histology",
    programme: "both",
    explanation: "Transitional epithelium (also termed Urothelium) is unique to the conducting urinary passages (calyces, renal pelvis, ureter, bladder, and proximal urethra). It is characterized by multi-layered stratified cells topped by large umbrella cells that flatten and slide over one another during bladder distension while forming an impermeable barrier to hypertonic, acidic urine.",
    reference: "Junqueira's Basic Histology: Text and Atlas, 15th Ed. (Chapter 19: The Urinary System)",
    options: [
      { id: "sba-histo-urinary-uro-005-a", text: "Transitional epithelium (urothelium)", is_correct: true },
      { id: "sba-histo-urinary-uro-005-b", text: "Simple squamous endothelium", is_correct: false },
      { id: "sba-histo-urinary-uro-005-c", text: "Stratified squamous keratinized epithelium", is_correct: false },
      { id: "sba-histo-urinary-uro-005-d", text: "Pseudostratified non-ciliated columnar epithelium", is_correct: false },
      { id: "sba-histo-urinary-uro-005-e", text: "Simple columnar brush-border epithelium", is_correct: false },
    ],
  },
  {
    id: "sba-embryo-cns-ntd-004",
    stem: "A neonate is born with a fluid-filled cystic sac protruding through a posterior vertebral defect in the lumbosacral region containing both the meninges and spinal cord elements (myelomeningocele). Neural tube closure normally completes by the end of which week of human embryonic development, and which maternal periconceptional supplement prevents up to 70% of these defects?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Embryology",
    section: "CNS Development",
    programme: "both",
    explanation: "Neurulation begins in the 3rd week and neural tube closure is completed during the 4th week of embryonic development (anterior neuropore closes around day 25; posterior neuropore closes around day 27-28). Periconceptional maternal supplementation with Folic Acid (400 mcg daily for low risk, 4-5 mg daily for high risk) prior to conception and through the first trimester reduces neural tube defects (anencephaly, spina bifida) by up to 70%.",
    reference: "Langman's Medical Embryology, 14th Ed. (Chapter 18: Central Nervous System)",
    options: [
      { id: "sba-embryo-cns-ntd-004-a", text: "4th embryonic week; Folic acid (folate) supplementation", is_correct: true },
      { id: "sba-embryo-cns-ntd-004-b", text: "8th embryonic week; Vitamin C supplementation", is_correct: false },
      { id: "sba-embryo-cns-ntd-004-c", text: "12th embryonic week; Vitamin E supplementation", is_correct: false },
      { id: "sba-embryo-cns-ntd-004-d", text: "2nd embryonic week; Calcium carbonate supplementation", is_correct: false },
      { id: "sba-embryo-cns-ntd-004-e", text: "16th embryonic week; Iron sulfate supplementation", is_correct: false },
    ],
  },
  {
    id: "sba-embryo-cv-arch-005",
    stem: "During cardiovascular embryogenesis, the aortic arches undergo substantial remodeling. From which embryonic aortic arch does the adult definitive arch of the aorta (on the left) and the proximal segment of the right subclavian artery originate?",
    question_type: "sba",
    difficulty: "medium",
    subject: "Embryology",
    section: "Cardiovascular Development",
    programme: "both",
    explanation: "The fourth (4th) aortic arch develops into the definitive arch of the aorta on the left (between the left common carotid and left subclavian arteries) and the proximal part of the right subclavian artery on the right. In contrast, the 3rd arch forms the common and internal carotid arteries, and the 6th arch gives rise to the pulmonary arteries and the ductus arteriosus (on the left).",
    reference: "Langman's Medical Embryology, 14th Ed. (Chapter 13: Cardiovascular System)",
    options: [
      { id: "sba-embryo-cv-arch-005-a", text: "Fourth (4th) aortic arch", is_correct: true },
      { id: "sba-embryo-cv-arch-005-b", text: "First (1st) aortic arch", is_correct: false },
      { id: "sba-embryo-cv-arch-005-c", text: "Third (3rd) aortic arch", is_correct: false },
      { id: "sba-embryo-cv-arch-005-d", text: "Sixth (6th) aortic arch", is_correct: false },
      { id: "sba-embryo-cv-arch-005-e", text: "Second (2nd) aortic arch", is_correct: false },
    ],
  },
  {
    id: "sba-psych-mood-mdd-003",
    stem: "A 38-year-old accountant presents with a 4-week history of persistent low mood, pervasive loss of pleasure in all activities (anhedonia), early morning awakening at 3:00 AM, fatigue, poor concentration, feelings of worthlessness, and a 6 kg unintentional weight loss. He denies hallucinations or manic episodes. According to DSM-5 criteria, what is the diagnosis?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Psychiatry",
    section: "Mood Disorders",
    programme: "mbchb",
    explanation: "Major Depressive Disorder (MDD) according to DSM-5 requires at least 5 of 9 symptoms (SIGECAPS: Sleep disturbance, Interest loss/anhedonia, Guilt/worthlessness, Energy loss, Concentration impairment, Appetite/weight change, Psychomotor changes, Suicidal ideation) persisting for >=2 weeks, with at least one symptom being depressed mood or anhedonia.",
    reference: "DSM-5-TR / Kaplan & Sadock's Synopsis of Psychiatry, 12th Ed.",
    options: [
      { id: "sba-psych-mood-mdd-003-a", text: "Major Depressive Disorder (MDD)", is_correct: true },
      { id: "sba-psych-mood-mdd-003-b", text: "Bipolar I Disorder in manic phase", is_correct: false },
      { id: "sba-psych-mood-mdd-003-c", text: "Persistent Depressive Disorder (Dysthymia)", is_correct: false },
      { id: "sba-psych-mood-mdd-003-d", text: "Generalized Anxiety Disorder", is_correct: false },
      { id: "sba-psych-mood-mdd-003-e", text: "Cyclothymic Disorder", is_correct: false },
    ],
  },
  {
    id: "sba-derm-tumour-melanoma-002",
    stem: "A 52-year-old fair-skinned male presents with an evolving pigmented lesion on his upper back. Examination reveals a 9 mm asymmetric macule with irregular, notched borders, variegation of colour (shades of dark brown, black, and blue-grey), and a history of recent rapid enlargement. Which clinical rule guides the evaluation of suspicious pigmented cutaneous lesions for malignant melanoma?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Dermatology",
    section: "Skin Tumours",
    programme: "mbchb",
    explanation: "The ABCDE rule is the gold-standard bedside screening tool for malignant melanoma: Asymmetry, Border irregularity (notched or scalloped), Colour variation (multiple shades), Diameter >6 mm, and Evolution/Enlargement over time. Suspicious lesions require complete full-thickness excisional biopsy with a 2 mm margin rather than shave or incisional biopsy.",
    reference: "Rook's Textbook of Dermatology, 9th Ed. (Chapter 138: Melanocytic Tumours)",
    options: [
      { id: "sba-derm-tumour-melanoma-002-a", text: "ABCDE criteria: Asymmetry, Border irregularity, Colour variegation, Diameter >6 mm, Evolution", is_correct: true },
      { id: "sba-derm-tumour-melanoma-002-b", text: "Glasgow Coma Scale", is_correct: false },
      { id: "sba-derm-tumour-melanoma-002-c", text: "PASI (Psoriasis Area and Severity Index)", is_correct: false },
      { id: "sba-derm-tumour-melanoma-002-d", text: "SCORAD (Scoring Atopic Dermatitis)", is_correct: false },
      { id: "sba-derm-tumour-melanoma-002-e", text: "Breslow depth staging alone before biopsy", is_correct: false },
    ],
  },
  {
    id: "sba-comm-epi-screen-003",
    stem: "In epidemiological screening for an infectious disease in a population, which parameter measures the ability of a screening test to correctly identify those WHO TRULY HAVE the disease (the true positive rate)?",
    question_type: "sba",
    difficulty: "easy",
    subject: "Community Medicine",
    section: "Epidemiology",
    programme: "both",
    explanation: "Sensitivity is the proportion of truly diseased individuals who test positive [True Positives / (True Positives + False Negatives)]. A highly sensitive test (SnNOut) rarely misses diseased individuals, making it ideal for screening rules-out. Specificity is the proportion of disease-free individuals who test negative [True Negatives / (True Negatives + False Positives)] (SpPIn). Positive Predictive Value (PPV) depends on population disease prevalence.",
    reference: "Park's Textbook of Preventive and Social Medicine, 26th Ed. (Chapter 3: Principles of Epidemiology)",
    options: [
      { id: "sba-comm-epi-screen-003-a", text: "Sensitivity", is_correct: true },
      { id: "sba-comm-epi-screen-003-b", text: "Specificity", is_correct: false },
      { id: "sba-comm-epi-screen-003-c", text: "Positive Predictive Value", is_correct: false },
      { id: "sba-comm-epi-screen-003-d", text: "Negative Predictive Value", is_correct: false },
      { id: "sba-comm-epi-screen-003-e", text: "Likelihood Ratio Negative", is_correct: false },
    ],
  },
]

// ─── Course Catalogue ─────────────────────────────────────────────────────────

export const MCQ_QUESTION_BANK: MCQQuestion[] = [
  ...SURGERY_QUESTIONS,
  ...INTERNAL_MEDICINE_QUESTIONS,
  ...PAEDIATRICS_QUESTIONS,
  ...OBSTETRICS_GYNAECOLOGY_QUESTIONS,
  ...PHARMACOLOGY_QUESTIONS,
  ...ANATOMY_QUESTIONS,
  ...PHYSIOLOGY_QUESTIONS,
  ...HISTOLOGY_QUESTIONS,
  ...EMBRYOLOGY_QUESTIONS,
  ...HISTOPATHOLOGY_QUESTIONS,
  ...COMMUNITY_MEDICINE_QUESTIONS,
  ...PSYCHIATRY_QUESTIONS,
  ...DERMATOLOGY_QUESTIONS,
  ...ORIGINAL_INLINE_MCQ_BANK,
]

export const ALL_QUESTIONS: MCQQuestion[] = MCQ_QUESTION_BANK

export const MCQ_COURSES: MCQCourse[] = [
  {
    id: "internal-medicine",
    name: "Internal Medicine",
    icon: "Stethoscope",
    textbook: "Macleod's Clinical Examination",
    programme: "mbchb",
    sections: [
      { id: "cardiovascular", name: "Cardiovascular", questionCount: 850 },
      { id: "respiratory", name: "Respiratory", questionCount: 780 },
      { id: "gastroenterology", name: "Gastroenterology", questionCount: 720 },
      { id: "nephrology", name: "Nephrology", questionCount: 650 },
      { id: "endocrinology", name: "Endocrinology", questionCount: 700 },
      { id: "haematology", name: "Haematology", questionCount: 580 },
      { id: "neurology", name: "Neurology", questionCount: 690 },
      { id: "rheumatology", name: "Rheumatology", questionCount: 480 },
      { id: "infectious-disease", name: "Infectious Disease", questionCount: 760 },
      { id: "oncology", name: "Oncology", questionCount: 420 },
    ],
  },
  {
    id: "paediatrics",
    name: "Paediatrics",
    icon: "Baby",
    textbook: "Coovadia's Paediatrics and Child Health",
    programme: "mbchb",
    sections: [
      { id: "neonatology", name: "Neonatology", questionCount: 820 },
      { id: "nutrition-growth", name: "Nutrition & Growth", questionCount: 640 },
      { id: "respiratory-paeds", name: "Respiratory Paediatrics", questionCount: 710 },
      { id: "infectious-diseases", name: "Infectious Diseases", questionCount: 890 },
      { id: "neurodevelopment", name: "Neurodevelopment", questionCount: 530 },
      { id: "cardiovascular-paeds", name: "Cardiovascular Paediatrics", questionCount: 580 },
      { id: "haematology-paeds", name: "Haematology", questionCount: 480 },
      { id: "endocrinology-paeds", name: "Endocrinology", questionCount: 450 },
    ],
  },
  {
    id: "surgery",
    name: "Surgery",
    icon: "Scissors",
    textbook: "Bailey & Love's Short Practice of Surgery",
    programme: "mbchb",
    sections: [
      { id: "general-surgery", name: "General Surgery Principles", questionCount: 760 },
      { id: "upper-gi", name: "Upper GI Surgery", questionCount: 640 },
      { id: "lower-gi", name: "Lower GI Surgery", questionCount: 680 },
      { id: "hepatobiliary", name: "Hepatobiliary Surgery", questionCount: 580 },
      { id: "breast-surgery", name: "Breast Surgery", questionCount: 420 },
      { id: "vascular", name: "Vascular Surgery", questionCount: 520 },
      { id: "orthopaedics", name: "Orthopaedics", questionCount: 740 },
      { id: "urology", name: "Urology", questionCount: 560 },
    ],
  },
  {
    id: "obstetrics-gynaecology",
    name: "Obstetrics & Gynaecology",
    icon: "Heart",
    textbook: "WHO Guidelines",
    programme: "mbchb",
    sections: [
      { id: "normal-obstetrics", name: "Normal Obstetrics", questionCount: 720 },
      { id: "antenatal-care", name: "Antenatal Care", questionCount: 640 },
      { id: "labour-delivery", name: "Labour & Delivery", questionCount: 680 },
      { id: "obstetric-complications", name: "Obstetric Complications", questionCount: 760 },
      { id: "gynaecology", name: "Gynaecology", questionCount: 580 },
      { id: "family-planning", name: "Family Planning", questionCount: 420 },
      { id: "oncological-gynae", name: "Oncological Gynaecology", questionCount: 380 },
    ],
  },
  {
    id: "pharmacology",
    name: "Pharmacology",
    icon: "Pill",
    textbook: "Katzung Basic & Clinical Pharmacology",
    programme: "both",
    sections: [
      { id: "general-pharmacology", name: "General Pharmacology", questionCount: 580 },
      { id: "autonomic", name: "Autonomic Pharmacology", questionCount: 640 },
      { id: "cardiovascular-drugs", name: "Cardiovascular Drugs", questionCount: 720 },
      { id: "antimicrobials", name: "Antimicrobials", questionCount: 860 },
      { id: "cns-pharmacology", name: "CNS Pharmacology", questionCount: 680 },
      { id: "anti-inflammatory", name: "Anti-inflammatory Drugs", questionCount: 520 },
    ],
  },
  {
    id: "anatomy",
    name: "Anatomy",
    icon: "Bone",
    textbook: "Snell's Clinical Anatomy",
    programme: "both",
    sections: [
      { id: "upper-limb", name: "Upper Limb", questionCount: 820 },
      { id: "lower-limb", name: "Lower Limb", questionCount: 780 },
      { id: "head-neck", name: "Head & Neck", questionCount: 920 },
      { id: "thorax", name: "Thorax", questionCount: 680 },
      { id: "abdomen-pelvis", name: "Abdomen & Pelvis", questionCount: 760 },
      { id: "neuroanatomy", name: "Neuroanatomy", questionCount: 840 },
      { id: "back-vertebral", name: "Back & Vertebral Column", questionCount: 520 },
    ],
  },
  {
    id: "physiology",
    name: "Physiology",
    icon: "Activity",
    textbook: "Ganong's Review of Medical Physiology",
    programme: "both",
    sections: [
      { id: "cardiovascular-physiology", name: "Cardiovascular Physiology", questionCount: 920 },
      { id: "respiratory-physiology", name: "Respiratory Physiology", questionCount: 840 },
      { id: "renal-physiology", name: "Renal Physiology", questionCount: 780 },
      { id: "gi-physiology", name: "Gastrointestinal Physiology", questionCount: 680 },
      { id: "neurophysiology", name: "Neurophysiology", questionCount: 860 },
      { id: "endocrine-physiology", name: "Endocrine Physiology", questionCount: 740 },
      { id: "cell-physiology", name: "Cell Physiology", questionCount: 580 },
      { id: "blood-immunology", name: "Blood & Immunology", questionCount: 620 },
      { id: "reproductive-physiology", name: "Reproductive Physiology", questionCount: 540 },
    ],
  },
  {
    id: "histology",
    name: "Histology",
    icon: "Microscope",
    textbook: "Junqueira's Basic Histology",
    programme: "both",
    sections: [
      { id: "epithelium", name: "Epithelium", questionCount: 580 },
      { id: "connective-tissue", name: "Connective Tissue", questionCount: 620 },
      { id: "muscle-tissue", name: "Muscle Tissue", questionCount: 540 },
      { id: "nervous-tissue", name: "Nervous Tissue", questionCount: 680 },
      { id: "gi-histo", name: "GI Histology", questionCount: 540 },
      { id: "urinary-histo", name: "Urinary Histology", questionCount: 420 },
    ],
  },
  {
    id: "embryology",
    name: "Embryology",
    icon: "Layers",
    textbook: "Langman's Medical Embryology",
    programme: "both",
    sections: [
      { id: "gametogenesis", name: "Gametogenesis", questionCount: 420 },
      { id: "fertilisation", name: "Fertilisation & Cleavage", questionCount: 480 },
      { id: "cardiovascular-dev", name: "Cardiovascular Development", questionCount: 640 },
      { id: "cns-dev", name: "CNS Development", questionCount: 580 },
      { id: "urogenital-dev", name: "Urogenital Development", questionCount: 520 },
      { id: "limb-dev", name: "Limb Development", questionCount: 380 },
    ],
  },
  {
    id: "histopathology",
    name: "Histopathology",
    icon: "FlaskConical",
    textbook: "Robbins Basic Pathology",
    programme: "both",
    sections: [
      { id: "cell-injury", name: "Cell Injury & Death", questionCount: 720 },
      { id: "inflammation", name: "Inflammation", questionCount: 680 },
      { id: "neoplasia", name: "Neoplasia", questionCount: 840 },
      { id: "vascular-path", name: "Vascular Pathology", questionCount: 580 },
      { id: "cardiac-path", name: "Cardiac Pathology", questionCount: 620 },
      { id: "gi-path", name: "GI Pathology", questionCount: 660 },
      { id: "liver-path", name: "Liver Pathology", questionCount: 580 },
      { id: "renal-path", name: "Renal Pathology", questionCount: 520 },
    ],
  },
  {
    id: "community-medicine",
    name: "Community Medicine",
    icon: "Users",
    textbook: "WHO Guidelines",
    programme: "both",
    sections: [
      { id: "epidemiology", name: "Epidemiology", questionCount: 680 },
      { id: "biostatistics", name: "Biostatistics", questionCount: 540 },
      { id: "health-promotion", name: "Health Promotion", questionCount: 420 },
      { id: "communicable-disease", name: "Communicable Disease Control", questionCount: 640 },
      { id: "ncd", name: "Non-communicable Diseases", questionCount: 580 },
      { id: "maternal-child-health", name: "Maternal & Child Health", questionCount: 560 },
    ],
  },
  {
    id: "psychiatry",
    name: "Psychiatry",
    icon: "Brain",
    textbook: "ICD-11 / DSM-5",
    programme: "mbchb",
    sections: [
      { id: "mood-disorders", name: "Mood Disorders", questionCount: 580 },
      { id: "psychotic-disorders", name: "Psychotic Disorders", questionCount: 540 },
      { id: "anxiety-disorders", name: "Anxiety Disorders", questionCount: 520 },
      { id: "substance-use", name: "Substance Use", questionCount: 480 },
      { id: "neurocognitive", name: "Neurocognitive Disorders", questionCount: 440 },
    ],
  },
  {
    id: "dermatology",
    name: "Dermatology",
    icon: "Shield",
    textbook: "Rook's Textbook of Dermatology",
    programme: "mbchb",
    sections: [
      { id: "skin-structure", name: "Skin Structure & Function", questionCount: 420 },
      { id: "inflammatory-dermatoses", name: "Inflammatory Dermatoses", questionCount: 580 },
      { id: "skin-infections", name: "Skin Infections", questionCount: 540 },
      { id: "skin-tumours", name: "Skin Tumours", questionCount: 460 },
      { id: "autoimmune-skin", name: "Autoimmune Conditions", questionCount: 380 },
    ],
  },
]

// ─── Filter Helper ────────────────────────────────────────────────────────────

export function getQuestionsByFilter(params: {
  courseId?: string
  section?: string
  questionType?: QuestionType
  difficulty?: "easy" | "medium" | "hard" | "mixed"
  programme?: "mbchb" | "bds" | "both"
  count?: number
}): MCQQuestion[] {
  const { courseId, section, questionType, difficulty, programme, count = 20 } = params

  const courseSubjectMap: Record<string, string[]> = {
    "physiology": ["Physiology"],
    "anatomy": ["Anatomy"],
    "histology": ["Histology"],
    "embryology": ["Embryology"],
    "histopathology": ["Histopathology", "Pathology"],
    "internal-medicine": ["Internal Medicine", "Medicine"],
    "surgery": ["Surgery"],
    "paediatrics": ["Paediatrics", "Pediatrics"],
    "obstetrics-gynaecology": ["Obstetrics & Gynaecology", "Obstetrics and Gynaecology", "O&G"],
    "pharmacology": ["Pharmacology"],
    "community-medicine": ["Community Medicine", "Public Health"],
    "psychiatry": ["Psychiatry"],
    "dermatology": ["Dermatology"],
  }

  const course = courseId ? MCQ_COURSES.find(c => c.id === courseId) : null
  const targetSubjects = courseId ? (courseSubjectMap[courseId] || [courseId]) : []

  // A section can arrive as a bank section id, or as a slug of the real section
  // name (the Question Bank UI now lists sections straight from the data).
  const slugify = (s: string) =>
    s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
  const matchesSection = (qSection: string) => {
    if (!section) return true
    const declared = course?.sections.find(s => s.id === section)?.name
    return qSection === declared || slugify(qSection) === section
  }

  // Match subject helper
  const matchesCourseSubject = (qSubject: string) => {
    if (targetSubjects.length === 0) return true
    const cleanQ = qSubject.toLowerCase().trim()
    return targetSubjects.some(ts => cleanQ.includes(ts.toLowerCase()) || ts.toLowerCase().includes(cleanQ))
  }

  const matchesProgramme = (qProgramme: string) =>
    !(programme && programme !== "both" && qProgramme !== "both" && qProgramme !== programme)

  // 1. Strict match with every filter applied
  let pool = MCQ_QUESTION_BANK.filter(q => {
    if (!matchesProgramme(q.programme)) return false
    if (courseId && !matchesCourseSubject(q.subject)) return false
    if (!matchesSection(q.section)) return false
    if (questionType && q.question_type !== questionType) return false
    if (difficulty && difficulty !== "mixed" && q.difficulty !== difficulty) return false
    return true
  })

  // 2. If the exact combination is empty, relax difficulty and type only.
  // The chosen course AND section are never silently widened, and questions from
  // other subjects are never used (strict subject quarantine).
  if (pool.length === 0 && courseId) {
    pool = MCQ_QUESTION_BANK.filter(q =>
      matchesProgramme(q.programme) && matchesCourseSubject(q.subject) && matchesSection(q.section)
    )
  }

  // General mixed mode: no course was requested at all
  if (pool.length === 0 && !courseId) {
    pool = [...MCQ_QUESTION_BANK]
  }

  // Unbiased Fisher-Yates shuffle (Array.sort with a random comparator is biased)
  const shuffle = <T,>(arr: T[]): T[] => {
    const a = [...arr]
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a
  }

  // Randomise answer order for single-best-answer items so the correct option
  // is not tied to a fixed position.
  return shuffle(pool).slice(0, count).map(q =>
    q.question_type === "sba" ? { ...q, options: shuffle(q.options) } : q
  )
}
