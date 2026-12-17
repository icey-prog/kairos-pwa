// Généré depuis backend/mile_api/seed_ia_*.py — ordre de progression pédagogique.
// Chaque zone liste les topics EXACTS des notes Feynman qui la composent, et un
// "transition" : le commentaire "Fil rouge" du seed source, expliquant comment
// cette zone se rattache à ce qui précède — l'effet lego, explicité au lieu d'implicite.
// Ne PAS renommer un topic dans les seeds sans mettre à jour ce fichier en miroir.

export const ROADMAP_ZONES = [
  {
    "id": "zone0",
    "label": "Zone 0 — Fondations Deep Learning",
    "order": 0,
    "transition": "Point de départ — la boucle supervisée (donnée→prédiction→erreur→correction) que tout le reste réutilise.",
    "topics": [
      "IA, ML, DL — les poupées russes",
      "Apprentissage supervisé — la boucle donnée → prédiction → erreur → correction",
      "Vecteur et tenseur — comment une donnée devient manipulable par les maths",
      "Réseau de neurones — empiler des neurones en couches",
      "Fonction de perte (loss) — mesurer l'erreur avant de pouvoir la corriger",
      "Rétropropagation (backprop) — comment l'erreur remonte corriger chaque poids",
      "Overfitting et underfitting — mémoriser vs généraliser",
      "Train / Validation / Test split — pourquoi juger un modèle sur ses données d'entraînement est un piège"
    ]
  },
  {
    "id": "zone1",
    "label": "Zone 1 — RL Fondations",
    "order": 1,
    "transition": "Le RL démarre une nouvelle branche, mais avec le même schéma que Zone 0 : une erreur qui corrige une estimation — Bellman/TD reprend exactement ce principe, appliqué à une décision plutôt qu'à une prédiction.",
    "topics": [
      "RL — apprendre par récompenses, le paradigme",
      "Chaîne de Markov — le futur ne dépend que du présent",
      "MDP — les 5 composantes du jeu",
      "V(s) vs Q(s,a) — valeur d'un état vs valeur d'une action",
      "Stratégie π vs Plan — pourquoi le RL n'apprend jamais un itinéraire",
      "Équation de Bellman — la récursion qui fonde tout le RL",
      "Pénalité de vie — le -0.04 qui décide du caractère du robot",
      "Q-Learning — le carnet du robot, formule et code",
      "Erreur TD (δ) — apprendre de la surprise, à chaque pas",
      "ε-greedy — explorer d'abord, exploiter ensuite",
      "Vue d'ensemble RL — la chaîne complète, du monde au comportement",
      "Projet — Q-Learning from scratch en 30 lignes NumPy"
    ]
  },
  {
    "id": "zone1p",
    "label": "Zone 1+ — RL Fondations (suite)",
    "order": 2,
    "transition": "Chaque approfondissement se relie déjà à la suite : γ ↔ reward shaping (Zone 2), on/off-policy ↔ PPO on-policy (Zone 2), Value Iteration ↔ Bellman comme point fixe.",
    "topics": [
      "Retour cumulé G_t — ce que l'agent essaie VRAIMENT de maximiser",
      "Facteur d'actualisation γ — pourquoi le futur pèse moins lourd",
      "Model-based vs Model-free — l'agent connaît-il les règles du jeu ?",
      "Value Iteration — calculer V(s) par vagues successives (model-based)",
      "On-policy vs Off-policy — Q-Learning triche-t-il ?",
      "Projet — Bandit manchot multi-bras (le RL le plus simple possible)",
      "Projet — FrozenLake via Gymnasium (la bibliothèque standard, pas du NumPy maison)"
    ]
  },
  {
    "id": "lot8",
    "label": "Consolidation — Forward/TD/Backward",
    "order": 3,
    "transition": "Point de jonction explicite entre Zone 0 (backprop, activation, la mécanique du réseau) et Zone 1-2 (Bellman, TD-error, l'algorithme RL qui utilise ce réseau) — deux couches qui ne se rencontrent qu'au moment précis du backward.",
    "topics": [
      "Forward pass — l'activation CALCULE Q, elle ne corrige jamais rien",
      "TD-error — le signal qui dit QUOI corriger, pas un calcul de poids",
      "Backward pass — une seule passe corrige toutes les couches, jamais l'une après l'autre dans le temps",
      "Cadence de correction — DQN vs A3C vs PPO, même geste, rythme différent"
    ]
  },
  {
    "id": "lot9",
    "label": "Consolidation — ε-greedy & Experience Replay",
    "order": 4,
    "transition": "Referme la boucle DQN ouverte au lot précédent, du forward pass jusqu'à la décision d'action et la correction sur un lot décorrélé — plus aucune étape de DQN ne reste une boîte noire.",
    "topics": [
      "Pourquoi Q(s,→) ≠ Q(s,↑) — même activation, poids différents",
      "ε-greedy — une décision APRÈS le calcul de Q, jamais dedans",
      "Experience replay — un tampon entre agir et apprendre, pour casser la corrélation"
    ]
  },
  {
    "id": "lot11",
    "label": "Consolidation — Gradient, Loss/MSE vs TD",
    "order": 5,
    "transition": "Ferme la boucle Zone 0 (backprop générique) ↔ Zone 1-2 (RL) : après ce lot, plus d'ambiguïté entre calculer (forward/activation), mesurer l'erreur (TD/Loss) et corriger (gradient/backward).",
    "topics": [
      "Le gradient d'un poids — ce que ∂L/∂W représente concrètement",
      "Loss vs TD-error — liés, pas identiques",
      "Le pont mathématique — pourquoi Q ← Q + α·δ EST une descente de gradient"
    ]
  },
  {
    "id": "zone2",
    "label": "Zone 2 — RL Avancé (DQN, A3C, PPO)",
    "order": 6,
    "transition": "Chaque concept RL est explicitement relié à son usage LLM 2026 (PPO/GRPO/RLHF, Zone 4) — pas de silo, une seule progression continue jusqu'aux LLM.",
    "topics": [
      "Experience Replay — casser la corrélation entre les pas",
      "Stratégies d'exploration 2026 — au-delà d'ε-greedy",
      "A3C — deux réseaux valent mieux qu'un (Actor-Critic)",
      "PPO — pourquoi c'est LE standard qui entraîne les LLMs",
      "Projet — DQN PyTorch avec Experience Replay (phase 3)"
    ]
  },
  {
    "id": "zone2p",
    "label": "Zone 2+ — RL Avancé (taxonomie, Policy Gradient)",
    "order": 7,
    "transition": "Referme la boucle Q-Learning (Zone 1, value-based) → DQN (Zone 2) → Policy Gradient (ici, policy-based) → A3C/PPO (Zone 2, les deux combinés en actor-critic).",
    "topics": [
      "Value-based vs Policy-based vs Actor-Critic — la vraie taxonomie",
      "Espaces d'action continus — pourquoi argmax(Q) casse",
      "Policy Gradient — le chaînon manquant entre Q-Learning et PPO"
    ]
  },
  {
    "id": "lot10",
    "label": "Consolidation — Glossaire DQN/A3C/PPO/GRPO",
    "order": 8,
    "transition": "N'introduit aucun concept neuf — une table de correspondance qui pointe vers les notes déjà seedées, pour comparer DQN/A3C/PPO/GRPO côte à côte sans recouper 4 fichiers.",
    "topics": [
      "Glossaire — DQN vs A3C vs PPO vs GRPO, terme par terme",
      "Glossaire — même mot, sens différent selon le contexte (RL vs Deep Learning générique)"
    ]
  },
  {
    "id": "recap",
    "label": "Fiche récap — Formules RL",
    "order": 9,
    "transition": "Chaque formule ici a déjà été dérivée à la main sur la grille 3×3 (Zone 1/1+) — ce lot ne réexplique rien, il consolide en une seule vue d'ensemble.",
    "topics": [
      "Fiche récap — Bellman, TD, Q vs V, Advantage, A3C, PPO en une page",
      "Gradient clipping vs clip de PPO — deux mécanismes différents, même mot",
      "Pourquoi A3C tourne sur CPU et PPO sur GPU"
    ]
  },
  {
    "id": "zone3",
    "label": "Zone 3 — Neurone, CNN, DQN visuel, ViT/VLM",
    "order": 10,
    "transition": "Nouvelle branche visuelle : neurone → CNN → YOLO → ViT → VLM — le pont direct vers les LLM multimodaux de Zone 4 (Claude/GPT-4V/Gemini).",
    "topics": [
      "Neurone artificiel — l'usine de décisions en 4 phases",
      "Fonctions d'activation — pourquoi sans elles, tout s'effondre",
      "Gradient Descent, SGD & optimiseurs 2026",
      "CNN — Conv, ReLU, Pooling, Flatten, Dense",
      "DQN sans vs avec convolution — pourquoi Atari a besoin du CNN",
      "ViT — quand le Transformer remplace le CNN pour voir",
      "VLM 2026 — l'architecture exacte de Claude/GPT-4V/Gemini"
    ]
  },
  {
    "id": "zone4a",
    "label": "Zone 4 — Architecture Transformer",
    "order": 11,
    "transition": "L'attention est le même calcul de similarité pondérée que le produit scalaire déjà vu dans les embeddings normalisés (Zone 4b) — appliqué ici À L'INTÉRIEUR du modèle, entre tokens d'une même séquence.",
    "topics": [
      "Transformer — pourquoi il a remplacé le RNN",
      "Tokenisation — découper le texte avant même l'embedding",
      "Self-Attention — Query, Key, Value en une phrase chacun",
      "Positional Encoding — réinjecter l'ordre que l'attention ignore",
      "Multi-Head Attention — plusieurs regards en parallèle",
      "Decoder-only (GPT) vs Encoder-Decoder (T5) — pourquoi les LLM de chat sont decoder-only",
      "Context window — pourquoi l'attention coûte O(n²)",
      "KV-cache — pourquoi générer le token 500 ne recalcule pas les 499 précédents"
    ]
  },
  {
    "id": "zone4b",
    "label": "Zone 4 — LLM & RAG (pipeline complet)",
    "order": 12,
    "transition": "Un agent qui choisit un tool à chaque étape EST une politique π(s) — exactement le MDP de Zone 1. Les embeddings RAG utilisent la même logique d'alignement d'espaces vectoriels que la Projection Layer d'un VLM (Zone 3).",
    "topics": [
      "LLM — prédire le prochain token, rien de plus mystique",
      "Prompt vs structured output — parler au LLM sans qu'il improvise le format",
      "Embeddings — transformer du texte en vecteurs comparables",
      "RAG — le pipeline complet, de la question à la réponse sourcée",
      "Function calling — comment un LLM appelle du vrai code",
      "Agent LangGraph — un LLM qui boucle, exactement comme un agent RL",
      "Capstone — chatbot restaurant RAG + LoRA + Agent + WhatsApp"
    ]
  },
  {
    "id": "zone4c",
    "label": "Zone 4 — Prompt Engineering avancé",
    "order": 13,
    "transition": "Le Chain-of-Thought force le LLM à exposer son raisonnement — exactement le principe d'un refined_explanation Feynman. ReAct est le prompt concret derrière l'agent LangGraph déjà vu (Zone 4b).",
    "topics": [
      "Zero-shot vs Few-shot — montrer des exemples dans le prompt",
      "System prompt vs user prompt — qui fixe les règles du jeu",
      "Chain-of-Thought — faire raisonner le LLM étape par étape",
      "ReAct — alterner Raisonnement et Action, le prompt derrière l'agent",
      "Température et top-p — contrôler le hasard de l'échantillonnage",
      "Prompt caching — répéter le même préfixe pour économiser tokens et latence",
      "Prompt engineering vs fine-tuning — quand un meilleur prompt suffit",
      "Checklist prompt engineering avant de livrer en prod"
    ]
  },
  {
    "id": "zone4d",
    "label": "Zone 4 — Vectorisation, ANN, perf native",
    "order": 14,
    "transition": "Le chunking est la pièce manquante entre l'embedding (Zone 4b) et la qualité du retrieval — jamais expliqué côté technique jusqu'ici.",
    "topics": [
      "Vectorisation — le pipeline complet, pas juste model.encode()",
      "Python orchestre, C/C++ calcule — le secret derrière NumPy et PyTorch",
      "Chunking — comment découper un document avant de l'embedder",
      "Index ANN (HNSW) — chercher vite dans des millions de vecteurs sans tout comparer",
      "Cython/PyBind11 — écrire une extension native quand Python pur devient le goulot",
      "C# et .NET dans l'IA — ONNX Runtime, là où ça a vraiment sa place"
    ]
  },
  {
    "id": "lot13",
    "label": "Consolidation — RAG avancé (reranking/hybrid) + Env vs Réseau",
    "order": 15,
    "transition": "Reranking et hybrid search répondent à la même question que chunking/embedding (Zone 4d) : améliorer la pertinence sans toucher au LLM. Env vs Réseau referme un angle mort qui traversait les lots RL (8, 9, 10, 11).",
    "topics": [
      "Reranking — le second passage qui affine le retrieval brut",
      "Hybrid search — combiner mots-clés (BM25) et vecteurs",
      "Query rewriting / expansion — reformuler la question avant de chercher",
      "Environnement vs Réseau — deux systèmes qui ne fusionnent jamais"
    ]
  },
  {
    "id": "zone4e",
    "label": "Zone 4 — Observabilité LLM",
    "order": 16,
    "transition": "Cost autopilot ↔ bandit manchot (Zone 1+, même problème, bras = modèles) ; multimodal PDF processor ↔ VLM/Projection Layer (Zone 5).",
    "topics": [
      "Debug RAG — la checklist quand les résultats deviennent mauvais",
      "Observabilité LLM — tracer, pas juste logger",
      "Évaluer un LLM — 3 familles qui ne mesurent pas la même chose",
      "Projet 1 — Failure forensics : tracer un pipeline cassé jusqu'à l'étape exacte",
      "Projet 2 — Cost autopilot : router chaque requête vers le modèle le moins cher qui suffit",
      "Projet 3 — Document processor : PDFs et scans en désordre vers de la donnée structurée propre",
      "Projet 4 — Prompt A/B testing : prouver quel prompt gagne, pas le deviner",
      "Projet 5 — Regression testing : bloquer un commit qui dégrade la qualité"
    ]
  },
  {
    "id": "zone4f",
    "label": "Zone 4 — AI Safety & Ethics",
    "order": 17,
    "transition": "Fil rouge concret : Claude Code — l'outil qui a écrit ces notes — applique en direct la plupart de ces principes dans ses propres règles système. Pas une analogie abstraite, l'exemple vit dans l'outil utilisé.",
    "topics": [
      "Prompt Injection — l'attaque la plus fréquente contre un LLM en prod",
      "Biais et fairness — un LLM hérite des angles morts de ses données",
      "Sécurité et vie privée — ce qui entre dans un prompt peut ressortir",
      "Adversarial testing (red teaming) — casser son propre système avant qu'un attaquant le fasse",
      "Contraindre structurellement plutôt que demander poliment dans le prompt",
      "Projet — Red team ton propre RAG/agent avant la mise en prod"
    ]
  },
  {
    "id": "zone4g",
    "label": "Zone 4 — MCP & Agents",
    "order": 18,
    "transition": "Fil rouge exceptionnellement concret : ce projet (Kairos) utilise déjà GitNexus en MCP, et la compaction de contexte est décrite noir sur blanc dans les instructions système de Claude Code lui-même.",
    "topics": [
      "MCP (Model Context Protocol) — le port USB-C des outils pour LLM",
      "Construire un serveur MCP — les 3 primitives (tools, resources, prompts)",
      "Context Engineering — au-delà du prompt engineering",
      "ReAct — la boucle Raisonner puis Agir qui fait tourner un agent",
      "Multi-agents — quand plusieurs agents valent mieux qu'un seul",
      "Closed vs Open Source — choisir un modèle n'est pas qu'une question de qualité",
      "Choisir une vector DB — le critère n'est pas juste 'la plus rapide'"
    ]
  },
  {
    "id": "zone4h",
    "label": "Zone 4 — MLOps & Déploiement",
    "order": 19,
    "transition": "La quantization est la même idée que QLoRA 4-bit (Zone 6) — réduire la précision des poids — appliquée ici au modèle final pour le déploiement plutôt qu'au fine-tuning.",
    "topics": [
      "Training vs Inference — deux mondes de calcul très différents",
      "Quantization — réduire la précision numérique pour un modèle plus léger",
      "Model serving — exposer un modèle comme une API stable",
      "Latence vs throughput — le batching des requêtes d'inférence",
      "Model drift — pourquoi un modèle qui marchait hier peut dériver en prod",
      "Model registry et versioning — savoir exactement quel modèle tourne où",
      "Shadow deployment et canary release — tester sans casser la prod"
    ]
  },
  {
    "id": "zone6",
    "label": "Zone 6 — Fine-tuning (LoRA/QLoRA)",
    "order": 20,
    "transition": "LoRA gèle les poids pré-entraînés (Zone 3 : le VLM/LLM apporte déjà langage+vision) — même logique d'économie que le RL (ne pas réapprendre depuis zéro) et le RAG (réutiliser un modèle gelé plutôt que réentraîner).",
    "topics": [
      "LoRA — fine-tuner sans toucher aux poids d'origine",
      "QLoRA — faire tenir un 7B en 6GB de VRAM",
      "Projet — pipeline fine-tuning local adapté à ton hardware"
    ]
  },
  {
    "id": "zone5",
    "label": "Zone 5 — Vision avancée (VLM, YOLO)",
    "order": 21,
    "transition": "Chaque note referme sur le CNN/ViT de Zone 3, sur les embeddings de Zone 4 (même logique d'alignement d'espaces), et sur le projet réel Surveillance flotte motos-taxis (YOLO v11 + RL scoring).",
    "topics": [
      "YOLO v11 — détection d'objets en un seul passage",
      "Attention visuelle — comment un ViT décide où regarder",
      "Projet — VLM fine-tuné pour diagnostic médical (dermatologie, RX)"
    ]
  },
  {
    "id": "lot12",
    "label": "Expert — PPO/GRPO vs Replay + Architecture LLM frontier",
    "order": 22,
    "transition": "Referme un angle mort précis du glossaire (lot 10) : le glossaire dit QUE PPO/GRPO n'ont pas de replay buffer, ce lot explique le POURQUOI en le reliant à la chaîne gradient/Loss/backprop (lot 8/11).",
    "topics": [
      "PPO/GRPO — ce qui s'applique du socle universel, et ce qui ne s'applique PAS",
      "Architecture des LLM frontier 2026 (Claude, Gemini, GPT) — ce qui est confirmé, ce qui ne l'est pas"
    ]
  },
  {
    "id": "lot14",
    "label": "Expert — GraphRAG + LLM-as-judge (cas bancaire)",
    "order": 23,
    "transition": "GraphRAG et LLM-as-judge s'appuient sur le RAG déjà seedé (Zone 4b/4d, lot 13) — ils l'ÉTENDENT, ne le remplacent pas. Point d'arrivée du programme : appliquer tout le reste à un cas réel.",
    "topics": [
      "GraphRAG — croiser des documents liés, pas juste des documents similaires",
      "LLM-as-judge — valider une nouvelle donnée avant de l'ingérer, pas juste la retrouver"
    ]
  }
];

// Une roadmap par discipline. `id` = slug de la discipline en base.
import { FLUTTER_ZONES } from './roadmapFlutter'

export const ROADMAPS = [
  { id: 'ia', title: 'Roadmap IA', zones: ROADMAP_ZONES },
  { id: 'flutter-dart', title: 'Roadmap Flutter', zones: FLUTTER_ZONES },
]
