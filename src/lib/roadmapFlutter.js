// Topics EXACTS des notes Feynman : seeds seed_flutter*.py (46 notes) et import_mile.json
// (discipline flutter-dart, 83 notes). Ne pas les renommer ici sans les renommer en base.
// Ordre = ordre pédagogique, pas l'ordre des documents.

export const FLUTTER_ZONES = [
  {
    "id": "f0",
    "label": "Zone 0 — Dart : la syntaxe de base",
    "order": 0,
    "transition": "Point de départ — avant tout widget ou provider, il faut lire Dart : variables, null safety, async. Tout Flutter est écrit avec ça.",
    "topics": [
      "Variables et types Dart — var, final, const et l'inférence de type",
      "Fonctions Dart — paramètres nommés, required, valeurs par défaut",
      "Dart — Null Safety en une phrase",
      "Collections Dart — List, Map, et la chaîne map/where/fold",
      "Future, async, await — la promesse d'une réponse qui arrive plus tard",
      "Stream vs Future — une réponse unique vs un robinet qui coule",
      "Gérer les erreurs Dart — try, on, catch, finally, rethrow",
      "flutter-bases-01-dart · Les Variables — Les Boîtes",
      "flutter-bases-01-dart · Null Safety — La Protection Contre Le Vide",
      "flutter-bases-01-dart · Les Collections — Grouper Des Valeurs",
      "flutter-bases-01-dart · Les Fonctions — Les Recettes",
      "flutter-bases-01-dart · Async / Await — Attendre Sans Bloquer",
      "flutter-bases-01-dart · String Interpolation — Texte Dynamique",
      "flutter-bases-01-dart · Types Courants Dans Sonabhy",
      "flutter-bases-01-dart · Cheat Sheet Rapide",
      "flutter-7jours · JOUR 2 — Dart : la syntaxe qui protège"
    ]
  },
  {
    "id": "f1",
    "label": "Zone 1 — Classes et modèles",
    "order": 1,
    "transition": "Dart connu, on passe à ce qu'il décrit : des objets. Les classes (final, factory, sealed) servent de moules aux données que l'app manipule.",
    "topics": [
      "Classes et constructeurs Dart — this.x, const, named, factory",
      "Les modificateurs de classe Dart 3 — abstract, interface, sealed, final",
      "Generics — le <T> qui rend Future, Stream et List précis",
      "Pattern matching Dart 3 — switch expressions, records, destructuring",
      "Mixins — brancher un comportement sans hériter",
      "flutter-bases-02-classes · Classe Basique — Le Moule",
      "flutter-bases-02-classes · `final` Dans Une Classe — Données Immuables",
      "flutter-bases-02-classes · Les Méthodes — Ce Que Peut Faire L'Objet",
      "flutter-bases-02-classes · Les Getters — Questions Instantanées",
      "flutter-bases-02-classes · Le Constructeur `factory` — Constructeur Spécial",
      "flutter-bases-02-classes · `.toEntity()` et `.toCompanion()` — Transformer Entre Couches",
      "flutter-bases-02-classes · `implements` — Respecter Un Contrat",
      "flutter-bases-02-classes · `sealed class` — États Fermés",
      "flutter-bases-02-classes · Les Constructeurs Nommés — Plusieurs Façons De Créer",
      "flutter-bases-02-classes · Résumé — Les Patterns Clés"
    ]
  },
  {
    "id": "f2",
    "label": "Zone 2 — Widgets : l'écran",
    "order": 2,
    "transition": "Les classes de la zone 1 deviennent visibles : un widget est une classe qui décrit un morceau d'écran. On apprend à assembler layout, style, gestes.",
    "topics": [
      "Tout est widget — la composition plutôt que l'héritage",
      "Les widgets de mise en page — Scaffold, Column, Row, Expanded, Padding",
      "BuildContext — le 'tu es ici' du widget dans l'arbre",
      "Cycle de vie d'un StatefulWidget — la checklist de l'hôtel",
      "Layout Flutter — 'Constraints go down, sizes go up, parent sets position'",
      "Widget vs Element vs RenderObject — les 3 arbres de Flutter",
      "Keys — dire à Flutter 'c'est le MÊME widget, juste déplacé'",
      "const — le mot-clé qui court-circuite les rebuilds",
      "ListView.builder — ne construire que ce que l'œil voit",
      "Animations — implicites (le framework gère) vs explicites (tu tiens le volant)",
      "Formulaires Flutter — Form, GlobalKey, validator",
      "Hot reload vs hot restart — recharger sans perdre sa place",
      "Bug résolu — Null check operator used on a null value",
      "flutter-bases-05-widgets · Les 4 Types De Widgets À Connaître",
      "flutter-bases-05-widgets · Les Widgets De Layout — Organiser L'Espace",
      "flutter-bases-05-widgets · BoxDecoration — Habiller Un Container",
      "flutter-bases-05-widgets · Texte — Styliser",
      "flutter-bases-05-widgets · GestureDetector vs InkWell vs FilledButton",
      "flutter-bases-05-widgets · Analyse Complète : BonCard",
      "flutter-bases-05-widgets · Widgets Réutilisables — `core/widgets/`",
      "flutter-bases-05-widgets · SafeArea — Respecter Les Encoches",
      "flutter-bases-05-widgets · RefreshIndicator — Pull-To-Refresh",
      "flutter-bases-05-widgets · Cheat Sheet Widgets",
      "flutter-7jours · JOUR 4 — Widgets : les briques de construction"
    ]
  },
  {
    "id": "f3",
    "label": "Zone 3 — Riverpod : l'état",
    "order": 3,
    "transition": "Un écran affiche des données qui changent. Riverpod les stocke hors des widgets et les leur fournit — c'est ce que ref.watch lit dans build().",
    "topics": [
      "Riverpod — le tableau de bord de l'avion",
      "Riverpod — ProviderScope, pourquoi il englobe toute l'app ?",
      "Bug résolu — widget rebuild infini avec ref dans build()",
      "flutter-bases-03-riverpod · Le Problème Sans Riverpod",
      "flutter-bases-03-riverpod · La Mécanique Centrale",
      "flutter-bases-03-riverpod · Les Types De Providers",
      "flutter-bases-03-riverpod · `ref.watch` vs `ref.read` vs `ref.listen`",
      "flutter-bases-03-riverpod · `AsyncValue` — Le Wrapper Des 3 États",
      "flutter-bases-03-riverpod · `AsyncValue.guard` — Le Try/Catch Automatique",
      "flutter-bases-03-riverpod · `keepAlive: true` — Provider Immortel",
      "flutter-bases-03-riverpod · `ref.invalidate` — Forcer Un Rechargement",
      "flutter-bases-03-riverpod · Les Providers Avec Paramètres — `family`",
      "flutter-bases-03-riverpod · Le Code Généré — `.g.dart`",
      "flutter-bases-03-riverpod · Cheat Sheet Providers",
      "flutter-7jours · JOUR 3 — Riverpod : le tableau de bord"
    ]
  },
  {
    "id": "f4",
    "label": "Zone 4 — Architecture et voyage de la donnée",
    "order": 4,
    "transition": "Widgets (zone 2) et providers (zone 3) en main, on voit la maison entière : API → repository → provider → widget, couche par couche.",
    "topics": [
      "Pourquoi Flutter plutôt que React Native pour Sonaby ?",
      "Clean Architecture — la maison à 3 étages",
      "Le cycle de vie métier d'un bon — le fil rouge de toute l'appli",
      "pubspec.yaml et pub.dev — d'où viennent dio, drift et riverpod",
      "flutter-7jours · JOUR 1 — L'Architecture : La Maison à 3 Étages",
      "flutter-bases-04-fetch · Le Voyage Complet D'Un Bon",
      "flutter-bases-04-fetch · Étape 1 — RemoteDatasource : Parler À L'API",
      "flutter-bases-04-fetch · Étape 2 — BonModel.fromJson : Parser Le JSON",
      "flutter-bases-04-fetch · Étape 3 — Repository : Combiner API Et Cache Local",
      "flutter-bases-04-fetch · Étape 4 — Provider : Exposer Au Widget",
      "flutter-bases-04-fetch · Étape 5 — Widget : Consommer La Donnée",
      "flutter-bases-04-fetch · Exemple Commenté Ligne Par Ligne — VoyageRemoteDatasource",
      "flutter-bases-04-fetch · Patterns À Mémoriser",
      "flutter-bases-04-fetch · Récapitulatif Du Pipeline"
    ]
  },
  {
    "id": "fd",
    "label": "Zone 5 — Démarrage de l'app",
    "order": 5,
    "transition": "Tu connais les widgets, l'état et les couches ; voici l'instant où tout s'assemble. main() prépare ce qui doit exister avant l'UI, puis runApp(ProviderScope) ouvre le conteneur, puis le widget racine branche thème et router — ce qui mène à la navigation.",
    "topics": [
      "main() — la checklist de démarrage de l'app, dans l'ordre",
      "MaterialApp.router — la racine qui branche thème et navigation"
    ]
  },
  {
    "id": "f5",
    "label": "Zone 6 — Navigation",
    "order": 6,
    "transition": "Les écrans existent ; reste à passer de l'un à l'autre. GoRouter décide de l'écran affiché, avec les redirections d'accès (connecté ou non).",
    "topics": [
      "flutter-7jours · JOUR 5 — Navigation : Les Portails GoRouter"
    ]
  },
  {
    "id": "f6",
    "label": "Zone 7 — Drift, synchro et mode hors ligne",
    "order": 7,
    "transition": "La donnée vient de l'API (zone 4), mais le réseau tombe : on la garde en local avec Drift et on la synchronise au retour. Attention : « hors ligne » ne veut pas dire « fonctionne hors ligne ».",
    "topics": [
      "Drift + Sync — le cahier de brouillon du chauffeur",
      "Bug résolu — données Drift figées après un POST API",
      "Optimistic Update — répondre avant d'avoir fini",
      "markRead optimiste — modifier l'écran d'abord, l'API ensuite, rollback si échec",
      "flutter-7jours · JOUR 6 — Drift + Sync : Le Mode Avion",
      "flutter-v12 · CHAPITRE 8 — Le piège central : « hors ligne » ne veut pas dire « fonctionne hors ligne »"
    ]
  },
  {
    "id": "f7",
    "label": "Zone 8 — Patterns avancés",
    "order": 8,
    "transition": "Les briques sont posées ; ici les habitudes qui rendent le code robuste et lisible, celles qu'on attend d'un dev confirmé.",
    "topics": [
      "Isolates — quand async/await ne suffit plus contre le jank",
      "Tests Flutter — unit, widget, integration : la pyramide des trois niveaux",
      "flutter-7jours · JOUR 7 — Patterns Avancés : Les Trucs Qui Font Pro"
    ]
  },
  {
    "id": "f8",
    "label": "Zone 9 — Parcours de bout en bout",
    "order": 9,
    "transition": "On relie tout : un geste de l'utilisateur (connexion, création d'un bon, scan de QR) traverse écran, état, API et cache. Chaque zone précédente y réapparaît.",
    "topics": [
      "flutter-parcours · PARTIE 0 — Lancer l'app, et savoir où regarder quand ça casse",
      "flutter-parcours · PARCOURS 1 — « Je tape Connexion » : l'authentification de bout en bout",
      "flutter-parcours · PARCOURS 2 — « Je crée un bon » : formulaire → API → cache local → liste",
      "flutter-parcours · PARCOURS 3 — « Je scanne le QR » : le chemin le plus riche",
      "flutter-parcours · PARTIE 4 — Ajouter un écran : la liste de contrôle",
      "flutter-parcours · ANNEXE — Où trouver quoi (par geste)",
      "flutter-7jours · ANNEXE — Où Trouver Quoi Dans Le Code"
    ]
  },
  {
    "id": "f9",
    "label": "Zone 10 — Fonctionnalités terrain (v1.2) : scanner, signalements, audio",
    "order": 10,
    "transition": "Les parcours montrent le mécanisme ; ces chapitres l'appliquent à de vraies fonctionnalités de l'app, avec les bugs réels rencontrés.",
    "topics": [
      "QR HMAC — vérifier un scan sans réseau, sans se faire avoir",
      "flutter-v12 · CHAPITRE 1 — Le scanner : le contrôle d'identité au portail · 🐛 BUG RÉEL — le secret des QR distribué à tous (corrigé `8d9146c`)",
      "flutter-v12 · CHAPITRE 1 — Le scanner : le contrôle d'identité au portail",
      "flutter-v12 · CHAPITRE 2 — Les signalements : le cahier de bord qui se vide tout seul · 🐛 BUG RÉEL — l'écran décoré qui ment (leçon 29)",
      "flutter-v12 · CHAPITRE 2 — Les signalements : le cahier de bord qui se vide tout seul",
      "flutter-v12 · CHAPITRE 3 — L'audio : la voix du dépôt, dans la langue du chauffeur · 🐛 BUG RÉEL — deux sources pour une vérité (leçon 27)",
      "flutter-v12 · CHAPITRE 3 — L'audio : la voix du dépôt, dans la langue du chauffeur"
    ]
  },
  {
    "id": "f10",
    "label": "Zone 11 — Documents, affectation, retour utilisateur",
    "order": 11,
    "transition": "Suite des fonctionnalités terrain : conformité, alertes et retours (vibration, toast, chargement).",
    "topics": [
      "flutter-v12 · CHAPITRE 4 — Documents et conformité, côté mobile",
      "flutter-v12 · CHAPITRE 5 — Affectation et alertes : qui conduit, et qui doit le savoir · 🐛 BUG RÉEL — le mapping écrit à la main (leçon 28)",
      "flutter-v12 · CHAPITRE 5 — Affectation et alertes : qui conduit, et qui doit le savoir",
      "flutter-v12 · CHAPITRE 6 — Le retour à l'utilisateur : vibration, toast, chargement · 🐛 BUG RÉEL — retour haptique Android (leçon 26) et journal réseau (leçon 32)",
      "flutter-v12 · CHAPITRE 6 — Le retour à l'utilisateur : vibration, toast, chargement"
    ]
  },
  {
    "id": "fn",
    "label": "Zone 12 — Notifications push (FCM)",
    "order": 12,
    "transition": "Firebase a été initialisé au démarrage et les routes existent : une notification peut maintenant ouvrir le bon écran, app ouverte, en arrière-plan ou tuée.",
    "topics": [
      "FCM — une notification, trois états d'app, trois chemins différents",
      "Deep-link FCM — du tap sur la notif au détail du bon, même app tuée",
      "Canal Android + notifications locales — pourquoi FCM seul ne suffit pas en foreground",
      "Bug résolu — l'ID de notification qui écrase la précédente",
      "Bug résolu — le refresh qui blanchit l'écran (flicker AsyncLoading)"
    ]
  },
  {
    "id": "f11",
    "label": "Zone 13 — Riverpod 3",
    "order": 13,
    "transition": "Ce que la montée de version change dans la zone 3 — à lire une fois l'ancien fonctionnement compris.",
    "topics": [
      "flutter-v12 · CHAPITRE 7 — Ce que change Riverpod 3 · 🐛 BUG RÉEL — l'ancien commentaire qui traîne",
      "flutter-v12 · CHAPITRE 7 — Ce que change Riverpod 3",
      "flutter-v12 · ANNEXE — Où trouver quoi"
    ]
  },
  {
    "id": "f12",
    "label": "Zone 14 — Leçons tirées des bugs réels",
    "order": 14,
    "transition": "Chaque bug des zones 9 à 11 devient une règle générale : une seule source de vérité, pas de données en dur, pas de secrets dans les journaux.",
    "topics": [
      "sessions-mobile · Leçon 9 — R8 et les modules optionnels : `-dontwarn` ciblé + garder les symboles",
      "sessions-mobile · Leçon 26 — Retour haptique Android",
      "sessions-mobile · Leçon 27 — Deux sources pour une même vérité",
      "sessions-mobile · Leçon 28 — Mapping écrit à la main entre deux systèmes",
      "sessions-mobile · Leçon 29 — Données fictives codées en dur",
      "sessions-mobile · Leçon 32 — Journal réseau et secrets"
    ]
  }
]
