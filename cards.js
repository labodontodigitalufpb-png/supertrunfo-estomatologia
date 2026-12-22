export const CARDS = [
  {
    "id": "macula_melanotica",
    "name": "Melanotic macule",
    "category": "Pigmented",
    "rarity": "common",
    "desc": "A well-defined, stable, asymptomatic brown macule. Important to distinguish from other types of pigmentation.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 0,
      "prognostico": 0
    },
    "image": "assets/lesions/macula_melanotica.jpg",
    "clinicalProfile": "macula_melanotica",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "hiperplasia_fibrosa",
    "name": "Fibrous hyperplasia",
    "category": "Reactive",
    "rarity": "common",
    "desc": "A fibrous nodule or plaque caused by chronic trauma (biting or dentures). Slow-growing and firm.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/lesions/hiperplasia_fibrosa.jpg",
    "clinicalProfile": "hiperplasia_fibrosa",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "papiloma_escamoso",
    "name": "Squamous papilloma",
    "category": "Benign",
    "rarity": "common",
    "desc": "An exophytic, papillomatous lesion, usually solitary and asymptomatic. Common treatment: removal.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/lesions/papiloma_escamoso.jpg",
    "clinicalProfile": "papiloma_escamoso",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "mucocele",
    "name": "Mucocele",
    "category": "Cystic/pseudocystic",
    "rarity": "common",
    "desc": "A fluctuant swelling, common on the lower lip, associated with trauma to minor salivary glands.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/lesions/mucocele.jpg",
    "clinicalProfile": "mucocele",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "estomatite_protetica",
    "name": "Denture stomatitis",
    "category": "Inflammatory/infectious",
    "rarity": "common",
    "desc": "Redness beneath a denture, often associated with Candida and inadequate hygiene. Improves with denture adjustment and hygiene.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/lesions/estomatite_protetica.jpg",
    "clinicalProfile": "estomatite_protetica",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "ulceracao_aftosa",
    "name": "Aphthous ulceration",
    "category": "Inflammatory",
    "rarity": "common",
    "desc": "A recurrent, painful, superficial ulcer with a whitish base and regular borders. Self-limiting course.",
    "stats": {
      "dor": 1,
      "multiplas": 1,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 1
    },
    "image": "assets/lesions/atlas-ulceracao_aftosa.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 1,
      "label": "Ulceração aftosa",
      "type": "ai_simulation"
    },
    "clinicalProfile": "ulceracao_aftosa",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "herpes_recorrente",
    "name": "Recurrent herpes",
    "category": "Infectious (viral)",
    "rarity": "uncommon",
    "desc": "Recurrent painful vesicles or ulcers, mainly on keratinized mucosa. Self-limiting course.",
    "stats": {
      "dor": 1,
      "multiplas": 1,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 1
    },
    "image": "assets/lesions/herpes_recorrente.jpg",
    "clinicalProfile": "herpes_recorrente",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "candidose",
    "name": "Oral candidiasis",
    "category": "Infectious (fungal)",
    "rarity": "uncommon",
    "desc": "A superficial fungal infection causing white plaques or red areas, sometimes with burning. Local risk factors are common; oral disease does not by itself establish systemic infection.",
    "stats": {
      "dor": 1,
      "multiplas": 1,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/lesions/atlas-candidose.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 2,
      "label": "Candidose",
      "type": "ai_simulation"
    },
    "clinicalProfile": "candidose",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "sialoadenite",
    "name": "Sialadenitis",
    "category": "Glandular",
    "rarity": "uncommon",
    "desc": "Pain and swelling in a salivary gland, with possible fever or malaise. May be infectious or obstructive.",
    "stats": {
      "dor": 1,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/lesions/atlas-sialoadenite.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 3,
      "label": "Sialoadenite",
      "type": "ai_simulation"
    },
    "clinicalProfile": "sialoadenite",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "sialolitiase",
    "name": "Sialolithiasis",
    "category": "Glandular",
    "rarity": "uncommon",
    "desc": "Obstruction by a stone causing pain and swelling, often during meals (commonly in the submandibular gland).",
    "stats": {
      "dor": 1,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/lesions/atlas-sialolitiase.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 4,
      "label": "Sialolitíase",
      "type": "ai_simulation"
    },
    "clinicalProfile": "sialolitiase",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "hemangioma",
    "name": "Hemangioma",
    "category": "Vascular",
    "rarity": "uncommon",
    "desc": "A compressible, reddish-purple lesion. Management varies (observation, sclerotherapy, or excision).",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/lesions/atlas-hemangioma.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 5,
      "label": "Hemangioma",
      "type": "ai_simulation"
    },
    "clinicalProfile": "hemangioma",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "neuroma_traumatico",
    "name": "Traumatic neuroma",
    "category": "Reactive (neural)",
    "rarity": "uncommon",
    "desc": "A painful nodule along a nerve following trauma or surgery. Tenderness on palpation is common.",
    "stats": {
      "dor": 1,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/lesions/neuroma_traumatico.jpg",
    "clinicalProfile": "neuroma_traumatico",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "neurofibroma",
    "name": "Neurofibroma",
    "category": "Benign (neural)",
    "rarity": "uncommon",
    "desc": "A usually asymptomatic submucosal nodule; multiple lesions may occur in neurofibromatosis.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/lesions/atlas-neurofibroma.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 6,
      "label": "Neurofibroma",
      "type": "ai_simulation"
    },
    "clinicalProfile": "neurofibroma",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "hiperplasia_fibrosa_inflamatoria",
    "name": "Inflammatory fibrous hyperplasia",
    "category": "Reactive",
    "rarity": "uncommon",
    "desc": "Tissue folds or fibrosis caused by denture trauma, with inflammation and variable local discomfort.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/lesions/provided-hiperplasia_fibrosa_inflamatoria.png",
    "imageSource": {
      "document": "Epulis Fissuratum in an Edentulous Jaw.png",
      "type": "ai_simulation"
    },
    "clinicalProfile": "hiperplasia_fibrosa_inflamatoria",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "lipoma",
    "name": "Lipoma",
    "category": "Benign",
    "rarity": "uncommon",
    "desc": "A soft, yellowish, slow-growing, asymptomatic nodule. Excision is usually curative.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/lesions/atlas-lipoma.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 7,
      "label": "Lipoma",
      "type": "ai_simulation"
    },
    "clinicalProfile": "lipoma",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "estomatite_nicotinica",
    "name": "Nicotine stomatitis",
    "category": "Reactive/tobacco-related",
    "rarity": "uncommon",
    "desc": "A whitish palate with pinpoint salivary duct openings, related to heat from smoking.",
    "stats": {
      "dor": 0,
      "multiplas": 1,
      "sistemico": 0,
      "complexo": 0,
      "prognostico": 0
    },
    "image": "assets/lesions/estomatite_nicotinica.jpg",
    "clinicalProfile": "estomatite_nicotinica",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "penfigoide",
    "name": "Oral mucous membrane pemphigoid",
    "category": "Immune-mediated",
    "rarity": "rare",
    "desc": "A chronic autoimmune blistering disease causing oral erosions and desquamative gingivitis. This card represents oral-predominant disease without ocular or airway involvement.",
    "stats": {
      "dor": 1,
      "multiplas": 1,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 1
    },
    "image": "assets/lesions/atlas-penfigoide.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 8,
      "label": "Penfigoide",
      "type": "ai_simulation"
    },
    "clinicalProfile": "penfigoide",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "sifilis",
    "name": "Secondary syphilis",
    "category": "Infectious (bacterial)",
    "rarity": "rare",
    "desc": "A systemic bacterial infection that can cause multiple, often painless oral mucous patches. Appropriate antibiotic treatment is usually effective.",
    "stats": {
      "dor": 0,
      "multiplas": 1,
      "sistemico": 3,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/lesions/atlas-sifilis.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 9,
      "label": "Sífilis",
      "type": "ai_simulation"
    },
    "clinicalProfile": "sifilis",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "leucoplasia",
    "name": "Leukoplakia",
    "category": "Potentially malignant",
    "rarity": "rare",
    "desc": "A non-removable white plaque with variable risk. Management includes eliminating contributing factors and biopsy or follow-up.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 2
    },
    "image": "assets/lesions/leucoplasia.jpg",
    "clinicalProfile": "leucoplasia",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "queilite_actinica",
    "name": "Actinic cheilitis",
    "category": "Potentially malignant",
    "rarity": "rare",
    "desc": "A chronic UV-induced change of the lower lip (dryness or atrophy). May require biopsy or ablation.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 2
    },
    "image": "assets/lesions/queilite_actinica.jpg",
    "clinicalProfile": "queilite_actinica",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "lp_reticular",
    "name": "Reticular lichen planus",
    "category": "Immune-mediated",
    "rarity": "rare",
    "desc": "White striae (Wickham striae), usually asymptomatic and bilateral. Requires follow-up.",
    "stats": {
      "dor": 0,
      "multiplas": 1,
      "sistemico": 0,
      "complexo": 0,
      "prognostico": 1
    },
    "image": "assets/lesions/lp_reticular.jpg",
    "clinicalProfile": "lp_reticular",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "lp_atrofico",
    "name": "Atrophic lichen planus",
    "category": "Immune-mediated",
    "rarity": "rare",
    "desc": "Red or atrophic areas with variable discomfort and a chronic course.",
    "stats": {
      "dor": 1,
      "multiplas": 1,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 1
    },
    "image": "assets/lesions/lp_atrofico.jpg",
    "clinicalProfile": "lp_atrofico",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "eritema_multiforme",
    "name": "Erythema multiforme",
    "category": "Immune-mediated",
    "rarity": "rare",
    "desc": "Acute, painful erosions or ulcers; skin involvement and systemic symptoms may occur.",
    "stats": {
      "dor": 1,
      "multiplas": 1,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 1
    },
    "image": "assets/lesions/atlas-eritema_multiforme.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 10,
      "label": "Eritema multiforme",
      "type": "ai_simulation"
    },
    "clinicalProfile": "eritema_multiforme",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "penfigo",
    "name": "Pemphigus",
    "category": "Immune-mediated",
    "rarity": "veryrare",
    "desc": "A severe intraepithelial blistering disease with extensive erosions and pain. Complex systemic treatment is common.",
    "stats": {
      "dor": 1,
      "multiplas": 1,
      "sistemico": 3,
      "complexo": 2,
      "prognostico": 2
    },
    "image": "assets/lesions/atlas-penfigo.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 11,
      "label": "Pênfigo",
      "type": "ai_simulation"
    },
    "clinicalProfile": "penfigo",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "lupus",
    "name": "Systemic lupus erythematosus",
    "category": "Immune-mediated",
    "rarity": "veryrare",
    "desc": "A systemic autoimmune disease that may cause oral lesions, including often painless ulcers. Management depends on overall disease activity.",
    "stats": {
      "dor": 0,
      "multiplas": 1,
      "sistemico": 3,
      "complexo": 2,
      "prognostico": 2
    },
    "image": "assets/lesions/atlas-lupus.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 12,
      "label": "Lúpus",
      "type": "ai_simulation"
    },
    "clinicalProfile": "lupus",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "lp_erosivo",
    "name": "Erosive lichen planus",
    "category": "Immune-mediated",
    "rarity": "veryrare",
    "desc": "A painful form with ulcerated or red areas and white striae. Requires disease control and follow-up.",
    "stats": {
      "dor": 1,
      "multiplas": 1,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 1
    },
    "image": "assets/lesions/lp_erosivo.jpg",
    "clinicalProfile": "lp_erosivo",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "paracoccidioidomicose",
    "name": "Paracoccidioidomycosis",
    "category": "Infectious (fungal)",
    "rarity": "veryrare",
    "desc": "Multiple painful ulcers with a mulberry-like appearance and systemic symptoms. Prolonged antifungal treatment.",
    "stats": {
      "dor": 1,
      "multiplas": 1,
      "sistemico": 3,
      "complexo": 2,
      "prognostico": 2
    },
    "image": "assets/lesions/atlas-paracoccidioidomicose.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 13,
      "label": "Paracoccidioidomicose",
      "type": "ai_simulation"
    },
    "clinicalProfile": "paracoccidioidomicose",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "histoplasmose",
    "name": "Histoplasmosis",
    "category": "Infectious (fungal)",
    "rarity": "veryrare",
    "desc": "Chronic ulcers and systemic manifestations, especially in immunocompromised patients. Requires investigation and systemic therapy.",
    "stats": {
      "dor": 1,
      "multiplas": 0,
      "sistemico": 3,
      "complexo": 2,
      "prognostico": 2
    },
    "image": "assets/lesions/atlas-histoplasmose.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 14,
      "label": "Histoplasmose",
      "type": "ai_simulation"
    },
    "clinicalProfile": "histoplasmose",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "actinomicose",
    "name": "Actinomycosis",
    "category": "Infectious (bacterial)",
    "rarity": "veryrare",
    "desc": "A chronic infection with abscesses or fistulas. Prolonged antibiotic treatment and sometimes surgery.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 2,
      "prognostico": 0
    },
    "image": "assets/lesions/actinomicose.jpg",
    "clinicalProfile": "actinomicose",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "ameloblastoma",
    "name": "Ameloblastoma",
    "category": "Odontogenic (tumor)",
    "rarity": "veryrare",
    "desc": "A benign but locally aggressive odontogenic tumor; extensive surgery may be required.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 2,
      "prognostico": 2
    },
    "image": "assets/lesions/ameloblastoma.jpg",
    "clinicalProfile": "ameloblastoma",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "mixoma",
    "name": "Myxoma",
    "category": "Odontogenic (tumor)",
    "rarity": "veryrare",
    "desc": "A slow-growing, infiltrative intraosseous lesion that may recur; surgery is often extensive.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 2,
      "prognostico": 2
    },
    "image": "assets/lesions/mixoma.jpg",
    "clinicalProfile": "mixoma",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "queratocisto",
    "name": "Odontogenic keratocyst",
    "category": "Odontogenic (cyst)",
    "rarity": "veryrare",
    "desc": "An odontogenic cyst with a potential for recurrence. Surgical management and follow-up are common.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 1
    },
    "image": "assets/lesions/queratocisto.jpg",
    "clinicalProfile": "queratocisto",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "adenoma_pleomorfico",
    "name": "Pleomorphic adenoma",
    "category": "Salivary gland (benign)",
    "rarity": "veryrare",
    "desc": "A slow-growing benign salivary gland tumor. Excision with margins is usually indicated.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 1
    },
    "image": "assets/lesions/adenoma_pleomorfico.jpg",
    "clinicalProfile": "adenoma_pleomorfico",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "warthin",
    "name": "Warthin tumor",
    "category": "Salivary gland (benign)",
    "rarity": "veryrare",
    "desc": "A benign tumor, typically of the parotid gland, associated with smoking. Excellent prognosis.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/lesions/warthin.jpg",
    "clinicalProfile": "warthin",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "tuberculose",
    "name": "Tuberculosis",
    "category": "Infectious (bacterial)",
    "rarity": "veryrare",
    "desc": "Chronic ulcers and systemic symptoms. Requires confirmation and prolonged systemic treatment.",
    "stats": {
      "dor": 1,
      "multiplas": 0,
      "sistemico": 3,
      "complexo": 2,
      "prognostico": 2
    },
    "image": "assets/lesions/atlas-tuberculose.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 15,
      "label": "Tuberculose",
      "type": "ai_simulation"
    },
    "clinicalProfile": "tuberculose",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "leishmaniose",
    "name": "Mucosal leishmaniasis",
    "category": "Infectious (parasitic)",
    "rarity": "veryrare",
    "desc": "A parasitic infection that can damage oral and upper airway mucosa. Specialist systemic treatment is needed; this card represents mucosal rather than visceral disease.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 2,
      "prognostico": 2
    },
    "image": "assets/lesions/atlas-leishmaniose.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 16,
      "label": "Leishmaniose",
      "type": "ai_simulation"
    },
    "clinicalProfile": "leishmaniose",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "eritroplasia",
    "name": "Erythroplakia",
    "category": "Potentially malignant",
    "rarity": "boss",
    "desc": "A well-defined red patch with a high risk of dysplasia or carcinoma. Usually requires biopsy and active management.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 2
    },
    "image": "assets/lesions/atlas-eritroplasia.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 17,
      "label": "Eritroplasia",
      "type": "ai_simulation"
    },
    "clinicalProfile": "eritroplasia",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "cme",
    "name": "Mucoepidermoid carcinoma",
    "category": "Malignant (salivary)",
    "rarity": "boss",
    "desc": "A malignant salivary gland tumor; treatment is usually surgical and may include adjuvant therapies.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 2,
      "prognostico": 2
    },
    "image": "assets/lesions/cme.jpg",
    "clinicalProfile": "cme",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "cce",
    "name": "Squamous cell carcinoma",
    "category": "Malignant",
    "rarity": "boss",
    "desc": "The most common oral malignancy; may ulcerate and infiltrate. Prognosis depends on early staging.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 2,
      "prognostico": 2
    },
    "image": "assets/lesions/atlas-cce.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 18,
      "label": "Carcinoma de células escamosas",
      "type": "ai_simulation"
    },
    "clinicalProfile": "cce",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "mucormicose",
    "name": "Rhino-orbito-cerebral mucormycosis",
    "category": "Infectious (fungal)",
    "rarity": "boss",
    "desc": "An aggressive invasive fungal infection that may cause palatal necrosis and extend into the sinuses, orbit or brain. Urgent multidisciplinary treatment is required.",
    "stats": {
      "dor": 1,
      "multiplas": 0,
      "sistemico": 3,
      "complexo": 2,
      "prognostico": 3
    },
    "image": "assets/lesions/atlas-mucormicose.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 19,
      "label": "Mucormicose",
      "type": "ai_simulation"
    },
    "clinicalProfile": "mucormicose",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "sialolitíase",
    "name": "Sialolithiasis",
    "category": "Glandular",
    "rarity": "uncommon",
    "desc": "Obstruction by a stone causing pain and swelling during meals. Management may include stone removal or salivary gland procedures.",
    "stats": {
      "dor": 1,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/lesions/atlas-sialolitiase.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 4,
      "label": "Sialolitíase",
      "type": "ai_simulation"
    },
    "clinicalProfile": "sialolitiase",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "eritema_multiforme_dup",
    "name": "Erythema multiforme",
    "category": "Immune-mediated",
    "rarity": "rare",
    "desc": "Acute, painful erosions or ulcers; systemic symptoms and lip or skin involvement may occur.",
    "stats": {
      "dor": 1,
      "multiplas": 1,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 1
    },
    "image": "assets/lesions/atlas-eritema_multiforme.jpg",
    "imageSource": {
      "document": "Atlas_lesoes_orais.pdf",
      "page": 10,
      "label": "Eritema multiforme",
      "type": "ai_simulation"
    },
    "clinicalProfile": "eritema_multiforme",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "adenoma_pleomorfico_dup",
    "name": "Pleomorphic adenoma",
    "category": "Salivary gland (benign)",
    "rarity": "veryrare",
    "desc": "A slow-growing benign salivary gland tumor. Excision with margins is common.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 1
    },
    "image": "assets/lesions/adenoma_pleomorfico.jpg",
    "clinicalProfile": "adenoma_pleomorfico",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "tumor_warthin_dup",
    "name": "Warthin tumor",
    "category": "Salivary gland (benign)",
    "rarity": "veryrare",
    "desc": "A benign parotid tumor, often found in smokers. Very good prognosis.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/lesions/warthin.jpg",
    "clinicalProfile": "warthin",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "estomatite_nicotinica_dup",
    "name": "Nicotine stomatitis",
    "category": "Reactive/tobacco-related",
    "rarity": "uncommon",
    "desc": "A change in the palate associated with heat from smoking; improves with smoking cessation.",
    "stats": {
      "dor": 0,
      "multiplas": 1,
      "sistemico": 0,
      "complexo": 0,
      "prognostico": 0
    },
    "image": "assets/lesions/estomatite_nicotinica.jpg",
    "clinicalProfile": "estomatite_nicotinica",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_40",
    "name": "Radicular (periapical) cyst",
    "category": "Imaging • Computed tomography (CT)",
    "rarity": "uncommon",
    "desc": "An inflammatory cyst at the root tip of a tooth with a nonvital pulp. It usually appears as a well-defined radiolucency around the apex.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/exams/exam-40.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 1,
      "card": 40,
      "case": 7
    },
    "imageKind": "exam",
    "examType": "Computed tomography (CT)",
    "clinicalProfile": "exam_40",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_44",
    "name": "Florid cemento-osseous dysplasia",
    "category": "Imaging • Computed tomography (CT)",
    "rarity": "uncommon",
    "desc": "A benign fibro-osseous condition affecting several tooth-bearing areas of the jaws. Lesions become more radiopaque as they mature and are often found incidentally.",
    "stats": {
      "dor": 0,
      "multiplas": 1,
      "sistemico": 0,
      "complexo": 0,
      "prognostico": 0
    },
    "image": "assets/exams/exam-44.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 1,
      "card": 44,
      "case": 14
    },
    "imageKind": "exam",
    "examType": "Computed tomography (CT)",
    "clinicalProfile": "exam_44",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_46",
    "name": "Fibrous dysplasia",
    "category": "Imaging • Panoramic radiograph",
    "rarity": "uncommon",
    "desc": "A benign bone disorder in which normal bone is replaced by fibrous tissue and immature bone. It may cause painless jaw expansion with a ground-glass appearance.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 0,
      "prognostico": 1
    },
    "image": "assets/exams/exam-46.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 1,
      "card": 46,
      "case": 17
    },
    "imageKind": "exam",
    "examType": "Panoramic radiograph",
    "clinicalProfile": "exam_46",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_49",
    "name": "Brown tumor",
    "category": "Imaging • Computed tomography (CT)",
    "rarity": "uncommon",
    "desc": "A reactive giant-cell lesion caused by excess parathyroid hormone. Bone resorption can produce expansile radiolucent lesions in the jaws.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 3,
      "complexo": 2,
      "prognostico": 0
    },
    "image": "assets/exams/exam-49.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 1,
      "card": 49,
      "case": 22
    },
    "imageKind": "exam",
    "examType": "Computed tomography (CT)",
    "clinicalProfile": "exam_49",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_51",
    "name": "Osteosarcoma",
    "category": "Imaging • Computed tomography (CT)",
    "rarity": "boss",
    "desc": "A malignant bone tumor that produces osteoid. In the jaws, it may cause swelling, pain and bone destruction, sometimes with an irregular mixed radiographic appearance.",
    "stats": {
      "dor": 1,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 2,
      "prognostico": 2
    },
    "image": "assets/exams/exam-51.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 2,
      "card": 51,
      "case": 27
    },
    "imageKind": "exam",
    "examType": "Computed tomography (CT)",
    "clinicalProfile": "exam_51",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_52",
    "name": "Sialolithiasis",
    "category": "Imaging • Panoramic radiograph",
    "rarity": "uncommon",
    "desc": "Calcified deposits within a salivary gland or duct can obstruct saliva flow. Typical symptoms include gland swelling and pain that worsen around mealtimes.",
    "stats": {
      "dor": 1,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/exams/exam-52.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 2,
      "card": 52,
      "case": 29
    },
    "imageKind": "exam",
    "examType": "Panoramic radiograph",
    "clinicalProfile": "sialolitiase",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_53",
    "name": "Rhabdomyosarcoma",
    "category": "Imaging • Computed tomography (CT)",
    "rarity": "boss",
    "desc": "A malignant soft-tissue tumor showing skeletal muscle differentiation, most often affecting children and adolescents. Head and neck lesions can form a rapidly enlarging mass.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 2,
      "prognostico": 2
    },
    "image": "assets/exams/exam-53.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 2,
      "card": 53,
      "case": 32
    },
    "imageKind": "exam",
    "examType": "Computed tomography (CT)",
    "clinicalProfile": "exam_53",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_56",
    "name": "Multiple myeloma",
    "category": "Imaging • Computed tomography (CT)",
    "rarity": "boss",
    "desc": "A malignancy of plasma cells that accumulates in bone marrow. It can cause multiple destructive bone lesions, including in the jaws, as well as anemia and kidney problems.",
    "stats": {
      "dor": 1,
      "multiplas": 1,
      "sistemico": 3,
      "complexo": 2,
      "prognostico": 3
    },
    "image": "assets/exams/exam-56.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 3,
      "card": 56,
      "case": 35
    },
    "imageKind": "exam",
    "examType": "Computed tomography (CT)",
    "clinicalProfile": "exam_56",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_59",
    "name": "Calcifying epithelial odontogenic tumor (Pindborg tumor)",
    "category": "Imaging • Computed tomography (CT)",
    "rarity": "uncommon",
    "desc": "A rare, benign but locally invasive odontogenic tumor. It may cause slow jaw expansion and a radiolucent lesion containing scattered calcifications.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 2,
      "prognostico": 1
    },
    "image": "assets/exams/exam-59.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 3,
      "card": 59,
      "case": 38
    },
    "imageKind": "exam",
    "examType": "Computed tomography (CT)",
    "clinicalProfile": "exam_59",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_62",
    "name": "Osteoblastoma",
    "category": "Imaging • Computed tomography (CT)",
    "rarity": "uncommon",
    "desc": "A benign bone-forming tumor that can affect the jaws. It may cause swelling and dull pain, with a variable radiolucent or mixed appearance.",
    "stats": {
      "dor": 1,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 1
    },
    "image": "assets/exams/exam-62.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 3,
      "card": 62,
      "case": 42
    },
    "imageKind": "exam",
    "examType": "Computed tomography (CT)",
    "clinicalProfile": "exam_62",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_63",
    "name": "Odontogenic keratocyst",
    "category": "Imaging • Panoramic radiograph",
    "rarity": "veryrare",
    "desc": "A developmental odontogenic cyst with a keratin-producing lining. It often involves the posterior mandible and may grow extensively with limited expansion; recurrence can occur.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 1
    },
    "image": "assets/exams/exam-63.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 3,
      "card": 63,
      "case": 43
    },
    "imageKind": "exam",
    "examType": "Panoramic radiograph",
    "clinicalProfile": "queratocisto",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_64",
    "name": "Dentigerous cyst",
    "category": "Imaging • Panoramic radiograph",
    "rarity": "uncommon",
    "desc": "A developmental cyst surrounding the crown of an unerupted tooth. It usually appears as a well-defined radiolucency and may enlarge or displace nearby teeth.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/exams/exam-64.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 4,
      "card": 64,
      "case": 44
    },
    "imageKind": "exam",
    "examType": "Panoramic radiograph",
    "clinicalProfile": "exam_64",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_65",
    "name": "Ameloblastoma",
    "category": "Imaging • Panoramic radiograph",
    "rarity": "veryrare",
    "desc": "A benign but locally invasive odontogenic tumor, often involving the posterior mandible. It typically causes slow, painless expansion and may appear as a multilocular radiolucency.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 2,
      "prognostico": 2
    },
    "image": "assets/exams/exam-65.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 4,
      "card": 65,
      "case": 46
    },
    "imageKind": "exam",
    "examType": "Panoramic radiograph",
    "clinicalProfile": "ameloblastoma",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_67",
    "name": "Burkitt lymphoma",
    "category": "Imaging • Computed tomography (CT)",
    "rarity": "boss",
    "desc": "A rapidly growing, aggressive B-cell lymphoma that can involve the jaws, especially in its endemic form. Oral involvement may cause swelling, loose teeth and bone destruction.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 3,
      "complexo": 2,
      "prognostico": 2
    },
    "image": "assets/exams/exam-67.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 4,
      "card": 67,
      "case": 50
    },
    "imageKind": "exam",
    "examType": "Computed tomography (CT)",
    "clinicalProfile": "exam_67",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_68",
    "name": "Odontogenic myxoma",
    "category": "Imaging • Computed tomography (CT)",
    "rarity": "veryrare",
    "desc": "A benign but locally invasive odontogenic tumor with a gelatinous connective-tissue matrix. It can cause painless jaw expansion and a multilocular radiolucency.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 2,
      "prognostico": 2
    },
    "image": "assets/exams/exam-68.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 5,
      "card": 68,
      "case": 51
    },
    "imageKind": "exam",
    "examType": "Computed tomography (CT)",
    "clinicalProfile": "mixoma",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_69",
    "name": "Odontoma",
    "category": "Imaging • Panoramic radiograph",
    "rarity": "uncommon",
    "desc": "A benign developmental lesion made of dental tissues. It may appear as small tooth-like structures or a disorganized calcified mass and can delay tooth eruption.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/exams/exam-69.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 5,
      "card": 69,
      "case": 52
    },
    "imageKind": "exam",
    "examType": "Panoramic radiograph",
    "clinicalProfile": "exam_69",
    "scoreBasis": "typical-presentation-v1"
  },
  {
    "id": "exam_70",
    "name": "Adenomatoid odontogenic tumor",
    "category": "Imaging • Panoramic radiograph",
    "rarity": "uncommon",
    "desc": "A benign odontogenic tumor often associated with an unerupted tooth in the anterior maxilla. It usually grows slowly and may contain small calcifications.",
    "stats": {
      "dor": 0,
      "multiplas": 0,
      "sistemico": 0,
      "complexo": 1,
      "prognostico": 0
    },
    "image": "assets/exams/exam-70.jpg",
    "imageSource": {
      "document": "Oral_Detective_Exames.pdf",
      "page": 5,
      "card": 70,
      "case": 53
    },
    "imageKind": "exam",
    "examType": "Panoramic radiograph",
    "clinicalProfile": "exam_70",
    "scoreBasis": "typical-presentation-v1"
  }
];
