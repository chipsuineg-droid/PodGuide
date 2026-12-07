import type { MCQQuestion } from "../mcq-bank"

export const DERMATOLOGY_QUESTIONS: MCQQuestion[] = [
  {
    "id": "derm-sba-001",
    "stem": "What are the five distinct histological layers of the epidermis in thick skin, arranged from deep to superficial?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "The five layers of thick skin (deep to superficial) are: 1) Basale (stem cells/mitosis); 2) Spinosum (desmosomal spines); 3) Granulosum (keratohyalin granules); 4) Lucidum (clear, only in thick skin); 5) Corneum (anucleate cornified squames).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-001-e",
        "text": "Stratum spinosum, stratum basale, stratum lucidum, and stratum keratinum",
        "is_correct": false
      },
      {
        "id": "derm-sba-001-a",
        "text": "Stratum basale, stratum spinosum, stratum granulosum, stratum lucidum, and stratum corneum",
        "is_correct": true
      },
      {
        "id": "derm-sba-001-b",
        "text": "Stratum corneum, stratum lucidum, stratum granulosum, stratum spinosum, and stratum basale",
        "is_correct": false
      },
      {
        "id": "derm-sba-001-c",
        "text": "Stratum germinativum, stratum reticulare, stratum papillare, and stratum corneum",
        "is_correct": false
      },
      {
        "id": "derm-sba-001-d",
        "text": "Epidermis, papillary dermis, reticular dermis, hypodermis, and subcutis",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-002",
    "stem": "What is the primary function of keratohyalin granules present within keratinocytes of the stratum granulosum?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "Keratohyalin granules contain profilaggrin, loricrin, and involucrin. Filaggrin aggregates keratin filaments to form the cornified cell envelope. Mutations in filaggrin (FLG) cause ichthyosis vulgaris and predispose to atopic dermatitis.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-002-e",
        "text": "Degrade extracellular lipids via lysosomal enzymes inside cellular matrices",
        "is_correct": false
      },
      {
        "id": "derm-sba-002-d",
        "text": "Form specialized desmosomes that anchor keratinocytes tightly to the basement membrane",
        "is_correct": false
      },
      {
        "id": "derm-sba-002-a",
        "text": "Provide profilaggrin to aggregate and cross-link keratin intermediate filaments",
        "is_correct": true
      },
      {
        "id": "derm-sba-002-b",
        "text": "Synthesize melanin pigment from tyrosine under ultraviolet radiation exposure",
        "is_correct": false
      },
      {
        "id": "derm-sba-002-c",
        "text": "Secrete hydrochloric acid onto the skin surface to create protective barriers",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-003",
    "stem": "Lamellar granules extruded by keratinocytes in the upper stratum granulosum serve what vital physiological role?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "Lamellar granules (Odland bodies) contain lipids (ceramides, glycosphingolipids, cholesterol) and lipid-processing enzymes. Exocytosis into the stratum corneum intercellular space establishes the epidermal water barrier.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-003-d",
        "text": "Transport melanin pigment granules directly into the nucleus of adjacent keratinocytes",
        "is_correct": false
      },
      {
        "id": "derm-sba-003-a",
        "text": "Release lipid-rich mixtures into intercellular spaces to form permeability barriers",
        "is_correct": true
      },
      {
        "id": "derm-sba-003-c",
        "text": "Function as specialized sensory receptors for detecting high-frequency mechanical vibration",
        "is_correct": false
      },
      {
        "id": "derm-sba-003-b",
        "text": "Provide structural anchorage between basal keratinocytes and the underlying dermis",
        "is_correct": false
      },
      {
        "id": "derm-sba-003-e",
        "text": "Produce sweat secretion to regulate core body temperature during physical exertion",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-004",
    "stem": "Langerhans cells, the professional antigen-presenting cells of the epidermis, are characterized ultrastructurally by which pathognomonic organelle?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "Langerhans cells (dendritic cells primarily in the stratum spinosum) express CD1a and Langerin (CD207). On electron microscopy, they feature pathognomonic Birbeck granules resembling tennis rackets.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-004-e",
        "text": "Accumulate lipofuscin wear-and-tear pigment granules within cytoplasm",
        "is_correct": false
      },
      {
        "id": "derm-sba-004-a",
        "text": "Contain pentalaminar cytoplasmic organelles known as Birbeck granules",
        "is_correct": true
      },
      {
        "id": "derm-sba-004-d",
        "text": "Form dense-core neurosecretory granules containing typical synaptophysin",
        "is_correct": false
      },
      {
        "id": "derm-sba-004-b",
        "text": "Produce Weibel-Palade bodies containing von Willebrand factor protein",
        "is_correct": false
      },
      {
        "id": "derm-sba-004-c",
        "text": "Synthesize typical melanosomes containing active tyrosinase enzymes",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-005",
    "stem": "Melanocytes synthesize melanin within specialized organelles called melanosomes and transfer them to keratinocytes via which mechanism?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "Melanocytes (derived from neural crest, located in stratum basale) transfer melanosomes via dendritic processes to ~36 surrounding keratinocytes (epidermal-melanin unit), forming a supranuclear melanin cap to protect DNA from UV damage.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-005-b",
        "text": "Holocrine secretion involving the rupture of the entire melanocyte cell",
        "is_correct": false
      },
      {
        "id": "derm-sba-005-e",
        "text": "Transcytosis across the glomerular basement membrane in renal tissue",
        "is_correct": false
      },
      {
        "id": "derm-sba-005-a",
        "text": "Cytocrine secretion involving transfer from dendritic tips to cells",
        "is_correct": true
      },
      {
        "id": "derm-sba-005-d",
        "text": "Passive extracellular leakage into the sebum of the pilosebaceous unit",
        "is_correct": false
      },
      {
        "id": "derm-sba-005-c",
        "text": "Endocrine secretion into the superficial dermal capillary plexus network",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-006",
    "stem": "What is the key enzymatic step in melanin synthesis that is congenitally defective in oculocutaneous albinism type 1?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "OCA1 is an autosomal recessive disorder caused by mutations in the TYR gene encoding Tyrosinase, the rate-limiting copper-containing enzyme that catalyzes the hydroxylation of tyrosine to DOPA, preventing melanin production.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-006-a",
        "text": "Deficiency of the enzyme tyrosinase involved in pigment synthesis",
        "is_correct": true
      },
      {
        "id": "derm-sba-006-b",
        "text": "Deficiency of dopachrome tautomerase within the active melanosome",
        "is_correct": false
      },
      {
        "id": "derm-sba-006-c",
        "text": "Deficiency of hepatic phenylalanine hydroxylase in the liver pathway",
        "is_correct": false
      },
      {
        "id": "derm-sba-006-e",
        "text": "Deficiency of cellular catalase involved in peroxide degradation",
        "is_correct": false
      },
      {
        "id": "derm-sba-006-d",
        "text": "Deficiency of homogentisate 1,2-dioxygenase in tyrosine breakdown",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-007",
    "stem": "What is the primary function of Merkel cells located in the basal layer of the epidermis?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "Merkel cells are specialized neuroendocrine cells in the basal epidermis connected to unmyelinated sensory afferents (Merkel nerve endings), functioning as slowly adapting type I mechanoreceptors that discern fine spatial details.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-007-b",
        "text": "Act as thermoreceptors detecting noxious cold environmental temperatures",
        "is_correct": false
      },
      {
        "id": "derm-sba-007-e",
        "text": "Function as contractile cells pulling hair follicles during cold exposure",
        "is_correct": false
      },
      {
        "id": "derm-sba-007-c",
        "text": "Serve as antigen-presenting cells that initiate allergic contact dermatitis",
        "is_correct": false
      },
      {
        "id": "derm-sba-007-d",
        "text": "Act as secretory cells producing the acid mantle of the skin surface",
        "is_correct": false
      },
      {
        "id": "derm-sba-007-a",
        "text": "Serve as mechanoreceptors mediating high-resolution tactile perception",
        "is_correct": true
      }
    ]
  },
  {
    "id": "derm-sba-008",
    "stem": "What are the two anatomical layers of the human dermis, and what types of connective tissue characterize each?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "The dermis has two layers: 1) Papillary dermis (thin, superficial loose connective tissue forming dermal papillae, rich in capillaries and type III collagen); 2) Reticular dermis (thick, deep dense irregular connective tissue rich in coarse type I collagen and elastic fibres).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-008-a",
        "text": "Papillary dermis with loose tissue and reticular dermis with dense tissue",
        "is_correct": true
      },
      {
        "id": "derm-sba-008-b",
        "text": "Stratum basale consisting of cuboidal cells and spinosum with polyhedrals",
        "is_correct": false
      },
      {
        "id": "derm-sba-008-c",
        "text": "Hypodermis containing adipose tissue and subcutis containing loose fibrous",
        "is_correct": false
      },
      {
        "id": "derm-sba-008-d",
        "text": "Endomysium surrounding individual fibers and epimysium covering muscles",
        "is_correct": false
      },
      {
        "id": "derm-sba-008-e",
        "text": "Lamina lucida containing clear matrix and lamina densa containing collagen",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-009",
    "stem": "How do eccrine sweat glands differ physiologically from apocrine sweat glands?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "Eccrine glands cover almost the entire body (dense on palms/soles), secrete clear hypotonic sweat directly onto the skin surface, are innervated by sympathetic cholinergic fibers, and regulate body temperature. Apocrine glands are restricted to axillae/perineum, open into follicles, and become active at puberty.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-009-a",
        "text": "Eccrine glands are widely distributed and function in body thermoregulation",
        "is_correct": true
      },
      {
        "id": "derm-sba-009-b",
        "text": "Apocrine glands are restricted to hair-bearing areas and produce viscous sweat",
        "is_correct": false
      },
      {
        "id": "derm-sba-009-c",
        "text": "Sebaceous glands secrete pure lipid sebum into the piliary canal lumen",
        "is_correct": false
      },
      {
        "id": "derm-sba-009-e",
        "text": "Sweat glands develop exclusively after puberty under direct hormonal control",
        "is_correct": false
      },
      {
        "id": "derm-sba-009-d",
        "text": "Glands receive autonomic innervation exclusively via sensory somatic afferent nerves",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-010",
    "stem": "What is the primary cellular component found within the hair follicle bulge?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "The hair follicle bulge (located near the insertion of the arrector pili muscle) houses multipotent epithelial stem cells capable of regenerating the cyclic lower follicle, sebaceous glands, and repairing wounded surface epidermis.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-010-a",
        "text": "A reservoir of multipotent epithelial stem cells for tissue regeneration",
        "is_correct": true
      },
      {
        "id": "derm-sba-010-b",
        "text": "A collection of mature melanocytes providing natural pigmentation to hair shafts",
        "is_correct": false
      },
      {
        "id": "derm-sba-010-c",
        "text": "A cluster of pacinian corpuscles detecting mechanical movement of hair fibers",
        "is_correct": false
      },
      {
        "id": "derm-sba-010-e",
        "text": "A specialized vascular plexus filtering the local arterial blood supply networks",
        "is_correct": false
      },
      {
        "id": "derm-sba-010-d",
        "text": "An accumulation of adipocytes providing local mechanical cushioning protection",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-011",
    "stem": "The nail plate is produced primarily by continuous proliferation and keratinization of cells located where?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "The nail plate is a hard keratin structure synthesized continuously by the nail matrix. The distal visible portion of the matrix appears as the white crescent-shaped lunula.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-011-a",
        "text": "Within the germinative epithelium of the proximal nail matrix",
        "is_correct": true
      },
      {
        "id": "derm-sba-011-b",
        "text": "Within the sterile matrix of the underlying nail bed tissue structures",
        "is_correct": false
      },
      {
        "id": "derm-sba-011-c",
        "text": "Within the distal seal region commonly known as the hyponychium",
        "is_correct": false
      },
      {
        "id": "derm-sba-011-d",
        "text": "Within the protective fold of tissue structure known as the eponychium",
        "is_correct": false
      },
      {
        "id": "derm-sba-011-e",
        "text": "Within the lateral folds bordering the growing nail plate margins",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-012",
    "stem": "Which structural protein of the basement membrane zone is targeted by autoantibodies in epidermolysis bullosa acquisita?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "Epidermolysis bullosa acquisita (EBA) is an acquired autoimmune blistering disorder caused by autoantibodies against Type VII collagen, the main component of anchoring fibrils that anchor the basement membrane to dermal collagen.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-012-c",
        "text": "Laminin-332 located within the clear lamina lucida layer",
        "is_correct": false
      },
      {
        "id": "derm-sba-012-b",
        "text": "Type IV collagen located within the dense lamina densa layer",
        "is_correct": false
      },
      {
        "id": "derm-sba-012-e",
        "text": "Desmoglein-1 located within the intercellular desmosome junctions",
        "is_correct": false
      },
      {
        "id": "derm-sba-012-d",
        "text": "Type XVII collagen located within the epidermal hemidesmosomes",
        "is_correct": false
      },
      {
        "id": "derm-sba-012-a",
        "text": "Type VII collagen forming anchoring fibrils in the dermis",
        "is_correct": true
      }
    ]
  },
  {
    "id": "derm-sba-013",
    "stem": "What is the typical transit time required for a keratinocyte to travel from the basal layer to desquamation at the stratum corneum?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "In healthy skin, a keratinocyte takes ~14 days to migrate from the stratum basale to the stratum corneum, and another 14 days to transit through the stratum corneum to desquamation (total ~28 days). In psoriasis, this is accelerated to 3-5 days.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-013-a",
        "text": "Approximately twenty-eight days",
        "is_correct": true
      },
      {
        "id": "derm-sba-013-b",
        "text": "Between twenty-four and forty-eight hours of rapid epidermal cell turnover",
        "is_correct": false
      },
      {
        "id": "derm-sba-013-c",
        "text": "Exactly seven days of standard epidermal cell migration and maturation",
        "is_correct": false
      },
      {
        "id": "derm-sba-013-d",
        "text": "Between sixty and ninety days of prolonged cellular migration processes",
        "is_correct": false
      },
      {
        "id": "derm-sba-013-e",
        "text": "Over six months of slow cellular turnover and terminal differentiation",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-014",
    "stem": "Which cell type in the skin is primarily responsible for the synthesis of cholecalciferol upon exposure to ultraviolet B radiation?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "Keratinocytes in the lower epidermis contain 7-dehydrocholesterol. Exposure to UVB radiation (290-315 nm) photochemically cleaves the B-ring to form pre-vitamin D3, which thermally isomerizes into cholecalciferol (vitamin D3).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-014-a",
        "text": "Keratinocytes residing within the basal and spinous layers",
        "is_correct": true
      },
      {
        "id": "derm-sba-014-d",
        "text": "Epithelial cells located inside the skin sebaceous glands",
        "is_correct": false
      },
      {
        "id": "derm-sba-014-e",
        "text": "Fibroblasts residing within the extracellular dermal matrix",
        "is_correct": false
      },
      {
        "id": "derm-sba-014-c",
        "text": "Langerhans immune cells located inside the dermal tissue",
        "is_correct": false
      },
      {
        "id": "derm-sba-014-b",
        "text": "Melanocytes residing inside the growing hair bulb region",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-015",
    "stem": "Arrector pili muscles are composed of which tissue type and regulated by which nervous system division?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "The arrector pili muscle is a bundle of smooth muscle fibers extending from the papillary dermis to the connective tissue sheath of the hair follicle. Sympathetic noradrenergic stimulation contracts the muscle, causing piloerection ('cutis anserina').",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-015-c",
        "text": "Striated muscle innervated by the parasympathetic vagus nerve",
        "is_correct": false
      },
      {
        "id": "derm-sba-015-b",
        "text": "Skeletal muscle under voluntary somatic nervous system control",
        "is_correct": false
      },
      {
        "id": "derm-sba-015-d",
        "text": "Dense fibrous connective tissue devoid of any contractile proteins",
        "is_correct": false
      },
      {
        "id": "derm-sba-015-e",
        "text": "Elastic fibers that contract passively in warm environmental states",
        "is_correct": false
      },
      {
        "id": "derm-sba-015-a",
        "text": "Smooth muscle innervated by the sympathetic nervous system",
        "is_correct": true
      }
    ]
  },
  {
    "id": "derm-sba-016",
    "stem": "What is the physiological pH of the normal adult human skin surface ('Acid Mantle')?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "The normal skin surface has an acidic pH (4.5-5.5) maintained by lactic acid in sweat, free fatty acids from sebum, and the sodium-hydrogen antiporter (NHE1). This acid mantle inhibits pathogenic colonization (e.g., S. aureus).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-016-b",
        "text": "pH 7.35 to 7.45 (identical to blood pH)",
        "is_correct": false
      },
      {
        "id": "derm-sba-016-e",
        "text": "pH 1.0",
        "is_correct": false
      },
      {
        "id": "derm-sba-016-c",
        "text": "pH 2.0 to 3.0",
        "is_correct": false
      },
      {
        "id": "derm-sba-016-d",
        "text": "pH 8.0 to 9.0",
        "is_correct": false
      },
      {
        "id": "derm-sba-016-a",
        "text": "pH 4.5 to 5.5",
        "is_correct": true
      }
    ]
  },
  {
    "id": "derm-sba-017",
    "stem": "Which sensory modalities are primarily detected by free nerve endings located in the epidermis and dermis?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "Unencapsulated free nerve endings (unmyelinated C-fibers and lightly myelinated A-delta fibers) terminate in the dermis and epidermis, transmitting thermal sensations, mechanical/chemical pain, and itch.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-017-e",
        "text": "Proprioceptive joint position sense",
        "is_correct": false
      },
      {
        "id": "derm-sba-017-b",
        "text": "High-frequency tactile vibration",
        "is_correct": false
      },
      {
        "id": "derm-sba-017-a",
        "text": "Pain, temperature, and pruritus",
        "is_correct": true
      },
      {
        "id": "derm-sba-017-c",
        "text": "Light discriminative flutter",
        "is_correct": false
      },
      {
        "id": "derm-sba-017-d",
        "text": "Sustained skin stretch and torque",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-018",
    "stem": "On which anatomical sites are sebaceous glands completely absent?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "Sebaceous glands are associated with hair follicles (pilosebaceous units) or exist as free glands (Meibomian glands of eyelids, Fordyce spots). They are completely ABSENT from the hairless friction skin of the palms and soles.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-018-e",
        "text": "Eyelids and meibomian regions",
        "is_correct": false
      },
      {
        "id": "derm-sba-018-d",
        "text": "Axillae and inguinal folds",
        "is_correct": false
      },
      {
        "id": "derm-sba-018-c",
        "text": "Chest and upper back areas",
        "is_correct": false
      },
      {
        "id": "derm-sba-018-b",
        "text": "Scalp and facial surfaces",
        "is_correct": false
      },
      {
        "id": "derm-sba-018-a",
        "text": "Palms and soles of feet",
        "is_correct": true
      }
    ]
  },
  {
    "id": "derm-sba-019",
    "stem": "What parameters determine the classification of Fitzpatrick skin phototypes ranging from Type I to Type VI?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "The Fitzpatrick classification grades skin response to 30-45 minutes of sun exposure: Type I (always burns, never tans; pale white), Type II (burns easily, tans minimally), up to Type VI (never burns, deeply pigmented dark brown/black).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-019-a",
        "text": "Constitutional pigmentation and initial unacclimatized response to midday summer sunlight exposure",
        "is_correct": true
      },
      {
        "id": "derm-sba-019-b",
        "text": "Total functional melanocyte count per square millimeter of the epidermal basal layer",
        "is_correct": false
      },
      {
        "id": "derm-sba-019-e",
        "text": "Filaggrin protein concentration within keratinocyte keratohyalin granules during differentiation",
        "is_correct": false
      },
      {
        "id": "derm-sba-019-d",
        "text": "Secretion volume of facial sebum measured per square centimeter hourly",
        "is_correct": false
      },
      {
        "id": "derm-sba-019-c",
        "text": "Stratum corneum thickness measured in micrometers via advanced microscopy",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-020",
    "stem": "What is the primary anatomical function of the cuticle or eponychium of the nail unit?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "The eponychium (cuticle) is an outgrowth of the stratum corneum of the proximal nail fold that adheres to the dorsal nail plate, sealing the proximal nail groove against environmental irritants and micro-organisms (loss predisposes to paronychia).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-020-a",
        "text": "Forms an impermeable seal preventing foreign substance entry into the subungual space",
        "is_correct": true
      },
      {
        "id": "derm-sba-020-e",
        "text": "Acts as a specialized mechanoreceptor detecting high-frequency vibratory stimuli",
        "is_correct": false
      },
      {
        "id": "derm-sba-020-b",
        "text": "Synthesizes the hard keratin matrix of the distal nail plate directly",
        "is_correct": false
      },
      {
        "id": "derm-sba-020-d",
        "text": "Anchors lateral edges of the nail plate firmly to the underlying periosteum",
        "is_correct": false
      },
      {
        "id": "derm-sba-020-c",
        "text": "Supplies oxygenated arterial blood directly to the distal phalanx bone",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-021",
    "stem": "What are the elastic fibers found in the papillary dermis that insert perpendicularly into the lamina densa called?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "The elastic system of the dermis consists of: 1) Oxytalan fibres (fine microfibrils devoid of elastin, running perpendicularly in papillary dermis to the basement membrane); 2) Elaunin fibres; 3) mature thick elastic fibres in the reticular dermis.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-021-e",
        "text": "Keratin tonofilament bundles",
        "is_correct": false
      },
      {
        "id": "derm-sba-021-a",
        "text": "Oxytalan fiber components",
        "is_correct": true
      },
      {
        "id": "derm-sba-021-b",
        "text": "Type VII collagen anchors",
        "is_correct": false
      },
      {
        "id": "derm-sba-021-c",
        "text": "Type III reticular fibers",
        "is_correct": false
      },
      {
        "id": "derm-sba-021-d",
        "text": "Perforating Sharpey fibers",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-022",
    "stem": "What is the primary purpose of the interdigitation between dermal papillae and epidermal rete ridges?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Structure & Function",
    "programme": "mbchb",
    "explanation": "The interdigitating 'peg-and-socket' arrangement of epidermal rete ridges and dermal papillae provides substantial mechanical adhesion against frictional shear stresses and maximizes the surface area for diffusion across the basement membrane.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-022-c",
        "text": "Promoting rapid interstitial fluid drainage into local eccrine sweat gland ducts",
        "is_correct": false
      },
      {
        "id": "derm-sba-022-a",
        "text": "Providing shear resistance and increasing surface area for metabolic exchange",
        "is_correct": true
      },
      {
        "id": "derm-sba-022-d",
        "text": "Storing excess neutral triglycerides outside specialized dermal adipocyte cells",
        "is_correct": false
      },
      {
        "id": "derm-sba-022-e",
        "text": "Blocking harmful ultraviolet radiation from reaching deep hypodermal tissue layers",
        "is_correct": false
      },
      {
        "id": "derm-sba-022-b",
        "text": "Allowing resting hair follicle units to migrate freely across the dermal tissue",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-023",
    "stem": "What are the characteristic clinical and histological features of plaque psoriasis?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Psoriasis is a chronic T-cell/IL-23/IL-17-mediated inflammatory dermatosis: marked epidermal hyperplasia (acanthosis), retained nuclei in stratum corneum (parakeratosis), Munro microabscesses (neutrophils in parakeratotic scale), and Auspitz sign (pinpoint bleeding when scale is removed).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-023-c",
        "text": "Targetoid lesions displaying central duskiness and extensive epidermal detachment",
        "is_correct": false
      },
      {
        "id": "derm-sba-023-b",
        "text": "Pruritic polygonal purple papules showing classic Wickham striae on biopsy",
        "is_correct": false
      },
      {
        "id": "derm-sba-023-a",
        "text": "Silvery scaled plaques displaying acanthosis, parakeratosis, and neutrophils",
        "is_correct": true
      },
      {
        "id": "derm-sba-023-e",
        "text": "Deep painful subcutaneous nodules on shins demonstrating septal panniculitis",
        "is_correct": false
      },
      {
        "id": "derm-sba-023-d",
        "text": "Flaccid intraepidermal blisters demonstrating prominent acantholysis on cytology",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-024",
    "stem": "What clinical phenomenon does the Auspitz sign represent in psoriatic skin lesions?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Auspitz sign is elicited by peeling away a psoriatic scale: bleeding occurs from fragile, tortuous papillary capillaries separated from the surface by only a markedly thinned suprapapillary epidermal layer.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-024-a",
        "text": "Pinpoint bleeding caused by scraping off silvery scales to reveal dilated capillaries",
        "is_correct": true
      },
      {
        "id": "derm-sba-024-b",
        "text": "New lesion formation along lines of cutaneous trauma or scratch injuries",
        "is_correct": false
      },
      {
        "id": "derm-sba-024-c",
        "text": "Nail plate surface pitting and yellowish oil-drop discoloration changes",
        "is_correct": false
      },
      {
        "id": "derm-sba-024-d",
        "text": "Severe burning sensation triggered by direct exposure to cold weather",
        "is_correct": false
      },
      {
        "id": "derm-sba-024-e",
        "text": "Rapid disease rebound and worsening following topical steroid cessation",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-025",
    "stem": "The Koebner Phenomenon (Isomorphic Response) is the induction of characteristic skin lesions at sites of cutaneous trauma or injury, classically observed in:",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "The Koebner (isomorphic) response describes the development of typical disease lesions along lines of trauma (scratches, surgical incisions, sunburn). Characteristically seen in Psoriasis, Lichen Planus, and Vitiligo.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-025-a",
        "text": "Psoriasis, Lichen Planus, and Vitiligo",
        "is_correct": true
      },
      {
        "id": "derm-sba-025-b",
        "text": "Atopic dermatitis, Urticaria, and Scabies",
        "is_correct": false
      },
      {
        "id": "derm-sba-025-c",
        "text": "Acne vulgaris, Rosacea, and Melasma",
        "is_correct": false
      },
      {
        "id": "derm-sba-025-d",
        "text": "Basal cell carcinoma, Melanoma, and Actinic keratosis",
        "is_correct": false
      },
      {
        "id": "derm-sba-025-e",
        "text": "Impetigo, Erysipelas, and Folliculitis",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-026",
    "stem": "Which set of terms constitutes the classic '6 Ps' defining the clinical presentation of lichen planus?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Lichen planus presents with the classic 6 Ps: Pruritic, Polygonal, Planar, Purple, Papules and Plaques, preferentially on flexor wrists, ankles, and genitalia, showing a fine reticular network of white lines (Wickham striae).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-026-e",
        "text": "Periodic, progressive, polymorphous, papyraceous, persistent, punctate",
        "is_correct": false
      },
      {
        "id": "derm-sba-026-d",
        "text": "Papillomatous, pruritic, perifollicular, polycyclic, purpuric, pitted",
        "is_correct": false
      },
      {
        "id": "derm-sba-026-c",
        "text": "Painless, pale, poikilodermatous, pearly, prurigo, petechial",
        "is_correct": false
      },
      {
        "id": "derm-sba-026-b",
        "text": "Painful, pustular, purulent, pigmented, pedunculated, porous",
        "is_correct": false
      },
      {
        "id": "derm-sba-026-a",
        "text": "Pruritic, polygonal, planar, purple, papules, and plaques",
        "is_correct": true
      }
    ]
  },
  {
    "id": "derm-sba-027",
    "stem": "What are Wickham striae and which dermatological condition do they characterize?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Wickham striae are white lace-like streaks on the surface of lichen planus papules and buccal oral mucosa, corresponding histologically to focal thickening of the stratum granulosum (wedge-shaped hypergranulosis).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-027-b",
        "text": "Linear silver scale streaks along extensor surfaces seen in psoriasis patients",
        "is_correct": false
      },
      {
        "id": "derm-sba-027-a",
        "text": "Lace-like whitish lines on papule surfaces pathognomonic for lichen planus",
        "is_correct": true
      },
      {
        "id": "derm-sba-027-e",
        "text": "Telangiectatic spider vessel networks across the nasal bridge in rosacea",
        "is_correct": false
      },
      {
        "id": "derm-sba-027-d",
        "text": "Target-like concentric ring formations on the palms in erythema multiforme",
        "is_correct": false
      },
      {
        "id": "derm-sba-027-c",
        "text": "Erythematous expanding annular bands surrounding tick bites in borreliosis",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-028",
    "stem": "What histological hallmark defines lichen planus upon examination of a skin biopsy?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Lichen planus shows interface dermatitis: band-like T-cell infiltrate at the DEJ, destruction of the basal layer with apoptotic basal keratinocytes (Civatte / colloid / cytoid bodies), 'saw-toothed' rete ridges, and hypergranulosis.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-028-b",
        "text": "Intraepidermal neutrophil microabscesses accompanied by regular acanthosis",
        "is_correct": false
      },
      {
        "id": "derm-sba-028-a",
        "text": "Band-like lymphocytic dermal junction infiltrate with saw-tooth rete ridges",
        "is_correct": true
      },
      {
        "id": "derm-sba-028-d",
        "text": "Granulomatous inflammation surrounding fragmented dermal elastic fibers",
        "is_correct": false
      },
      {
        "id": "derm-sba-028-e",
        "text": "Widespread eosinophilic spongiosis coupled with intraepidermal acantholysis",
        "is_correct": false
      },
      {
        "id": "derm-sba-028-c",
        "text": "Subepidermal blister formation with neutrophilic dermal papilla microabscesses",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-029",
    "stem": "Which primary pathophysiological defects drive the development of atopic dermatitis?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Atopic dermatitis is characterized by epidermal barrier breakdown (mutations in filaggrin, reduced ceramides, increased transepidermal water loss) and skewed TH2 immune responses (IL-4, IL-13, and the pruritogenic cytokine IL-31).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-029-b",
        "text": "Sebum overproduction combined with follicular colonization by pathogenic bacteria",
        "is_correct": false
      },
      {
        "id": "derm-sba-029-a",
        "text": "Epidermal barrier dysfunction and immune dysregulation with TH2 activation",
        "is_correct": true
      },
      {
        "id": "derm-sba-029-e",
        "text": "Complete failure of local melanin synthesis within follicular infundibula",
        "is_correct": false
      },
      {
        "id": "derm-sba-029-c",
        "text": "Abnormal deposition of circulating IgA immune complexes in dermal papillae",
        "is_correct": false
      },
      {
        "id": "derm-sba-029-d",
        "text": "Pathogenic autoantibodies directed against epidermal intercellular desmogleins",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-030",
    "stem": "How does the anatomical distribution of atopic dermatitis differ between infants and older children or adults?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "In infants (<2 years), eczema affects the convexities: facial cheeks, forehead, scalp, and extensor surfaces of limbs, characteristically sparing the diaper area. In older children and adults, it shifts to flexural folds (antecubital/popliteal).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-030-a",
        "text": "Infants show facial and extensor involvement; older patients show flexural involvement",
        "is_correct": true
      },
      {
        "id": "derm-sba-030-b",
        "text": "Infants exhibit lesions restricted to palms; adults exhibit lesions on the back",
        "is_correct": false
      },
      {
        "id": "derm-sba-030-c",
        "text": "Infants display flexural creases; adults display classic extensor surface rashes",
        "is_correct": false
      },
      {
        "id": "derm-sba-030-e",
        "text": "There are no notable anatomical distribution differences across various age groups",
        "is_correct": false
      },
      {
        "id": "derm-sba-030-d",
        "text": "Infants present on the lower abdomen; adults present exclusively on the chest",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-031",
    "stem": "What initial lesion and subsequent eruptive pattern characterize pityriasis rosea?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Pityriasis rosea (linked to HHV-6 and HHV-7 reactivation) begins with a single 2-5 cm oval 'herald patch' on the trunk with an inner collarette of scale, followed days later by smaller eruptive oval lesions aligning along Langer's cleavage lines ('Christmas-tree' pattern).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-031-a",
        "text": "A herald patch followed weeks later by smaller oval plaques in a cleavage line pattern",
        "is_correct": true
      },
      {
        "id": "derm-sba-031-e",
        "text": "Diffuse follicular pustules on the upper back following hot tub immersion exposure",
        "is_correct": false
      },
      {
        "id": "derm-sba-031-b",
        "text": "Multiple palmar targetoid lesions followed by painful oral mucosal ulceration",
        "is_correct": false
      },
      {
        "id": "derm-sba-031-d",
        "text": "Grouped umbilicated vesicles on an erythematous base along a single dermatome",
        "is_correct": false
      },
      {
        "id": "derm-sba-031-c",
        "text": "A generalized morbilliform rash starting behind ears and spreading downward",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-032",
    "stem": "Which cutaneous lesion is pathognomonic for the clinical diagnosis of erythema multiforme?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Erythema multiforme features classic 'target' (iris) lesions: three concentric zones (dusky central purpura/blister, pale edematous zone, outer erythematous ring), classically triggered by Herpes Simplex Virus (HSV) infection.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-032-a",
        "text": "Target lesions showing three concentric zones with a central dark disc or blister",
        "is_correct": true
      },
      {
        "id": "derm-sba-032-b",
        "text": "Coin-shaped discoid plaques featuring thick adherent scales and follicular plugging",
        "is_correct": false
      },
      {
        "id": "derm-sba-032-c",
        "text": "Annular plaques demonstrating central clearing and trailing peripheral scale borders",
        "is_correct": false
      },
      {
        "id": "derm-sba-032-d",
        "text": "Violaceous flat-topped polygonal papules with glossy reflective waxy surfaces",
        "is_correct": false
      },
      {
        "id": "derm-sba-032-e",
        "text": "Superficial flaccid pustules that rupture and dry into honey-colored crusting",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-033",
    "stem": "What is the single most common infectious trigger of recurrent Erythema Multiforme (EM Minor)?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Over 70-80% of recurrent Erythema Multiforme cases are precipitated by an antecedent herpes simplex virus (HSV-1 or HSV-2) infection (labialis or genitalis), mediated by HSV DNA fragments in the skin triggering CD4+ T-cell responses.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-033-e",
        "text": "Cytomegalovirus infection causing systemic viremia",
        "is_correct": false
      },
      {
        "id": "derm-sba-033-b",
        "text": "Mycoplasma pneumoniae respiratory tract infection",
        "is_correct": false
      },
      {
        "id": "derm-sba-033-c",
        "text": "Epstein-Barr virus infection causing mononucleosis",
        "is_correct": false
      },
      {
        "id": "derm-sba-033-a",
        "text": "Herpes simplex virus infection",
        "is_correct": true
      },
      {
        "id": "derm-sba-033-d",
        "text": "Streptococcus pyogenes pharyngitis presentation",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-034",
    "stem": "Stevens-Johnson Syndrome and Toxic Epidermal Necrolysis are severe adverse cutaneous reactions primarily distinguished by which feature?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "SJS and TEN represent points on a spectrum of drug-induced, keratinocyte-apoptotic epidermal necrolysis (mediated by granulysin from CD8+ T-cells). SJS: <10% epidermal detachment; SJS/TEN overlap: 10-30%; TEN: >30% detachment.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-034-e",
        "text": "Anatomical distribution pattern of mucosal involvement",
        "is_correct": false
      },
      {
        "id": "derm-sba-034-b",
        "text": "Vulnerable patient age group most commonly affected",
        "is_correct": false
      },
      {
        "id": "derm-sba-034-c",
        "text": "Overall mortality rate values calculated in cohorts",
        "is_correct": false
      },
      {
        "id": "derm-sba-034-a",
        "text": "Total body surface area detached",
        "is_correct": true
      },
      {
        "id": "derm-sba-034-d",
        "text": "Primary causative pharmacological drug class agent",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-035",
    "stem": "What defines the Nikolsky Sign in clinical dermatology examinations?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "A positive Nikolsky sign is the mechanical shearing of epidermis away from the basal layer upon light rubbing, indicating extensive intraepidermal or dermo-epidermal acantholysis/cleavage (positive in Pemphigus vulgaris, SJS/TEN, and SSSS).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-035-a",
        "text": "Shearing of superficial epidermis",
        "is_correct": true
      },
      {
        "id": "derm-sba-035-b",
        "text": "Pinpoint bleeding after scaling removal",
        "is_correct": false
      },
      {
        "id": "derm-sba-035-c",
        "text": "Whealing response after firm skin stroking",
        "is_correct": false
      },
      {
        "id": "derm-sba-035-d",
        "text": "Blanching under glass diascopy compression",
        "is_correct": false
      },
      {
        "id": "derm-sba-035-e",
        "text": "Darkening of pigmentation under UVA exposure",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-036",
    "stem": "Which medication classes are the most notorious triggers of Stevens-Johnson Syndrome and Toxic Epidermal Necrolysis?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "High-risk medications for SJS/TEN include the acronym SATAN: Sulfonamides (TMP-SMX), Allopurinol, Terbinafine, Anticonvulsants (carbamazepine, phenytoin, lamotrigine), and NSAIDs (oxicams).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-036-a",
        "text": "Allopurinol, anticonvulsants, and sulfonamides",
        "is_correct": true
      },
      {
        "id": "derm-sba-036-b",
        "text": "Beta-blockers, ACE inhibitors, and cardiac digoxin glycosides",
        "is_correct": false
      },
      {
        "id": "derm-sba-036-c",
        "text": "Hydroxymethylglutaryl-CoA reductase inhibitors, fibrates, and niacin",
        "is_correct": false
      },
      {
        "id": "derm-sba-036-d",
        "text": "Selective serotonin reuptake inhibitors and tricyclic antidepressant agents",
        "is_correct": false
      },
      {
        "id": "derm-sba-036-e",
        "text": "Exogenous oral contraceptive hormones and estrogen receptor modulators",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-037",
    "stem": "Erythema Nodosum is characterized clinically and histologically by which specific features?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Erythema nodosum is an acute septal panniculitis without vasculitis, presenting as tender, warm, erythematous nodules on the pretibial lower legs, triggered by streptococcal pharyngitis, sarcoidosis, coccidioidomycosis, IBD, and medications.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-037-a",
        "text": "Septal panniculitis with granulomas",
        "is_correct": true
      },
      {
        "id": "derm-sba-037-b",
        "text": "Lobular panniculitis with vasculitis",
        "is_correct": false
      },
      {
        "id": "derm-sba-037-c",
        "text": "Superficial flaccid thigh vesicles",
        "is_correct": false
      },
      {
        "id": "derm-sba-037-e",
        "text": "Suppurative draining subcutaneous pus",
        "is_correct": false
      },
      {
        "id": "derm-sba-037-d",
        "text": "Sclerotic arm plaques bound down",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-038",
    "stem": "What represents the underlying pathophysiology of Urticaria?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Urticaria involves mast cell and basophil degranulation (via IgE cross-linking or non-immune triggers), releasing histamine and platelet-activating factor to cause local arteriolar vasodilation and post-capillary venule plasma leakage (dermal wheals lasting <24h).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-038-a",
        "text": "Mast cell degranulation and edema",
        "is_correct": true
      },
      {
        "id": "derm-sba-038-d",
        "text": "Anti-desmoglein antibody clefting",
        "is_correct": false
      },
      {
        "id": "derm-sba-038-e",
        "text": "Sebaceous gland granulomatous loss",
        "is_correct": false
      },
      {
        "id": "derm-sba-038-b",
        "text": "Cutaneous deep vein thrombosis",
        "is_correct": false
      },
      {
        "id": "derm-sba-038-c",
        "text": "Dermal elastic fiber destruction",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-039",
    "stem": "What is the first-line pharmacological therapy for both acute and chronic Urticaria?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Second-generation H1-antihistamines (cetirizine, fexofenadine, loratadine, bilastine) are the first-line therapy for urticaria due to high safety, minimal sedation, and efficacy, titrated up to 4-fold the licensed dose before escalating to omalizumab.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-039-b",
        "text": "Long-term systemic corticosteroids",
        "is_correct": false
      },
      {
        "id": "derm-sba-039-d",
        "text": "Topical potent corticosteroid creams",
        "is_correct": false
      },
      {
        "id": "derm-sba-039-e",
        "text": "Oral methotrexate maintenance drugs",
        "is_correct": false
      },
      {
        "id": "derm-sba-039-a",
        "text": "Second-generation H1-antihistamines",
        "is_correct": true
      },
      {
        "id": "derm-sba-039-c",
        "text": "First-generation sedating agents",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-040",
    "stem": "What are the four primary interdependent pathogenic factors that drive Acne Vulgaris?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Acne pathogenesis involves: 1) follicular hyperkeratinization obstructing the pilosebaceous canal (microcomedone); 2) androgen-driven sebum hypersecretion; 3) proliferation of Cutibacterium acnes; 4) inflammation via TLR2 activation.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-040-b",
        "text": "Bacterial colonization, excessive sweating, and an unbalanced low-fat diet",
        "is_correct": false
      },
      {
        "id": "derm-sba-040-a",
        "text": "Hyperkeratinization, sebum production, and bacteria",
        "is_correct": true
      },
      {
        "id": "derm-sba-040-e",
        "text": "Underlying malignancy, extreme skin dryness, and repetitive mechanical trauma",
        "is_correct": false
      },
      {
        "id": "derm-sba-040-d",
        "text": "Demodex mites, structural dermal fragility, and ingestion of hot spices",
        "is_correct": false
      },
      {
        "id": "derm-sba-040-c",
        "text": "Circulating autoantibodies, ultraviolet sunburn damage, and chronic stress",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-041",
    "stem": "What is the defining clinical difference between a closed comedone and an open comedone?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Open comedones (blackheads) have a patent, dilated follicular pore: exposure of impacted keratin, sebum, and melanin to air causes lipid/melanin oxidation, imparting a dark black color (not dirt). Closed comedones (whiteheads) have a constricted orifice.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-041-a",
        "text": "Follicular orifice size and lipid oxidation",
        "is_correct": true
      },
      {
        "id": "derm-sba-041-c",
        "text": "Primary bacterial versus secondary viral inflammatory etiology",
        "is_correct": false
      },
      {
        "id": "derm-sba-041-e",
        "text": "Malignant cellular transformation versus benign reactive nature",
        "is_correct": false
      },
      {
        "id": "derm-sba-041-b",
        "text": "Accumulated trapped environmental dirt versus sterile purulent exudate",
        "is_correct": false
      },
      {
        "id": "derm-sba-041-d",
        "text": "Dermal hypertrophic scar formation rate and fibrous deposition",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-042",
    "stem": "Oral Isotretinoin is a potent treatment for severe acne, but carries a major black box warning for which effect?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Isotretinoin is extraordinarily teratogenic: fetal exposure causes retinoic acid embryopathy in >30% of pregnancies (microtia/anotia, micrognathia, cleft palate, conotruncal cardiac defects, hydrocephalus), mandating strict pregnancy prevention programs (iPLEDGE).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-042-d",
        "text": "Sudden fatal cardiac arrhythmias and conduction block",
        "is_correct": false
      },
      {
        "id": "derm-sba-042-c",
        "text": "Permanent complete retinal blindness from optic atrophy",
        "is_correct": false
      },
      {
        "id": "derm-sba-042-b",
        "text": "Irreversible acute renal tubular necrosis and failure",
        "is_correct": false
      },
      {
        "id": "derm-sba-042-e",
        "text": "Acute fulminant aplastic anemia and bone marrow arrest",
        "is_correct": false
      },
      {
        "id": "derm-sba-042-a",
        "text": "Severe fetal teratogenic malformations",
        "is_correct": true
      }
    ]
  },
  {
    "id": "derm-sba-043",
    "stem": "Which key feature clinically differentiates Rosacea from Acne Vulgaris?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Rosacea features central facial erythema, telangiectasias, flushing (triggered by alcohol, hot drinks, spicy food, sun), and papules/pustules, but lacks comedones. Comedones are the prerequisite sine qua non of acne vulgaris.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-043-b",
        "text": "Anatomical distribution restricted primarily to the feet",
        "is_correct": false
      },
      {
        "id": "derm-sba-043-d",
        "text": "Prominent comedone formation localized on the back",
        "is_correct": false
      },
      {
        "id": "derm-sba-043-c",
        "text": "Exclusive clinical presentation in adolescent boys",
        "is_correct": false
      },
      {
        "id": "derm-sba-043-e",
        "text": "Complete resistance to standard systemic antibiotic treatment",
        "is_correct": false
      },
      {
        "id": "derm-sba-043-a",
        "text": "Absence of comedones",
        "is_correct": true
      }
    ]
  },
  {
    "id": "derm-sba-044",
    "stem": "Rhinophyma, a complication of longstanding phymatous rosacea, is characterized by which finding?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Inflammatory Dermatoses",
    "programme": "mbchb",
    "explanation": "Rhinophyma represents end-stage phymatous rosacea: marked hyperplasia of sebaceous glands and connective tissue of the nose, resulting in a bulbous, lobulated, purplish mass with dilated follicular pores, almost exclusively in men.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-044-c",
        "text": "Nasal cartilage syphilitic destruction",
        "is_correct": false
      },
      {
        "id": "derm-sba-044-b",
        "text": "Squamous cell nasal tip carcinoma",
        "is_correct": false
      },
      {
        "id": "derm-sba-044-e",
        "text": "Congenital absence of nasal alae",
        "is_correct": false
      },
      {
        "id": "derm-sba-044-d",
        "text": "Aspergillus fungal vestibulitis",
        "is_correct": false
      },
      {
        "id": "derm-sba-044-a",
        "text": "Sebaceous gland soft tissue growth",
        "is_correct": true
      }
    ]
  },
  {
    "id": "derm-sba-045",
    "stem": "Non-Bullous Impetigo is characterized by which pathognomonic lesion and caused by which pathogens?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Non-bullous impetigo accounts for ~70% of impetigo: transient vesicles/pustules rupture, and dried exudate produces diagnostic sticky, 'honey-colored' golden crusts on the face (perioral/perinasal), caused by S. aureus and Group A Streptococcus.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-045-c",
        "text": "Tense clear blisters from HSV",
        "is_correct": false
      },
      {
        "id": "derm-sba-045-a",
        "text": "Honey-colored crusts from staph",
        "is_correct": true
      },
      {
        "id": "derm-sba-045-e",
        "text": "Verrucous plaques from mycobacteria",
        "is_correct": false
      },
      {
        "id": "derm-sba-045-b",
        "text": "Deep abscesses from pseudomonas",
        "is_correct": false
      },
      {
        "id": "derm-sba-045-d",
        "text": "Targetoid plaques from borrelia",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-046",
    "stem": "Bullous Impetigo and Staphylococcal Scalded Skin Syndrome are caused by the action of which specific bacterial toxins?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "S. aureus exfoliative toxins A and B are serine proteases that specifically cleave desmoglein-1 in the upper epidermis (stratum granulosum), causing subcorneal flaccid bullae and widespread superficial epidermal sloughing (SSSS in neonates/infants).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-046-c",
        "text": "Streptolysin O and streptokinase",
        "is_correct": false
      },
      {
        "id": "derm-sba-046-d",
        "text": "Diphtheria toxin from organisms",
        "is_correct": false
      },
      {
        "id": "derm-sba-046-b",
        "text": "Alpha-toxin from clostridia species",
        "is_correct": false
      },
      {
        "id": "derm-sba-046-a",
        "text": "Exfoliative toxins A and B",
        "is_correct": true
      },
      {
        "id": "derm-sba-046-e",
        "text": "Tetanospasmin neurotoxin protein",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-047",
    "stem": "What is the primary anatomical and clinical distinction between Erysipelas and Cellulitis?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Erysipelas (predominantly Group A Strep) is superficial, featuring fiery-red, hot, intensely indurated erythema with sharply raised, palpable, demarcated borders (often facial/malar). Cellulitis is deeper, with diffuse, flat, poorly defined borders.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-047-d",
        "text": "Anatomical location on limbs",
        "is_correct": false
      },
      {
        "id": "derm-sba-047-b",
        "text": "Fungal versus viral etiology",
        "is_correct": false
      },
      {
        "id": "derm-sba-047-a",
        "text": "Superficial versus deep depth",
        "is_correct": true
      },
      {
        "id": "derm-sba-047-e",
        "text": "Mycobacterial versus fungal cause",
        "is_correct": false
      },
      {
        "id": "derm-sba-047-c",
        "text": "Painful versus painless status",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-048",
    "stem": "How is Ecthyma distinguished from simple impetigo?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Ecthyma is a deep, ulcerative form of impetigo (caused by S. pyogenes or S. aureus): vesicles erode deeply through the epidermis into the dermis, producing painful, 'punched-out' circular ulcers beneath thick crusts that heal with permanent scars.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-048-d",
        "text": "The presence of tense subepidermal bullae containing hemorrhagic blood",
        "is_correct": false
      },
      {
        "id": "derm-sba-048-b",
        "text": "Its exclusive occurrence in newborn infants during the first day of life",
        "is_correct": false
      },
      {
        "id": "derm-sba-048-a",
        "text": "Deeper ulceration extending into the dermis",
        "is_correct": true
      },
      {
        "id": "derm-sba-048-e",
        "text": "Its completely painless and non-inflammatory clinical course",
        "is_correct": false
      },
      {
        "id": "derm-sba-048-c",
        "text": "A total absence of epidermal bacterial colonization and proliferation",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-049",
    "stem": "Folliculitis, Furuncles, and Carbuncles represent a continuum of hair follicle infections typically caused by Staphylococcus aureus. How is a Carbuncle defined?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "A folliculitis affects one follicle; a furuncle is a deep necrotizing abscess of a follicle and surrounding dermis; a carbuncle is an aggregate of multiple connected furuncles draining via multiple follicular orifices, accompanied by systemic fever and malaise.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-049-a",
        "text": "A confluence of multiple adjacent furuncles coalescing into a single inflammatory mass",
        "is_correct": true
      },
      {
        "id": "derm-sba-049-b",
        "text": "A superficial bacterial infection confined strictly to the follicular infundibulum region",
        "is_correct": false
      },
      {
        "id": "derm-sba-049-e",
        "text": "A primary fungal infection of the hair shaft causing structural breakage",
        "is_correct": false
      },
      {
        "id": "derm-sba-049-c",
        "text": "A single deep necrotizing infection centered entirely on a single hair follicle",
        "is_correct": false
      },
      {
        "id": "derm-sba-049-d",
        "text": "A non-infectious autoimmune inflammatory destruction of terminal hair follicles",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-050",
    "stem": "Which pathogen causes Hot Tub Folliculitis (pseudomonal folliculitis), and how does it typically present?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Pseudomonas aeruginosa thrives in warm, poorly chlorinated water. Inoculation through open hair follicles causes an itchy, tender, pustular folliculitis concentrated in regions occluded by bathing suits, usually self-limiting in 7-10 days.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-050-d",
        "text": "Streptococcus pneumoniae; presenting as painful ulcerative lesions on the shins",
        "is_correct": false
      },
      {
        "id": "derm-sba-050-b",
        "text": "Staphylococcus epidermidis; presenting as non-pruritic pigmented macules on the face",
        "is_correct": false
      },
      {
        "id": "derm-sba-050-e",
        "text": "Trichophyton rubrum; presenting as annular scaling rings distributed on the scalp",
        "is_correct": false
      },
      {
        "id": "derm-sba-050-a",
        "text": "Pseudomonas aeruginosa; presenting as pruritic follicular pustules",
        "is_correct": true
      },
      {
        "id": "derm-sba-050-c",
        "text": "Candida albicans; presenting as adherent white pseudomembranous plaques in the oral cavity",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-051",
    "stem": "Necrotizing Fasciitis is a surgical emergency. What clinical signs are characteristic 'red flags' signaling deep necrotizing infection rather than simple cellulitis?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Clinical hallmarks of necrotizing soft tissue infection: severe pain out of proportion to skin findings, rapid progression beyond erythema borders, 'dishwater' fluid discharge, dusky skin necrosis, loss of sensation (cutaneous nerve necrosis), and gas crepitus.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-051-e",
        "text": "Development of silvery-white scaling plaques distributed symmetrically over extensor joints",
        "is_correct": false
      },
      {
        "id": "derm-sba-051-c",
        "text": "Mild itchy erythematous rash accompanied by completely normal vital signs and blood counts",
        "is_correct": false
      },
      {
        "id": "derm-sba-051-b",
        "text": "Slow, indolent clinical progression over 6 months without any local tenderness",
        "is_correct": false
      },
      {
        "id": "derm-sba-051-a",
        "text": "Pain out of proportion to physical findings",
        "is_correct": true
      },
      {
        "id": "derm-sba-051-d",
        "text": "Well-demarcated raised bright red inflammatory borders located on the malar cheeks",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-052",
    "stem": "What is the most common cause of Type II Necrotizing Fasciitis (monomicrobial necrotizing fasciitis)?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Type I necrotizing fasciitis is polymicrobial (mixed aerobes and anaerobes, often in diabetics/post-op/perineal Fournier gangrene). Type II necrotizing fasciitis is monomicrobial, overwhelmingly caused by invasive Group A Streptococcus (S. pyogenes).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-052-a",
        "text": "Streptococcus pyogenes",
        "is_correct": true
      },
      {
        "id": "derm-sba-052-b",
        "text": "Polymicrobial mixture of bowel anaerobes and Enterobacteriaceae species",
        "is_correct": false
      },
      {
        "id": "derm-sba-052-e",
        "text": "Pseudomonas aeruginosa operating strictly as a monomicrobial pathogen",
        "is_correct": false
      },
      {
        "id": "derm-sba-052-c",
        "text": "Clostridium tetani neurotoxin-producing anaerobic bacterial strains",
        "is_correct": false
      },
      {
        "id": "derm-sba-052-d",
        "text": "Mycobacterium tuberculosis complex involving cutaneous soft tissues",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-053",
    "stem": "Reactivation of latent Varicella-Zoster Virus (VZV) causing Herpes Zoster (Shingles) resides within which anatomical structures?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Following primary varicella (chickenpox), VZV remains dormant in dorsal root or cranial nerve sensory ganglia for decades. Reactivation travels down the sensory axon, producing dermatomal neuralgic pain followed by clustered vesicular eruptions.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-053-c",
        "text": "Autonomic celiac nerve plexus ganglion structures",
        "is_correct": false
      },
      {
        "id": "derm-sba-053-b",
        "text": "Anterior horn motor neuron cell bodies of the spinal cord",
        "is_correct": false
      },
      {
        "id": "derm-sba-053-d",
        "text": "Sympathetic paravertebral chain ganglia and collateral plexuses",
        "is_correct": false
      },
      {
        "id": "derm-sba-053-a",
        "text": "Dorsal root ganglia",
        "is_correct": true
      },
      {
        "id": "derm-sba-053-e",
        "text": "Cerebellar Purkinje neuron layers within the posterior fossa",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-054",
    "stem": "What does Hutchinson's Sign in Herpes Zoster Ophthalmicus refer to?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Hutchinson sign in VZV ophthalmicus denotes zoster lesions on the tip, side, or root of the nose, innervated by the external nasal branch of the nasociliary nerve (CN V1), signaling an urgent risk of corneal ulceration and visual loss.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-054-c",
        "text": "Pitted fingernail dystrophy characteristic of chronic psoriatic arthritis",
        "is_correct": false
      },
      {
        "id": "derm-sba-054-e",
        "text": "Peripheral facial nerve palsy accompanied by external auditory canal vesicles",
        "is_correct": false
      },
      {
        "id": "derm-sba-054-b",
        "text": "Classic clinical triad of notched incisors and interstitial keratitis",
        "is_correct": false
      },
      {
        "id": "derm-sba-054-a",
        "text": "Vesicles on the side or tip of the nose",
        "is_correct": true
      },
      {
        "id": "derm-sba-054-d",
        "text": "Pronounced subungual hyperkeratosis found in severe onychomycosis",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-055",
    "stem": "Ramsay Hunt Syndrome (Herpes Zoster Oticus) is caused by VZV reactivation in which cranial nerve ganglion, and what are its clinical features?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Ramsay Hunt syndrome (herpes zoster oticus) involves the geniculate ganglion of CN VII: severe otalgia, ipsilateral lower motor neuron facial paralysis, and vesicles in the external auditory canal, pinna, or anterior two-thirds of tongue.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-055-a",
        "text": "Cranial nerve VII; presenting with facial palsy and ear vesicles",
        "is_correct": true
      },
      {
        "id": "derm-sba-055-e",
        "text": "Cranial nerve XII; presenting with ipsilateral tongue deviation and atrophy",
        "is_correct": false
      },
      {
        "id": "derm-sba-055-b",
        "text": "Cranial nerve VIII; presenting with isolated vertigo without motor weakness",
        "is_correct": false
      },
      {
        "id": "derm-sba-055-c",
        "text": "Cranial nerve V; presenting with classic trigeminal neuralgia without rash",
        "is_correct": false
      },
      {
        "id": "derm-sba-055-d",
        "text": "Cranial nerve IX; presenting with vocal cord paralysis and severe dysphagia",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-056",
    "stem": "Which viral agent causes Molluscum Contagiosum, and what is its pathognomonic clinical and microscopic appearance?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Molluscum contagiosum (Molluscipoxvirus) produces discrete, firm, smooth, dome-shaped pearly papules with central umbilication from which a curd-like core can be expressed. Biopsy reveals giant intracytoplasmic Henderson-Paterson inclusion bodies.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-056-e",
        "text": "Epstein-Barr virus; presenting as oral hairy leukoplakia on the lateral tongue",
        "is_correct": false
      },
      {
        "id": "derm-sba-056-d",
        "text": "Coxsackievirus A16; presenting as painful vesicles on the palms and soles",
        "is_correct": false
      },
      {
        "id": "derm-sba-056-c",
        "text": "Parvovirus B19; presenting with slapped-cheek facial erythema and rash",
        "is_correct": false
      },
      {
        "id": "derm-sba-056-b",
        "text": "Human Papillomavirus type 1; presenting as verrucous papules with koilocytes",
        "is_correct": false
      },
      {
        "id": "derm-sba-056-a",
        "text": "Poxvirus; presenting as umbilicated papules with inclusion bodies",
        "is_correct": true
      }
    ]
  },
  {
    "id": "derm-sba-057",
    "stem": "Common Warts (Verruca Vulgaris) and Plantar Warts (Verruca Plantaris) are benign epithelial proliferations caused by infection with what agent?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Verruca vulgaris (common warts: HPV 2, 4, 7) and verruca plantaris (plantar warts: HPV 1) are hyperkeratotic papules caused by low-risk cutaneous HPVs that infect basal keratinocytes, inducing acanthosis and koilocytosis.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-057-d",
        "text": "Varicella-zoster virus neurotropic double-stranded DNA strains",
        "is_correct": false
      },
      {
        "id": "derm-sba-057-a",
        "text": "Human Papillomaviruses",
        "is_correct": true
      },
      {
        "id": "derm-sba-057-b",
        "text": "Herpes simplex virus type 1 epithelial herpesvirus strains",
        "is_correct": false
      },
      {
        "id": "derm-sba-057-e",
        "text": "Cytomegalovirus opportunistic systemic human herpesvirus agents",
        "is_correct": false
      },
      {
        "id": "derm-sba-057-c",
        "text": "Molluscum contagiosum giant cytoplasmic poxvirus variants",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-058",
    "stem": "Condylomata Acuminata (anogenital warts) are sexually transmitted benign papillomatous lesions most commonly caused by which low-risk HPV types?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Over 90% of genital warts (condylomata acuminata) are caused by non-oncogenic HPV types 6 and 11. Quadrivalent and nonavalent HPV vaccines protect against these types, dramatically reducing anogenital warts.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-058-e",
        "text": "HPV types 31 and 33",
        "is_correct": false
      },
      {
        "id": "derm-sba-058-d",
        "text": "HPV types 5 and 8 (epidermodysplasia verruciformis)",
        "is_correct": false
      },
      {
        "id": "derm-sba-058-c",
        "text": "HPV types 1 and 2",
        "is_correct": false
      },
      {
        "id": "derm-sba-058-b",
        "text": "HPV types 16 and 18 (high-risk oncogenic types causing cervical/anal cancer)",
        "is_correct": false
      },
      {
        "id": "derm-sba-058-a",
        "text": "HPV types 6 and 11",
        "is_correct": true
      }
    ]
  },
  {
    "id": "derm-sba-059",
    "stem": "Dermatophyte fungal infections (Tinea / Ringworm) of the skin, hair, and nails are caused by species belonging to which three genera of fungi?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Dermatophytes are keratinophilic molds classified into three genera: Trichophyton (infects skin, hair, and nails; T. rubrum is most common globally), Microsporum (skin and hair), and Epidermophyton (skin and nails).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-059-a",
        "text": "Trichophyton, Microsporum, and Epidermophyton",
        "is_correct": true
      },
      {
        "id": "derm-sba-059-d",
        "text": "Histoplasma, Blastomyces, and Coccidioides dimorphic systemic molds",
        "is_correct": false
      },
      {
        "id": "derm-sba-059-c",
        "text": "Aspergillus fumigatus, Mucor pusillus, and Rhizopus oryzae species",
        "is_correct": false
      },
      {
        "id": "derm-sba-059-b",
        "text": "Candida albicans, Cryptococcus neoformans, and Malassezia yeasts",
        "is_correct": false
      },
      {
        "id": "derm-sba-059-e",
        "text": "Sporothrix schenckii, Fonsecaea pedrosoi, and Cladophialophora strains",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-060",
    "stem": "What is the primary bedside diagnostic test used to confirm a suspected Dermatophyte infection from skin scrapings?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "A 10-20% KOH preparation dissolves keratin squames while leaving the chitinous fungal cell wall intact, revealing uniform, branching, translucent septate hyphae under light microscopy.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-060-a",
        "text": "Potassium hydroxide preparation",
        "is_correct": true
      },
      {
        "id": "derm-sba-060-b",
        "text": "Gram stain under oil immersion, demonstrating Gram-positive bacterial cocci",
        "is_correct": false
      },
      {
        "id": "derm-sba-060-e",
        "text": "Darkfield microscopy examination, demonstrating actively motile spirochetes",
        "is_correct": false
      },
      {
        "id": "derm-sba-060-c",
        "text": "Acid-fast Ziehl-Neelsen stain, demonstrating bright red acid-fast bacilli",
        "is_correct": false
      },
      {
        "id": "derm-sba-060-d",
        "text": "Tzanck smear cytology preparation, demonstrating multinucleated giant cells",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-061",
    "stem": "Tinea Versicolor is a superficial fungal infection caused by Malassezia species. What is its characteristic microscopic appearance on a KOH mount?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Malassezia globosa/furfur is a lipophilic, dimorphic commensal yeast of sebum-rich skin. In hot/humid weather, transformation from yeast to hyphal form causes hypopigmented or hyperpigmented scaling macules with 'spaghetti and meatballs' on KOH.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-061-a",
        "text": "A spaghetti and meatballs appearance of hyphae and yeast",
        "is_correct": true
      },
      {
        "id": "derm-sba-061-b",
        "text": "Long, thin, branching, and septate hyphae entirely devoid of any budding yeast forms",
        "is_correct": false
      },
      {
        "id": "derm-sba-061-c",
        "text": "Elongated pseudohyphae accompanied by true budding blastoconidia characteristic of Candida species",
        "is_correct": false
      },
      {
        "id": "derm-sba-061-e",
        "text": "Broad, non-septate ribbon-like hyphae characteristically branching at wide 90-degree angles",
        "is_correct": false
      },
      {
        "id": "derm-sba-061-d",
        "text": "Large encapsulated round yeast cells demonstrating narrow-based budding on India ink preparation",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-062",
    "stem": "Why do lesions of Tinea Versicolor typically appear hypopigmented in individuals with darker skin phototypes?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Malassezia synthesizes dicarboxylic acids (chiefly azelaic acid), which act as competitive inhibitors of tyrosinase and exert direct cytotoxic effects on hyperactive melanocytes, producing characteristic pale hypopigmented patches.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-062-e",
        "text": "The dense fungal cellular aggregates absorb all incident ultraviolet light, completely preventing tanning",
        "is_correct": false
      },
      {
        "id": "derm-sba-062-d",
        "text": "Malassezia organisms actively secrete high levels of hydroquinone directly into the surrounding dermis",
        "is_correct": false
      },
      {
        "id": "derm-sba-062-c",
        "text": "The pathogenic fungus produces a potent bleaching chemical compound that oxidizes melanin pigment",
        "is_correct": false
      },
      {
        "id": "derm-sba-062-b",
        "text": "The proliferating fungal mycelia physically scrape resident melanocytes out of the basal layer",
        "is_correct": false
      },
      {
        "id": "derm-sba-062-a",
        "text": "Malassezia produces azelaic acid, which inhibits tyrosinase",
        "is_correct": true
      }
    ]
  },
  {
    "id": "derm-sba-063",
    "stem": "Which clinical physical finding distinguishes Oral Thrush (Pseudomembranous Candidiasis) from Oral Hairy Leukoplakia?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Oral candidiasis presents as white curd-like plaques on buccal mucosa/palate that scrape off easily, exposing an underlying erythematous bleeding base. Oral hairy leukoplakia (EBV in HIV) is fixed to the lateral tongue and cannot be scraped off.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-063-a",
        "text": "Candida plaques can be easily scraped off to reveal a red base",
        "is_correct": true
      },
      {
        "id": "derm-sba-063-d",
        "text": "Oral hairy leukoplakia disappears immediately after topical administration of oral nystatin swish",
        "is_correct": false
      },
      {
        "id": "derm-sba-063-b",
        "text": "Candida pseudomembranous plaques cannot be mechanically scraped off under any clinical circumstances",
        "is_correct": false
      },
      {
        "id": "derm-sba-063-e",
        "text": "Candida pseudomembranous plaques emit a characteristic bright green fluorescence under Wood's lamp",
        "is_correct": false
      },
      {
        "id": "derm-sba-063-c",
        "text": "Candida infection occurs exclusively and uniformly restricted to the lateral borders of the tongue",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-064",
    "stem": "What is the pathognomonic clinical lesion of scabies?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "The pathognomonic lesion of scabies is the burrow: a 2-15 mm thread-like, serpiginous elevated track excavated by the fertilised female mite in the stratum corneum, typically in finger web spaces, flexor wrists, axillae, umbilicus, and genitalia.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-064-e",
        "text": "Burrows",
        "is_correct": true
      },
      {
        "id": "derm-sba-064-d",
        "text": "Circular target lesions",
        "is_correct": false
      },
      {
        "id": "derm-sba-064-c",
        "text": "Violaceous polygonal papules",
        "is_correct": false
      },
      {
        "id": "derm-sba-064-b",
        "text": "Large flaccid bullae",
        "is_correct": false
      },
      {
        "id": "derm-sba-064-a",
        "text": "Tense subepidermal blisters",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-065",
    "stem": "What is the first-line topical treatment of choice for human scabies in adults and children over 2 months of age?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Permethrin 5% cream (neurotoxic to mites via voltage-gated Na+ channels) applied from neck to toes (including scalp in infants/elderly) for 8-14 hours and washed off, repeated after 7 days to kill newly hatched nymphs, is first-line for scabies.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-065-d",
        "text": "Permethrin 5% dermal cream",
        "is_correct": true
      },
      {
        "id": "derm-sba-065-c",
        "text": "Topical 1% hydrocortisone",
        "is_correct": false
      },
      {
        "id": "derm-sba-065-e",
        "text": "Topical clotrimazole 1%",
        "is_correct": false
      },
      {
        "id": "derm-sba-065-b",
        "text": "Oral amoxicillin 500 mg",
        "is_correct": false
      },
      {
        "id": "derm-sba-065-a",
        "text": "Lindane 1% topical lotion",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-066",
    "stem": "In which patient population does crusted (Norwegian) scabies predominantly occur?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Infections",
    "programme": "mbchb",
    "explanation": "Crusted (Norwegian) scabies occurs in impaired cell-mediated immunity (HIV, leukemia, immunosuppression) or inability to scratch: host immune failure allows millions of mites to proliferate under thick, fissured, hyperkeratotic crusts. Highly contagious.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-066-b",
        "text": "Immunocompromised individuals",
        "is_correct": true
      },
      {
        "id": "derm-sba-066-c",
        "text": "Healthy young contact athletes",
        "is_correct": false
      },
      {
        "id": "derm-sba-066-d",
        "text": "Vaginally delivered newborns",
        "is_correct": false
      },
      {
        "id": "derm-sba-066-e",
        "text": "Patients with nickel allergy",
        "is_correct": false
      },
      {
        "id": "derm-sba-066-a",
        "text": "Elderly with knee arthritis",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-067",
    "stem": "What is the single MOST common cutaneous malignant neoplasm in humans?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "Basal cell carcinoma (BCC) is the most common cancer in humans, accounting for ~75-80% of all non-melanoma skin cancers. It arises from the basal layer of the epidermis/follicular appendages and rarely metastasizes (<0.1%).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-067-a",
        "text": "Basal Cell Carcinoma (BCC)",
        "is_correct": true
      },
      {
        "id": "derm-sba-067-e",
        "text": "Kaposi Sarcoma",
        "is_correct": false
      },
      {
        "id": "derm-sba-067-b",
        "text": "Squamous Cell Carcinoma (SCC)",
        "is_correct": false
      },
      {
        "id": "derm-sba-067-c",
        "text": "Malignant Melanoma",
        "is_correct": false
      },
      {
        "id": "derm-sba-067-d",
        "text": "Mycosis Fungoides (Cutaneous T-cell lymphoma)",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-068",
    "stem": "What is the classic clinical appearance of a nodular basal cell carcinoma?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "Nodular BCC classically appears on sun-exposed head and neck as a translucent, waxy, pearly nodule with rolled borders, central ulceration or depression ('rodent ulcer'), and arborizing branching telangiectatic vessels.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-068-e",
        "text": "A translucent pearly papule",
        "is_correct": true
      },
      {
        "id": "derm-sba-068-a",
        "text": "A hyperkeratotic lip plaque",
        "is_correct": false
      },
      {
        "id": "derm-sba-068-c",
        "text": "An asymmetrical pigmented macule",
        "is_correct": false
      },
      {
        "id": "derm-sba-068-b",
        "text": "A soft pedunculated polyp",
        "is_correct": false
      },
      {
        "id": "derm-sba-068-d",
        "text": "A rapidly enlarging nodule",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-069",
    "stem": "What pathognomonic histological features define basal cell carcinoma on microscopic biopsy?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "BCC histology: lobules/nests of uniform basophilic cells with high N/C ratios, peripheral palisading of nuclei at the periphery of tumor nests, mucinous stroma, and characteristic retraction artifact (clefting) separating the tumor from stroma.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-069-a",
        "text": "Basaloid nests with palisading",
        "is_correct": true
      },
      {
        "id": "derm-sba-069-d",
        "text": "Squamous cells with pearls",
        "is_correct": false
      },
      {
        "id": "derm-sba-069-e",
        "text": "Pagetoid atypical melanocytes",
        "is_correct": false
      },
      {
        "id": "derm-sba-069-b",
        "text": "Spindle cell vascular slits",
        "is_correct": false
      },
      {
        "id": "derm-sba-069-c",
        "text": "T-lymphocyte microabscesses",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-070",
    "stem": "The genetic pathogenesis of basal cell carcinoma is overwhelmingly driven by dysregulation of which molecular signalling pathway?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "Over 90% of sporadic BCCs and Gorlin syndrome (nevoid BCC syndrome) harbor mutations in the Hedgehog pathway: PTCH1 normally inhibits Smoothened (SMO). Loss of PTCH1 releases SMO, constitutively activating GLI transcription factors.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-070-a",
        "text": "Hedgehog signalling pathway",
        "is_correct": true
      },
      {
        "id": "derm-sba-070-b",
        "text": "MAP kinase pathway",
        "is_correct": false
      },
      {
        "id": "derm-sba-070-c",
        "text": "Wnt beta-catenin pathway",
        "is_correct": false
      },
      {
        "id": "derm-sba-070-e",
        "text": "Notch receptor pathway",
        "is_correct": false
      },
      {
        "id": "derm-sba-070-d",
        "text": "PI3K Akt kinase pathway",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-071",
    "stem": "Actinic keratosis is a premalignant cutaneous lesion that represents a precursor to which skin cancer?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "Actinic keratoses are UV-induced premalignant intraepithelial dysplasias of keratinocytes (sandpaper-like rough scaly macules on sun-damaged skin), carrying a continuous annual risk of transformation (~0.1-1% per lesion per year) into invasive SCC.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-071-c",
        "text": "Squamous cell carcinoma",
        "is_correct": true
      },
      {
        "id": "derm-sba-071-a",
        "text": "Basal cell carcinoma",
        "is_correct": false
      },
      {
        "id": "derm-sba-071-d",
        "text": "Malignant melanoma",
        "is_correct": false
      },
      {
        "id": "derm-sba-071-b",
        "text": "Merkel cell carcinoma",
        "is_correct": false
      },
      {
        "id": "derm-sba-071-e",
        "text": "Dermatofibrosarcoma",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-072",
    "stem": "What are the pathognomonic histological features of invasive squamous cell carcinoma of the skin?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "Invasive SCC is characterized by nests and sheets of atypical pleomorphic keratinocytes invading past the basement membrane into the dermis, featuring eosinophilic keratin pearls, squamous eddies, and visible desmosomal intercellular bridges.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-072-a",
        "text": "Squamous cells with pearls",
        "is_correct": true
      },
      {
        "id": "derm-sba-072-b",
        "text": "Basaloid nests with clefts",
        "is_correct": false
      },
      {
        "id": "derm-sba-072-c",
        "text": "Melanocytic neural spread",
        "is_correct": false
      },
      {
        "id": "derm-sba-072-d",
        "text": "Spindle cells with granules",
        "is_correct": false
      },
      {
        "id": "derm-sba-072-e",
        "text": "Benign lymphatic vessels",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-073",
    "stem": "What characterizes keratoacanthoma as a distinctive cutaneous neoplasm?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "Keratoacanthoma (regarded as a well-differentiated variant of SCC) grows rapidly over 4-6 weeks to form a crateriform nodule with a central volcanic keratin-filled plug, followed by stabilization and potential spontaneous involution over months.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-073-c",
        "text": "A crateriform nodule",
        "is_correct": true
      },
      {
        "id": "derm-sba-073-b",
        "text": "A slow-growing nodule",
        "is_correct": false
      },
      {
        "id": "derm-sba-073-e",
        "text": "An asymmetric macule",
        "is_correct": false
      },
      {
        "id": "derm-sba-073-d",
        "text": "A compressible cyst",
        "is_correct": false
      },
      {
        "id": "derm-sba-073-a",
        "text": "An itchy wheal eruption",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-074",
    "stem": "What does the 'ABCDE' rule for the clinical detection of malignant melanoma stand for?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "The clinical ABCDE rule for early melanoma detection: Asymmetry (one half does not match the other), Border (irregular, scalloped, notched), Color (variegated: brown, black, blue, red, white), Diameter (>6 mm, pencil eraser), and Evolution (enlarging/changing).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-074-a",
        "text": "Asymmetry and evolution",
        "is_correct": true
      },
      {
        "id": "derm-sba-074-b",
        "text": "Age and bleeding depth",
        "is_correct": false
      },
      {
        "id": "derm-sba-074-d",
        "text": "Acanthosis and clefting",
        "is_correct": false
      },
      {
        "id": "derm-sba-074-c",
        "text": "Arteriolar encapsulation",
        "is_correct": false
      },
      {
        "id": "derm-sba-074-e",
        "text": "Acute blistering exophytic",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-075",
    "stem": "What is the single most powerful histological prognostic predictor of survival and metastatic potential in localized primary cutaneous melanoma?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "Breslow thickness (measured in mm using an ocular micrometer) is the single most important microstaging and prognostic factor for primary cutaneous melanoma, dictating surgical excision margins (1-2 cm) and sentinel lymph node biopsy indications (>0.8-1.0 mm).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-075-a",
        "text": "Breslow tumor depth",
        "is_correct": true
      },
      {
        "id": "derm-sba-075-c",
        "text": "Clark invasion level",
        "is_correct": false
      },
      {
        "id": "derm-sba-075-b",
        "text": "Tumor ulceration status",
        "is_correct": false
      },
      {
        "id": "derm-sba-075-d",
        "text": "Pigment surface area",
        "is_correct": false
      },
      {
        "id": "derm-sba-075-e",
        "text": "Patient age and gender",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-076",
    "stem": "Which oncogenic driver mutation is present in approximately 40 to 50% of cutaneous melanomas, making them susceptible to targeted kinase inhibitor therapy?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "~50% of cutaneous melanomas harbor an activating point mutation in BRAF (valine-to-glutamic acid at codon 600, V600E), causing constitutive BRAF/MEK/ERK signalling, targeted therapeutically with BRAF inhibitors (vemurafenib, dabrafenib) + MEK inhibitors.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-076-a",
        "text": "BRAF V600E mutation",
        "is_correct": true
      },
      {
        "id": "derm-sba-076-b",
        "text": "EGFR exon 19 deletion",
        "is_correct": false
      },
      {
        "id": "derm-sba-076-e",
        "text": "KRAS G12D point mutation",
        "is_correct": false
      },
      {
        "id": "derm-sba-076-c",
        "text": "BCR-ABL1 fusion kinase",
        "is_correct": false
      },
      {
        "id": "derm-sba-076-d",
        "text": "KIT exon 11 mutation",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-077",
    "stem": "What is the characteristic clinical presentation of lentigo maligna melanoma, and in which population is it most commonly diagnosed?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "Lentigo maligna is melanoma in situ arising on chronically sun-damaged skin (head, neck, face) of elderly patients. It undergoes prolonged horizontal (radial) growth as a flat, irregular, mottled freckle-like patch before developing vertical invasion.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-077-d",
        "text": "Sun-damaged facial macule",
        "is_correct": true
      },
      {
        "id": "derm-sba-077-a",
        "text": "Truncal blue-black nodule",
        "is_correct": false
      },
      {
        "id": "derm-sba-077-b",
        "text": "Subungual hallux band",
        "is_correct": false
      },
      {
        "id": "derm-sba-077-e",
        "text": "Palmar bleeding purpura",
        "is_correct": false
      },
      {
        "id": "derm-sba-077-c",
        "text": "Congenital bathing nevus",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-078",
    "stem": "What makes acral lentiginous melanoma distinctive compared to other melanoma subtypes?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "Acral lentiginous melanoma occurs on non-hair-bearing palmar and plantar surfaces and subungually. It is NOT related to UV exposure, occurs with equal absolute incidence across all races, but constitutes up to 60-70% of melanomas in African populations.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-078-c",
        "text": "Palms and soles location",
        "is_correct": true
      },
      {
        "id": "derm-sba-078-b",
        "text": "Childhood sunburn cause",
        "is_correct": false
      },
      {
        "id": "derm-sba-078-d",
        "text": "Ultraviolet B radiation",
        "is_correct": false
      },
      {
        "id": "derm-sba-078-e",
        "text": "Red-hair skin phenotype",
        "is_correct": false
      },
      {
        "id": "derm-sba-078-a",
        "text": "Spontaneous regression",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-079",
    "stem": "What does Hutchinson's sign in malignant melanoma refer to?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "In oncology, Hutchinson's sign is periungual spread of melanin pigment from a longitudinal melanonychia onto the proximal or lateral nail folds, strongly indicating malignant subungual melanoma (rather than benign nail matrix lentigo).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-079-a",
        "text": "Periungual skin pigment",
        "is_correct": true
      },
      {
        "id": "derm-sba-079-e",
        "text": "Nasal tip viral vesicles",
        "is_correct": false
      },
      {
        "id": "derm-sba-079-b",
        "text": "Lip ulceration borders",
        "is_correct": false
      },
      {
        "id": "derm-sba-079-c",
        "text": "Halo nevus depigmentation",
        "is_correct": false
      },
      {
        "id": "derm-sba-079-d",
        "text": "Iris freckle formation",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-080",
    "stem": "Which clinical presentation is most characteristic of a seborrheic keratosis?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "Seborrheic keratoses are very common, benign, clonal epidermal tumors (often with FGFR3 or PIK3CA mutations). Grossly: 'stuck-on' waxy, greasy, brownish-black papules/plaques with microscopic horn pseudocysts and invaginated keratin.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-080-a",
        "text": "A waxy, hyperkeratotic brown plaque with horn pseudocysts",
        "is_correct": true
      },
      {
        "id": "derm-sba-080-b",
        "text": "A shiny translucent nodule with telangiectasias that bleeds repeatedly",
        "is_correct": false
      },
      {
        "id": "derm-sba-080-c",
        "text": "A rapidly ulcerating crateriform nodule on the lower lip",
        "is_correct": false
      },
      {
        "id": "derm-sba-080-d",
        "text": "A firm subcutaneous rubbery cyst with a central punctum",
        "is_correct": false
      },
      {
        "id": "derm-sba-080-e",
        "text": "An erythematous scaling plaque with silvery micaceous scale on the elbow",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-081",
    "stem": "The sudden eruption of hundreds of itchy seborrheic keratoses on the trunk, known as the sign of Leser-Trélat, serves as a paraneoplastic cutaneous marker for which condition?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "The sign of Leser-Trélat is the sudden explosive appearance of multiple seborrheic keratoses on the torso, often accompanied by acanthosis nigricans, representing a paraneoplastic response to tumor-secreted TGF-alpha from occult gastric adenocarcinoma.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-081-a",
        "text": "Internal gastrointestinal adenocarcinoma",
        "is_correct": true
      },
      {
        "id": "derm-sba-081-c",
        "text": "Multiple myeloma of the bone marrow",
        "is_correct": false
      },
      {
        "id": "derm-sba-081-b",
        "text": "Basal cell carcinoma of the facial skin",
        "is_correct": false
      },
      {
        "id": "derm-sba-081-e",
        "text": "Chronic lymphocytic leukemia of blood",
        "is_correct": false
      },
      {
        "id": "derm-sba-081-d",
        "text": "Benign prostatic hyperplasia of prostate",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-082",
    "stem": "When acanthosis nigricans appears suddenly, severely, and extensively in a non-obese older adult, what underlying diagnosis should be suspected?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "While benign acanthosis nigricans is common in obesity, insulin resistance, and PCOS, sudden extensive, rapidly progressive velvety hyperpigmentation (especially involving mucosal lips/palms - 'tripe palms') signifies malignant AN (paraneoplastic GI adenocarcinoma).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-082-e",
        "text": "Adverse drug reaction to high-dose nicotinic acid",
        "is_correct": false
      },
      {
        "id": "derm-sba-082-d",
        "text": "Endocrine disorder involving polycystic ovary syndrome",
        "is_correct": false
      },
      {
        "id": "derm-sba-082-a",
        "text": "Malignant acanthosis nigricans associated with gastric adenocarcinoma",
        "is_correct": true
      },
      {
        "id": "derm-sba-082-b",
        "text": "Severe underlying insulin resistance and type 2 diabetes",
        "is_correct": false
      },
      {
        "id": "derm-sba-082-c",
        "text": "Congenital adrenal hyperplasia with 21-hydroxylase deficiency",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-083",
    "stem": "Mycosis fungoides, the most common form of cutaneous T-cell lymphoma, is characterized histologically by which feature?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "Mycosis fungoides (cutaneous T-cell lymphoma) progresses through patch, plaque, and tumor stages: neoplastic CD4+ T-cells home to the epidermis (epidermotropism) with cerebriform nuclei, forming pathognomonic intraepidermal Pautrier microabscesses.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-083-d",
        "text": "Massive invasion of the subcutis by anaplastic spindle cells producing osteoid",
        "is_correct": false
      },
      {
        "id": "derm-sba-083-e",
        "text": "Extracellular deposition of amorphous amyloid fibrils staining with Congo red",
        "is_correct": false
      },
      {
        "id": "derm-sba-083-b",
        "text": "Dense collections of neutrophils in the stratum corneum forming Munro microabscesses",
        "is_correct": false
      },
      {
        "id": "derm-sba-083-a",
        "text": "Epidermotropic atypical lymphocytes forming intraepidermal Pautrier microabscesses",
        "is_correct": true
      },
      {
        "id": "derm-sba-083-c",
        "text": "Infiltration of the dermis by atypical CD20+ B-lymphocytes in germinal centers",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-084",
    "stem": "Sézary syndrome is defined by which classic clinical triad of findings?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "Sézary syndrome is the leukemic form of CTCL: 1) erythroderma covering >80% body surface area; 2) generalized lymphadenopathy; 3) clonally identical malignant CD4+ T-cells with grooved, folded 'cerebriform' nuclei (Sézary cells) in peripheral blood.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-084-a",
        "text": "Generalized erythroderma, lymphadenopathy, and circulating Sézary cells",
        "is_correct": true
      },
      {
        "id": "derm-sba-084-b",
        "text": "Severe nodulocystic acne, alopecia totalis, and hypercalcemia",
        "is_correct": false
      },
      {
        "id": "derm-sba-084-e",
        "text": "Tense bullous pemphigoid, eosinophilia, and renal failure",
        "is_correct": false
      },
      {
        "id": "derm-sba-084-c",
        "text": "Psoriatic arthritis, anterior uveitis, and urethritis",
        "is_correct": false
      },
      {
        "id": "derm-sba-084-d",
        "text": "Targetoid skin lesions, mucosal ulcerations, and high fever",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-085",
    "stem": "Kaposi sarcoma is a vascular neoplasm caused by infection with which viral pathogen?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "Kaposi sarcoma is driven by HHV-8 (KSHV). The virus infects endothelial cells, promoting aberrant angiogenesis, spindle cell proliferation, and slit-like vascular spaces through viral GPCR and LANA proteins.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-085-a",
        "text": "Human herpesvirus 8",
        "is_correct": true
      },
      {
        "id": "derm-sba-085-d",
        "text": "Cytomegalovirus infection",
        "is_correct": false
      },
      {
        "id": "derm-sba-085-b",
        "text": "Human papillomavirus type 16",
        "is_correct": false
      },
      {
        "id": "derm-sba-085-c",
        "text": "Epstein-barr viral pathogen",
        "is_correct": false
      },
      {
        "id": "derm-sba-085-e",
        "text": "Human T-lymphotropic virus 1",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-086",
    "stem": "What are the four recognized epidemiological forms of Kaposi sarcoma?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "Kaposi sarcoma has 4 distinct clinical settings: 1) Classic (elderly Ashkenazi/Mediterranean men, indolent on lower legs); 2) Endemic (African, aggressive in children); 3) Epidemic (AIDS-defining, aggressive systemic/visceral spread); 4) Iatrogenic (organ transplant).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-086-e",
        "text": "Oral, genital, pulmonary, and gastrointestinal exclusively",
        "is_correct": false
      },
      {
        "id": "derm-sba-086-d",
        "text": "Bacterial, viral, fungal, and parasitic types",
        "is_correct": false
      },
      {
        "id": "derm-sba-086-c",
        "text": "Superficial, nodular, acral, and lentiginous forms",
        "is_correct": false
      },
      {
        "id": "derm-sba-086-b",
        "text": "Congenital, perinatal, adolescent, and senile variants",
        "is_correct": false
      },
      {
        "id": "derm-sba-086-a",
        "text": "Classic, endemic, epidemic, and iatrogenic variants",
        "is_correct": true
      }
    ]
  },
  {
    "id": "derm-sba-087",
    "stem": "What is the characteristic histological appearance of Kaposi sarcoma on skin biopsy?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "Kaposi sarcoma features fascicles of spindle-shaped endothelial cells forming jagged, slit-like vascular spaces without true endothelial lining; extravasated red blood cells, hemosiderin-laden macrophages, and eosinophilic hyaline globules are characteristic.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-087-e",
        "text": "Dense granulomas with central caseation and Langhans giant cells",
        "is_correct": false
      },
      {
        "id": "derm-sba-087-a",
        "text": "Spindle cells forming slit-like vascular channels with red blood cell extravasation",
        "is_correct": true
      },
      {
        "id": "derm-sba-087-b",
        "text": "Nests of squamous cells with keratin pearls invading deep reticular dermis",
        "is_correct": false
      },
      {
        "id": "derm-sba-087-c",
        "text": "Sheets of malignant round blue cells with Homer-Wright pseudorosettes",
        "is_correct": false
      },
      {
        "id": "derm-sba-087-d",
        "text": "Atypical melanocytes invading lymphatic channels in a pagetoid pattern",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-088",
    "stem": "A dermatofibroma typically displays which characteristic physical examination sign when compressed laterally?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Skin Tumours",
    "programme": "mbchb",
    "explanation": "A dermatofibroma is a firm, hyperpigmented dermal papule/nodule on the extremities of adults. Pinching the margins produces a central dimple ('dimple sign' / 'buttonhole sign') because the fibrous lesion is tethered to the underlying subcutaneous tissue.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-088-a",
        "text": "The dimple sign",
        "is_correct": true
      },
      {
        "id": "derm-sba-088-b",
        "text": "The Auspitz sign",
        "is_correct": false
      },
      {
        "id": "derm-sba-088-e",
        "text": "The Crowe sign",
        "is_correct": false
      },
      {
        "id": "derm-sba-088-d",
        "text": "The Darier sign",
        "is_correct": false
      },
      {
        "id": "derm-sba-088-c",
        "text": "The Nikolsky sign",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-089",
    "stem": "What is the primary autoantigen and anatomical level of blister cleavage in pemphigus vulgaris?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Pemphigus vulgaris involves pathogenic IgG against desmoglein-3 (mucosal-dominant) and desmoglein-1 (mucocutaneous). Loss of desmosomal adhesion causes suprabasal acantholysis, creating flaccid intraepidermal blisters and erosions (tombstone pattern).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-089-d",
        "text": "Tissue transglutaminase antibodies producing subepidermal microabscesses",
        "is_correct": false
      },
      {
        "id": "derm-sba-089-a",
        "text": "Desmoglein antibodies producing intraepidermal suprabasal acantholysis",
        "is_correct": true
      },
      {
        "id": "derm-sba-089-b",
        "text": "BP180 and BP230 antibodies producing subepidermal blistering",
        "is_correct": false
      },
      {
        "id": "derm-sba-089-c",
        "text": "Type VII collagen antibodies producing dermolytic cleavage",
        "is_correct": false
      },
      {
        "id": "derm-sba-089-e",
        "text": "Laminin-332 antibodies producing mucosal scarring",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-090",
    "stem": "What is the diagnostic direct immunofluorescence pattern seen in pemphigus vulgaris?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Direct immunofluorescence in pemphigus vulgaris demonstrates IgG (and often C3) bound to cell surfaces of keratinocytes throughout the epidermis in a characteristic intercellular 'fishnet' or 'chicken-wire' pattern.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-090-c",
        "text": "Granular deposition of IgA in the dermal papillae",
        "is_correct": false
      },
      {
        "id": "derm-sba-090-d",
        "text": "Linear deposition of IgA along the basement membrane",
        "is_correct": false
      },
      {
        "id": "derm-sba-090-b",
        "text": "Continuous linear deposition of IgG along dermo-epidermal junction",
        "is_correct": false
      },
      {
        "id": "derm-sba-090-e",
        "text": "Subepidermal lumpy-bumpy deposition of IgM immunoglobulins",
        "is_correct": false
      },
      {
        "id": "derm-sba-090-a",
        "text": "Intercellular fishnet deposition of IgG throughout epidermis",
        "is_correct": true
      }
    ]
  },
  {
    "id": "derm-sba-091",
    "stem": "In bullous pemphigoid, autoantibodies target which proteins and produce what type of blisters?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Bullous pemphigoid involves autoantibodies targeting hemidesmosomal BP180/BP230. Complement activation recruits eosinophils, releasing proteases that cleave the basement membrane, forming large, tense subepidermal blisters that do not rupture easily.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-091-a",
        "text": "BP180 and BP230 proteins producing tense subepidermal bullae",
        "is_correct": true
      },
      {
        "id": "derm-sba-091-e",
        "text": "Laminin gamma-1 proteins producing oral mucosal ulcerations",
        "is_correct": false
      },
      {
        "id": "derm-sba-091-d",
        "text": "Tissue transglutaminase-3 producing grouped vesicles on elbows",
        "is_correct": false
      },
      {
        "id": "derm-sba-091-b",
        "text": "Desmoglein-1 in desmosomes producing flaccid intraepidermal bullae",
        "is_correct": false
      },
      {
        "id": "derm-sba-091-c",
        "text": "Type VII collagen producing scarring mechanobullous fragility",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-092",
    "stem": "What is the characteristic direct immunofluorescence finding in bullous pemphigoid?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Direct immunofluorescence in bullous pemphigoid reveals continuous, clean linear ribbon-like staining of IgG and C3 along the dermo-epidermal junction (BMZ), reflecting hemidesmosomal targeting.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-092-e",
        "text": "Complete absence of any immunoreactants on frozen sections",
        "is_correct": false
      },
      {
        "id": "derm-sba-092-a",
        "text": "Continuous linear deposition of IgG and C3 along basement membrane",
        "is_correct": true
      },
      {
        "id": "derm-sba-092-b",
        "text": "Intercellular fishnet deposition of IgG throughout epidermis",
        "is_correct": false
      },
      {
        "id": "derm-sba-092-c",
        "text": "Granular deposition of IgA clustered at dermal papillae tips",
        "is_correct": false
      },
      {
        "id": "derm-sba-092-d",
        "text": "Band-like deposition of IgM and C3 in follicular infundibula",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-093",
    "stem": "Dermatitis herpetiformis is an intensely pruritic blistering disorder that is pathognomonically linked to which systemic disease?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Dermatitis herpetiformis is the cutaneous manifestation of celiac disease (present in virtually 100% of patients on biopsy, though often asymptomatic GI). IgA antibodies against epidermal transglutaminase (eTG-3) cross-react with tissue transglutaminase.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-093-a",
        "text": "Celiac disease",
        "is_correct": true
      },
      {
        "id": "derm-sba-093-e",
        "text": "Pernicious anemia",
        "is_correct": false
      },
      {
        "id": "derm-sba-093-b",
        "text": "Ulcerative colitis",
        "is_correct": false
      },
      {
        "id": "derm-sba-093-c",
        "text": "Crohn disease",
        "is_correct": false
      },
      {
        "id": "derm-sba-093-d",
        "text": "Primary biliary cholangitis",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-094",
    "stem": "What is the clinical distribution and pathognomonic direct immunofluorescence pattern of dermatitis herpetiformis?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Dermatitis herpetiformis presents with intense burning pruritus, grouped vesicles, and excoriations on extensor surfaces (elbows, knees, buttocks). Biopsy of perilesional skin shows pathognomonic granular IgA deposits clustered at the tips of dermal papillae.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-094-c",
        "text": "Targetoid palmoplantar lesions with perivascular IgM deposits",
        "is_correct": false
      },
      {
        "id": "derm-sba-094-e",
        "text": "Widespread erythema with fine scale and negative staining",
        "is_correct": false
      },
      {
        "id": "derm-sba-094-b",
        "text": "Asymmetric flaccid bullae with linear basement membrane IgG",
        "is_correct": false
      },
      {
        "id": "derm-sba-094-a",
        "text": "Grouped extensor papulovesicles with granular dermal papillary IgA",
        "is_correct": true
      },
      {
        "id": "derm-sba-094-d",
        "text": "Diffuse mucosal ulcerations with intercellular IgG deposits",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-095",
    "stem": "What is the first-line pharmacological treatment to rapidly control the intense pruritus and lesions of dermatitis herpetiformis, combined with a lifelong strict gluten-free diet?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Dapsone halts neutrophil recruitment into dermal papillae, providing dramatic relief of pruritus and clearing blisters within 24-48 hours. A lifelong strict gluten-free diet is essential to treat underlying enteropathy and eventually taper off dapsone.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-095-a",
        "text": "Dapsone",
        "is_correct": true
      },
      {
        "id": "derm-sba-095-b",
        "text": "High-dose oral prednisone",
        "is_correct": false
      },
      {
        "id": "derm-sba-095-d",
        "text": "Topical permethrin cream",
        "is_correct": false
      },
      {
        "id": "derm-sba-095-e",
        "text": "Intravenous immunoglobulin",
        "is_correct": false
      },
      {
        "id": "derm-sba-095-c",
        "text": "Oral methotrexate",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-096",
    "stem": "Before initiating dapsone therapy, which laboratory test must be checked to prevent life-threatening acute hemolytic anemia?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Dapsone induces oxidative stress in erythrocytes. In patients with G6PD deficiency, dapsone causes severe, potentially fatal acute Coombs-negative hemolytic anemia and marked methemoglobinemia, mandating pre-treatment G6PD testing.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-096-a",
        "text": "Glucose-6-phosphate dehydrogenase",
        "is_correct": true
      },
      {
        "id": "derm-sba-096-c",
        "text": "Serum ferritin level",
        "is_correct": false
      },
      {
        "id": "derm-sba-096-d",
        "text": "Coagulation profile",
        "is_correct": false
      },
      {
        "id": "derm-sba-096-e",
        "text": "Thyroid-stimulating hormone",
        "is_correct": false
      },
      {
        "id": "derm-sba-096-b",
        "text": "HLA-B*5701 genotype screening",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-097",
    "stem": "Pemphigus foliaceus is a superficial autoimmune blistering disease that spares mucous membranes because autoantibodies selectively target which epidermal structure?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Desmoglein-1 is expressed in the upper epidermis but is minimally expressed in oral mucosa. In pemphigus foliaceus, autoantibodies target desmoglein-1 exclusively, producing subcorneal flaccid blisters and cornflake-like scales with complete sparing of mucous membranes.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-097-d",
        "text": "Desmoglein-1",
        "is_correct": true
      },
      {
        "id": "derm-sba-097-a",
        "text": "Desmoglein-3",
        "is_correct": false
      },
      {
        "id": "derm-sba-097-c",
        "text": "BP180 and BP230",
        "is_correct": false
      },
      {
        "id": "derm-sba-097-e",
        "text": "Laminin-332",
        "is_correct": false
      },
      {
        "id": "derm-sba-097-b",
        "text": "Type IV collagen",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-098",
    "stem": "What is the classic clinical and morphological presentation of discoid lupus erythematosus?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Discoid LE (chronic cutaneous lupus) features disk-like indurated plaques with adherent hyperkeratosis, carpet-tack spines on undersurface of scale, telangiectasias, follicular plugging, and central hypopigmented scarring with permanent cicatricial alopecia.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-098-e",
        "text": "Disk-shaped plaques with scale",
        "is_correct": true
      },
      {
        "id": "derm-sba-098-d",
        "text": "Diffuse non-scarring alopecia",
        "is_correct": false
      },
      {
        "id": "derm-sba-098-c",
        "text": "Transient malar butterfly rash",
        "is_correct": false
      },
      {
        "id": "derm-sba-098-b",
        "text": "Tense bullous sun-exposed lesions",
        "is_correct": false
      },
      {
        "id": "derm-sba-098-a",
        "text": "Target-like acral skin plaques",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-099",
    "stem": "The classic acute cutaneous lupus erythematosus malar rash is distinguished from rosacea by which clinical feature?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "The ACLE malar butterfly rash spans across the bridge of the nose and bilateral malar cheeks, characteristically sparing the nasolabial folds (which are in the shadow of the nose, unlike rosacea which affects nasolabial folds).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-099-a",
        "text": "Sparing the nasolabial folds",
        "is_correct": true
      },
      {
        "id": "derm-sba-099-d",
        "text": "Occurring exclusively in men",
        "is_correct": false
      },
      {
        "id": "derm-sba-099-b",
        "text": "Presenting with comedones",
        "is_correct": false
      },
      {
        "id": "derm-sba-099-c",
        "text": "Scarring cartilage rapidly",
        "is_correct": false
      },
      {
        "id": "derm-sba-099-e",
        "text": "Disappearing in sunlight",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-100",
    "stem": "Subacute cutaneous lupus erythematosus presents with photosensitive scaling plaques and is strongly associated with which circulating autoantibodies?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "SCLE (frequently drug-induced by PPIs, thiazides, or terbinafine) presents with non-scarring annular or psoriasiform plaques in sun-exposed areas, and >85% of patients carry circulating anti-Ro/SSA antibodies.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-100-b",
        "text": "Anti-Ro and anti-La antibodies",
        "is_correct": true
      },
      {
        "id": "derm-sba-100-d",
        "text": "Anti-double-stranded DNA antibodies",
        "is_correct": false
      },
      {
        "id": "derm-sba-100-a",
        "text": "Anti-Smith antibodies alone",
        "is_correct": false
      },
      {
        "id": "derm-sba-100-c",
        "text": "Anti-centromere antibodies",
        "is_correct": false
      },
      {
        "id": "derm-sba-100-e",
        "text": "Anti-topoisomerase antibodies",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-101",
    "stem": "Neonatal lupus erythematosus is caused by transplacental maternal antibodies which can cause which permanent, life-threatening cardiac complication?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Maternal anti-Ro/SSA and anti-La/SSB IgG antibodies cross the placenta and trigger autoimmune destruction and calcification of the fetal AV node and bundle of His, causing permanent congenital complete heart block requiring a permanent pacemaker.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-101-b",
        "text": "Complete atrioventricular block",
        "is_correct": true
      },
      {
        "id": "derm-sba-101-e",
        "text": "Tetralogy of Fallot",
        "is_correct": false
      },
      {
        "id": "derm-sba-101-a",
        "text": "Coarctation of the aorta",
        "is_correct": false
      },
      {
        "id": "derm-sba-101-d",
        "text": "Patent ductus arteriosus",
        "is_correct": false
      },
      {
        "id": "derm-sba-101-c",
        "text": "Ventricular septal defect",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-102",
    "stem": "Vitiligo is an acquired autoimmune skin disorder primarily characterized by which pathological mechanism?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Vitiligo is an autoimmune condition in which autoreactive cytotoxic CD8+ T-lymphocytes target and destroy epidermal melanocytes, causing complete loss of pigment (macules fluorescing chalky white under Wood's lamp).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-102-c",
        "text": "Autoimmune melanocyte destruction",
        "is_correct": true
      },
      {
        "id": "derm-sba-102-d",
        "text": "Congenital absence of tyrosinase",
        "is_correct": false
      },
      {
        "id": "derm-sba-102-b",
        "text": "Fungal stratum corneum infection",
        "is_correct": false
      },
      {
        "id": "derm-sba-102-a",
        "text": "Dermal lipid-laden macrophage accumulation",
        "is_correct": false
      },
      {
        "id": "derm-sba-102-e",
        "text": "Excessive epidermal melanin production",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-103",
    "stem": "Alopecia areata is an autoimmune condition targeting anagen-phase hair follicles, clinically characterized by which presentation?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Alopecia areata is an autoimmune attack (breakdown of hair follicle immune privilege by CD8+ T-cells) causing smooth, non-scarring bald patches with visible follicular openings. At the periphery, short, broken 'exclamation point' hairs (tapered proximally) are diagnostic.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-103-e",
        "text": "Round patches of hair loss",
        "is_correct": true
      },
      {
        "id": "derm-sba-103-d",
        "text": "Diffuse scarring scalp atrophy",
        "is_correct": false
      },
      {
        "id": "derm-sba-103-b",
        "text": "Gradual bitemporal hair thinning",
        "is_correct": false
      },
      {
        "id": "derm-sba-103-a",
        "text": "Trichotillomania broken hairs",
        "is_correct": false
      },
      {
        "id": "derm-sba-103-c",
        "text": "Scalp hair loss with scaling",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-104",
    "stem": "Morphea or localized scleroderma is distinguished from systemic sclerosis by which defining clinical feature?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Morphea is localized sclerosis of the skin (circumscribed, linear, or generalized ivory-colored sclerotic plaques with violaceous borders), lacking systemic internal organ fibrosis, Raynaud's phenomenon, or systemic sclerosis autoantibodies (anti-Scl-70/centromere).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-104-d",
        "text": "Skin-confined tissue involvement",
        "is_correct": true
      },
      {
        "id": "derm-sba-104-c",
        "text": "Fatal pulmonary hypertension",
        "is_correct": false
      },
      {
        "id": "derm-sba-104-b",
        "text": "Borrelia burgdorferi infection",
        "is_correct": false
      },
      {
        "id": "derm-sba-104-e",
        "text": "Neonatal male presentation",
        "is_correct": false
      },
      {
        "id": "derm-sba-104-a",
        "text": "Symmetric joint destruction",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-105",
    "stem": "What are the clinical components of the CREST syndrome variant of limited cutaneous systemic sclerosis?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "CREST syndrome (limited cutaneous systemic sclerosis) features: Calcinosis cutis, Raynaud phenomenon, Esophageal dysmotility, Sclerodactyly, and Telangiectasia. Strongly associated with Anti-Centromere antibodies.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-105-c",
        "text": "Calcinosis, Raynaud, Esophagus, Sclerodactyly, Telangiectasia",
        "is_correct": true
      },
      {
        "id": "derm-sba-105-d",
        "text": "Colitis, Rash, Eosinophilia, Splenomegaly, Thrombocytopenia",
        "is_correct": false
      },
      {
        "id": "derm-sba-105-b",
        "text": "Cataracts, Retinopathy, Endocarditis, Stroke, Tremor",
        "is_correct": false
      },
      {
        "id": "derm-sba-105-a",
        "text": "Cerebritis, Renal failure, Erythema, Synovitis, Thyroiditis",
        "is_correct": false
      },
      {
        "id": "derm-sba-105-e",
        "text": "Cirrhosis, Rickets, Emphysema, Seizures, Tachycardia",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-106",
    "stem": "Gottron's papules and Gottron's sign are pathognomonic cutaneous hallmarks of dermatomyositis found in which anatomical location?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Gottron papules are violaceous, flat-topped papules and plaques over the dorsal MCP and PIP joints, pathognomonic of Dermatomyositis (associated with proximal muscle weakness, elevated CK, and an increased risk of internal adenocarcinoma in adults).",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-106-d",
        "text": "Dorsal hand joint surfaces",
        "is_correct": true
      },
      {
        "id": "derm-sba-106-c",
        "text": "Extensor forearm surfaces",
        "is_correct": false
      },
      {
        "id": "derm-sba-106-e",
        "text": "Anterior shin surfaces",
        "is_correct": false
      },
      {
        "id": "derm-sba-106-a",
        "text": "Palms and soles surfaces",
        "is_correct": false
      },
      {
        "id": "derm-sba-106-b",
        "text": "Bilateral axillae surfaces",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-107",
    "stem": "The heliotrope rash seen in patients with dermatomyositis is clinically characterized by which finding?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "The heliotrope rash is a characteristic violaceous/purple discoloration of the upper eyelids (named after the heliotrope flower), frequently accompanied by periorbital swelling, pathognomonic of Dermatomyositis.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-107-a",
        "text": "Violaceous upper eyelid erythema",
        "is_correct": true
      },
      {
        "id": "derm-sba-107-b",
        "text": "Malar rash sparing eyelids",
        "is_correct": false
      },
      {
        "id": "derm-sba-107-c",
        "text": "Annular scaling trunk plaque",
        "is_correct": false
      },
      {
        "id": "derm-sba-107-d",
        "text": "Linear forehead hyperkeratosis",
        "is_correct": false
      },
      {
        "id": "derm-sba-107-e",
        "text": "Purpuric lower leg eruption",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-108",
    "stem": "Epidermolysis bullosa simplex, the most common inherited mechanical blistering disease, is caused by dominant mutations in which structural genes?",
    "question_type": "sba",
    "difficulty": "medium",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Epidermolysis bullosa simplex (EBS) is caused by mutations in keratin 5 (KRT5) or keratin 14 (KRT14). The basal keratinocytes lack mechanical stability; mild trauma causes basal cell cytolysis and friction blisters that heal without scars.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-108-d",
        "text": "Keratin 5 and keratin 14",
        "is_correct": true
      },
      {
        "id": "derm-sba-108-e",
        "text": "Type VII collagen gene",
        "is_correct": false
      },
      {
        "id": "derm-sba-108-c",
        "text": "Laminin subunit genes",
        "is_correct": false
      },
      {
        "id": "derm-sba-108-a",
        "text": "Desmoplakin protein genes",
        "is_correct": false
      },
      {
        "id": "derm-sba-108-b",
        "text": "Filaggrin structural genes",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-109",
    "stem": "Dystrophic epidermolysis bullosa is caused by mutations in which gene, leading to subepidermal blistering and scarring?",
    "question_type": "sba",
    "difficulty": "hard",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Dystrophic EB (dominant or recessive) is caused by COL7A1 mutations, leading to absent or defective type VII collagen anchoring fibrils. Blistering occurs beneath the lamina densa, healing with extensive fibrosis, pseudosyndactyly ('mitten deformity'), and aggressive SCC.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-109-a",
        "text": "COL7A1 gene mutations",
        "is_correct": true
      },
      {
        "id": "derm-sba-109-c",
        "text": "KRT1 and KRT10 genes",
        "is_correct": false
      },
      {
        "id": "derm-sba-109-e",
        "text": "COL4A5 gene mutations",
        "is_correct": false
      },
      {
        "id": "derm-sba-109-b",
        "text": "FBN1 gene mutations",
        "is_correct": false
      },
      {
        "id": "derm-sba-109-d",
        "text": "ELN gene mutations",
        "is_correct": false
      }
    ]
  },
  {
    "id": "derm-sba-110",
    "stem": "Which underlying systemic condition is most strongly associated with pyoderma gangrenosum?",
    "question_type": "sba",
    "difficulty": "easy",
    "subject": "Dermatology",
    "section": "Autoimmune Conditions",
    "programme": "mbchb",
    "explanation": "Pyoderma gangrenosum presents as a pustule or boggy nodule that rapidly breaks down into an agonizingly painful ulcer with an undermined, violaceous, purplish border and necrotic base. ~50% are associated with underlying IBD, inflammatory arthritis, or hematologic malignancy.",
    "reference": "Rook's Textbook of Dermatology, 9th Ed. / Fitzpatrick's Dermatology in General Medicine, 9th Ed.",
    "options": [
      {
        "id": "derm-sba-110-a",
        "text": "Inflammatory bowel disease",
        "is_correct": true
      },
      {
        "id": "derm-sba-110-e",
        "text": "Chronic renal failure",
        "is_correct": false
      },
      {
        "id": "derm-sba-110-d",
        "text": "Congenital hypoparathyroidism",
        "is_correct": false
      },
      {
        "id": "derm-sba-110-b",
        "text": "Viral respiratory infection",
        "is_correct": false
      },
      {
        "id": "derm-sba-110-c",
        "text": "Primary systemic amyloidosis",
        "is_correct": false
      }
    ]
  }
]
