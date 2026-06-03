import { ENTRIES, LENSES, NOTES, type Entry, type Lens, type Note } from "@/content/data";

export type Locale = "en" | "fr";

type EntryCopy = Partial<
  Pick<Entry, "title" | "type" | "summary" | "body" | "tags" | "role" | "outcome">
>;
type NoteCopy = Partial<Pick<Note, "title" | "summary" | "body" | "tags" | "coverAlt">>;

const FR_LENSES: Record<Lens, { label: string; description: string }> = {
  engineer: {
    label: "ingénierie",
    description: "Ce que j'ai conçu, construit, réparé ou rendu plus fiable.",
  },
  entrepreneur: {
    label: "entrepreneuriat",
    description: "Entreprises, produits, opérations, erreurs et notes de terrain.",
  },
  investor: {
    label: "investissement",
    description: "Thèses, gains, pertes et ce qu'ils m'ont appris.",
  },
  artist: {
    label: "art",
    description: "Musique, dessins, peintures, poèmes et autres formes.",
  },
};

const FR_ENTRY_COPY: Record<string, EntryCopy> = {
  "first-rental-crowdfunding": {
    title: "Premier cash-flow locatif",
    type: "journal d'investissement",
    summary:
      "J'ai financé une petite part d'un projet immobilier déjà loué via un prêt participatif, surtout pour apprendre ce que signifient loyers mensuels possibles, capital immobilisé et risque réel.",
    body: `J'ai fait mon premier petit pas dans l'immobilier locatif via un projet de financement participatif adossé à un actif déjà exploité. Ce n'est pas de l'immobilier locatif au sens classique. Je n'achète pas un appartement, je ne deviens pas propriétaire, je ne gère pas de locataire. Je prête à une société de projet, et ma rémunération dépend d'une quote-part de loyers nets, puis du remboursement du prêt.

Cette nuance compte, parce que le produit ressemble de loin à de l'immobilier simple alors que le contrat raconte autre chose. Jusqu'ici, mes investissements immobiliers participatifs étaient surtout des opérations de marchands de biens ou de développement : des rendements cibles plus élevés, mais une temporalité longue, avec beaucoup d'attente avant de voir le remboursement et les intérêts arriver.

Le locatif change le rythme. Le rendement cible est plus bas, mais l'apprentissage arrive plus vite : si les loyers sont effectivement encaissés, une petite part peut revenir mensuellement. Ce n'est pas garanti. Vacance, impayés, retard, problème d'exploitation, revente moins bonne que prévu ou difficulté de l'emprunteur peuvent réduire le rendement attendu, voire mettre le capital à risque. La différence n'est donc pas que le risque disparaît. La différence, c'est qu'il devient plus concret à observer.

Ce qui m'intéresse surtout, c'est l'accessibilité. Quand on est étudiant, ou plus largement quand le cash-flow personnel est limité, l'investissement peut vite avoir l'air réservé aux gens qui ont déjà beaucoup de capital. Les petits tickets permettent d'apprendre sans jouer un rôle. Je peux lire les documents, comprendre les échéances, repérer les limites, et sentir l'écart entre un rendement cible et de l'argent qui arrive vraiment.

À cette échelle, l'intérêt n'est pas patrimonial au sens lourd. C'est une expérience disciplinée : continuer à avancer pendant que le capital reste limité, élargir les risques que je sais lire, et transformer de petites décisions réelles en jugement plus solide pour la suite.`,
    tags: ["immobilier", "financement-participatif", "locatif", "cash-flow", "apprentissage"],
    outcome:
      "Ouverture d'une première position adossée à des revenus locatifs, transformée en apprentissage concret sur l'accès, l'illiquidité, les loyers mensuels non garantis et le risque contractuel.",
  },
  "ebbinghaus-part-two": {
    title: "Ebbinghaus, partie deux",
    type: "journal produit edtech",
    summary:
      "Le moment où Ebbinghaus est passé d'un outil d'étude en alpha privée à un workspace de cours proche d'un MVP, avec workflows agentiques, site marketing public et limites produit plus claires.",
    body: `Cette deuxième partie est le moment où Ebbinghaus a cessé d'être seulement un outil d'étude prometteur pour commencer à ressembler à un petit produit. La première version prouvait que des fichiers de cours pouvaient devenir des fiches, des supports LaTeX et des sessions de révision. Cette passe posait une question plus dure : est-ce que tout le workspace peut aider un étudiant à préparer ses examens sans lui demander de recoller dix outils ensemble ?

L'origine reste personnelle. J'étais étudiant en master d'ingénierie, avec des examens proches, des cours énormes, et trop de supports dispersés : lectures, livres, tutorials, rapports, exemples de code, past papers, marking schemes et feuilles de formules. Mon workflow par défaut était papier et stylo. Ça marche, mais ça tient mal quand un cours devient une petite archive. Je voulais un seul endroit où compiler la matière, la transformer en connaissance utilisable, puis réviser activement depuis cette connaissance.

Cette contrainte a changé la promesse produit. Ebbinghaus n'est pas censé être "une app de flashcards avec IA". Le positionnement plus fort est un workspace d'étude ancré dans les sources de cours, où un tuteur personnel aide à transformer des fichiers désordonnés en workflow d'examen. Les flashcards comptent, la répétition espacée compte, les feuilles de formules comptent, et les corrections guidées de past papers comptent. La nouveauté, c'est qu'elles vivent ensemble, et que le tuteur peut agir dans le workspace au lieu de répondre à côté.

La passe agent a été le plus gros changement. L'assistant peut maintenant inférer une demande utilisateur, la mapper vers des workflows définis, et modifier l'état de l'application via des outils : relancer un support d'étude, ajouter ou traiter des sources, inspecter l'état d'un cours, marquer des cartes ou sources comme relues, et expliquer ce qui s'est passé. Il a aussi gagné une posture d'échec plus honnête. La leçon est simple : un agent produit utile a besoin d'état, de journaux d'action, de frontières d'outils, de chemins de récupération et de résultats visibles. Il ne peut pas juste avoir l'air sûr de lui.

Le reste du produit est devenu plus cohérent aussi. L'app a maintenant un Study kit status plus clair, un Study plan, des régions denses repliables, des cours archivés en lecture seule, un vocabulaire de review plus propre, une sélection de cartes avec review et suppression en masse, une surface Progress avec badges, des placeholders account/usage, des pages légales/footer, et un site marketing public qui ressemble à l'app au lieu de ressembler à une brochure séparée. Le projet a aussi gagné une documentation plus propre, des tags de release et une histoire de déploiement plus volontaire.

Ça reste une frontière MVP, pas un produit à échelle publique. Les gros cours mettent l'architecture actuelle sous pression, surtout la génération de cartes et le rendu de très grands decks. Le LaTeX dans les flashcards produit encore des artefacts qui demandent nettoyage déterministe et review. L'agent est utile maintenant, mais ce n'est pas encore JARVIS. Un lancement public sérieux demande encore stockage durable, object storage, queue de jobs, meilleure observabilité, billing, et un modèle de données plus solide.

La question business reste ouverte aussi. Je ne pense pas que le bon cadrage soit "battre Quizlet" ou "devenir Notion pour étudier". Ce serait délirant. La question plus réaliste est de savoir s'il existe une niche douloureuse où les outils existants sont assez maladroits pour qu'Ebbinghaus soit évidemment meilleur : cours d'ingénierie et de maths, supports européens fragmentés, révision centrée sur les past papers, et étudiants qui veulent de l'aide sourcée plutôt que des réponses IA génériques.

La prochaine preuve n'est donc pas une campagne de lancement. C'est une alpha fermée avec quelques vrais étudiants, idéalement des camarades et amis avec de vrais examens, des PDFs désordonnés, et assez de confiance pour dire les choses franchement. Le premier témoignage sera aussi le mien : si ce système m'aide à traverser les examens qui m'ont poussé à le construire, alors le projet mérite son prochain cycle de travail.`,
    tags: [
      "edtech",
      "llm",
      "ia-agentique",
      "répétition-espacée",
      "latex",
      "produit",
      "mvp",
      "alpha-privée",
      "workflow-d'étude",
    ],
    role: "Stratégie produit, design de l'app, conception des workflows agentiques, implémentation full-stack, direction du site marketing, déploiement et documentation.",
    outcome:
      "Atteinte d'une frontière MVP en alpha privée : app et site marketing livrés, cartes sourcées et supports LaTeX fonctionnels, workflows agentiques utilisables, documentation de release écrite, et prochaine phase recadrée comme validation d'alpha fermée plutôt que passage à l'échelle publique.",
  },
  ebbinghaus: {
    title: "Ebbinghaus",
    type: "produit edtech",
    summary:
      "Système d'étude en alpha privée qui transforme des cours réels en flashcards sourcées, fiches LaTeX et sessions de révision espacée.",
    body: `Ebbinghaus est parti d'une frustration simple : les étudiants ont déjà le contenu, mais transformer ce contenu en quelque chose d'utilisable pour réviser est lent, répétitif, et souvent abandonné au milieu. La tentation produit la plus évidente aurait été de construire "une app de flashcards avec IA". La version plus utile était de construire une boucle complète d'étude autour de vrais fichiers de cours.

Le MVP actuel permet de créer un cours, uploader des lectures, notes, fichiers de code, past papers et marking schemes, extraire du texte lisible, générer des flashcards sourcées, générer des supports d'étude en LaTeX, puis lancer une session de révision avec la logique Again, Hard, Good, Easy. Les formula sheets et exam walkthroughs sont traités comme des sources LaTeX éditables qui compilent en PDF, et non comme de faux documents rich text. Pour du contenu STEM, c'est beaucoup plus honnête.

Techniquement, la partie intéressante est que la génération n'est pas juste un gros prompt collé derrière un bouton. L'application a déjà une petite forme de runtime agentique : uploads repris par chunks, extraction, chunking, génération OpenAI sous JSON schema, chemins de vérification/correction, synchronisation d'état par utilisateur alpha, et compilation LaTeX. Ce n'est pas encore une architecture distribuée, mais ce n'est plus un simple wrapper non plus.

L'alpha tourne maintenant sur un VPS Hetzner derrière Caddy, avec Docker Compose autour du runtime et un vrai domaine sur app.ebbinghaus.be. Le projet est donc passé de "je peux partager un tunnel temporaire si mon laptop reste éveillé" à une alpha privée stable que des amis peuvent vraiment atteindre. Ça a aussi cristallisé une leçon d'infra simple : le DNS pointe seulement le nom vers un serveur ; Caddy route le hostname vers le bon port local ; Docker rend le runtime reproductible et limite ce que l'app touche sur l'hôte aux volumes explicitement montés.

Le système n'est toujours pas prêt pour une mise en ligne publique, et c'est important de le dire. Le stockage reste basé sur le filesystem, l'auth repose sur des codes alpha, et les fichiers uploadés comme le TeX généré doivent être traités comme des entrées non fiables même dans un conteneur. La prochaine étape technique n'est donc pas "ouvrir au public", mais améliorer l'auth, isoler davantage le parsing/la compilation LaTeX, et rendre le stockage plus durable.

Je l'ajoute ici maintenant parce que le but de cette archive n'est pas d'attendre qu'une chose ressemble à un produit fini pour en parler. Le MVP en l'état dit déjà quelque chose d'utile sur ma manière de construire : partir de la vraie boucle utilisateur, garder la différenciation ancrée dans une friction réelle, et rendre le système assez inspectable pour que la confiance survive au premier mauvais artefact généré.`,
    tags: [
      "edtech",
      "llm",
      "répétition-espacée",
      "latex",
      "tanstack-start",
      "produit",
      "alpha-privée",
    ],
    role: "Conception produit, architecture du runtime, implémentation et opérations d'alpha.",
    outcome:
      "Construction et déploiement d'une alpha privée fonctionnelle qui ingère des sources de cours, génère des flashcards et des supports LaTeX, puis fait tourner de vraies sessions de révision. Le déploiement VPS utilise maintenant Docker et Caddy derrière app.ebbinghaus.be ; la prochaine étape est une auth plus propre, un stockage durable et un meilleur isolement du traitement fichiers/TeX.",
  },
  "cyberphysical-robocup-soccer-teams": {
    title: "Équipes cyberphysiques RoboCup",
    type: "simulation robotique",
    summary:
      "Système de benchmarking RoboCup que j'ai construit en simulation 2D et 3D, avec comparaison de stratégies, sweeps OFAT de paramètres, analyse par rôle, documentation Doxygen et preuves de gestion de projet.",
    body: `Ce projet a traité le football RoboCup comme un benchmark d'ingénierie, pas comme une simple démonstration visuelle. L'équipe s'est appuyée sur des stacks RoboCup 2D et 3D existants, puis a utilisé des matchs répétés pour comparer des stratégies complètes et isoler les paramètres responsables des changements de comportement.

Le coeur technique était le pipeline de benchmarking. Les runs par stratégie comparaient BASIC, NOISE, DEFLOCK, HIPRESS, DIRECT et AGGRO. Les sweeps de paramètres variaient ensuite la portée de tir, le seuil de pressing et la formation autour de la baseline, afin d'interpréter les résultats des attaquants, défenseurs et gardiens par mécanisme plutôt que par simple nom de stratégie.

Le résultat utile n'était pas seulement qu'AGGRO était le meilleur bundle testé. Le résultat le plus fort était explicatif : augmenter la portée de tir améliorait la production offensive, un pressing plus fort augmentait récupérations et interceptions tout en réduisant la stabilité défensive, et la formation changeait l'exposition aux tirs subie par le gardien. Le simulateur 2D séparait mieux les stratégies ; le simulateur 3D comprimait les résultats parce que la dynamique incarnée rendait les buts plus rares et plus bruités.

Mon rôle était à la fois technique et organisationnel. J'ai construit le pipeline de benchmarking 2D, puis un chemin de benchmarking 3D indépendant quand le projet avait besoin d'avancer plus vite, et j'ai étendu les deux environnements avec la couche d'expériences paramétriques. J'ai aussi proposé l'approche initiale par comparaison de stratégies et traduit le feedback de la design review en méthode OFAT d'isolation des paramètres, qui est devenue l'argument technique le plus solide.

En plus de ce travail d'implémentation, j'ai assuré la coordination, intégré la narration finale des preuves, cadré honnêtement la frontière Stage 1, et préparé la surface logicielle publique avec README, notes de benchmark, documentation API Doxygen et déploiement GitHub Actions.`,
    tags: [
      "robotique",
      "robocup",
      "simulation",
      "benchmarking",
      "multi-agent",
      "doxygen",
      "gestion-projet",
    ],
    role: "Lead technique et team lead : construction du pipeline de benchmarking 2D, construction d'un chemin de benchmark 3D indépendant, ajout de la couche OFAT sur les deux environnements, cadrage de la méthodologie stratégie-vers-paramètres, coordination de l'équipe, intégration du rapport et préparation du dépôt public/Doxygen.",
    outcome:
      "Livraison d'un package Stage 1 de simulation et d'analyse : workflows RoboCup 2D/3D, benchmarking par stratégie et OFAT, interprétation par rôle, preuves de gestion de projet et documentation API publiée.",
  },
  "argus-real-time-safety-supervisor": {
    title: "A.R.G.U.S.",
    type: "systèmes embarqués",
    summary:
      "Superviseur de sécurité temps réel, validé sur banc, pour un bras robotique : caméra, machine d'état guardian, interlock et contrôle servo sur Raspberry Pi 5.",
    body: `A.R.G.U.S. a commencé comme un brief de systèmes embarqués temps réel et est devenu une chaîne matérielle/logicielle complète de sécurité pour un petit bras robotique. Le système observe un flux caméra en direct, détecte l'exposition d'une couche couleur dangereuse, et fait passer chaque commande de mouvement par une logique guardian et interlock avant qu'elle atteigne le bras.

Le choix de conception important était de rendre l'arrêt explicite. Les images dangereuses passent par GuardianStateMachine et RobotInterlock avant que MotionController pilote le MeArm via une carte servo PCA9685. Sur le banc, le flux validé était : détecter le danger, arrêter la routine, se rétracter vers une pose plus sûre, figer, puis attendre un acquittement opérateur avant de reprendre.

Ma contribution portait sur le mouvement et l'orchestration : AppController, MotionController, le chemin de sortie PCA9685, les modes d'exécution, les contrôles CLI et le câblage matériel. Le travail a forcé la frontière logicielle à suivre le système physique : timing caméra, latence servo, entrée opérateur et contrat de machine d'état devaient rester cohérents en conditions live.

Le banc final tournait sur Raspberry Pi 5 avec caméra Pi, PCA9685, MeArm à quatre servos et bouton GPIO physique d'acquittement. Les métriques rapportées par le projet incluaient un traitement image sous la milliseconde, une détection dangereuse en 4 ms, une émission de freeze en 458 ms et un arrêt contrôlé dans la cible du projet.`,
    tags: ["c++", "raspberry-pi", "opencv", "embarqué", "robotique", "sécurité", "temps-réel"],
    role: "Responsable d'AppController et MotionController : sortie servo PCA9685, modes d'exécution, contrôles CLI, câblage matériel et intégration des commandes de mouvement avec le flux guardian/interlock.",
    outcome:
      "Validation d'une démo live sur Raspberry Pi 5 où une entrée caméra dangereuse déclenche l'arrêt de routine, la rétraction de sécurité, le maintien en freeze et une reprise contrôlée par acquittement opérateur.",
  },
  "mobile-robot-hybrid-controller": {
    title: "Contrôleur hybride de robot mobile",
    type: "rapport de contrôle",
    summary:
      "Contrôleur MATLAB de navigation pour robot mobile combinant suivi de points, évitement d'obstacles par ANN et récupération wall-follow, archivé avec son état qualitatif actuel et une analyse quantitative en travaux futurs.",
    body: `Ce travail de contrôleur de robot mobile vient du devoir ENG5009 Advanced Control. Le simulateur MATLAB fourni contenait le modèle du robot, la génération des murs, le modèle de capteurs et la boucle de tracé. Mon travail consistait à construire et régler la logique de contrôle capable d'abord d'atteindre un point cible, puis de parcourir une série de checkpoints en évitant les obstacles.

Le contrôleur final est volontairement petit. Un suivi de point rotate-then-drive donne la direction du but, une couche ANN à seuil réagit aux lectures d'obstacles asymétriques, et un mode de récupération wall-follow de style Bug prend le relais quand l'ANN cale près des murs frontaux ou dans une symétrie locale. L'arbitrage est explicite : arrêt, puis wall-follow, puis évitement ANN, puis suivi de point.

Le rapport est l'artefact que je veux garder. Il est proche d'un niveau publiable par sa structure, son positionnement dans la littérature, ses figures et sa justification de conception, mais il reste honnête sur son caractère surtout qualitatif. Les paramètres ont été choisis par observation en simulation plutôt que par optimisation formelle, et le chemin final est faisable plutôt qu'optimal.

Les travaux futurs sont donc clairs : ajouter des dérivations formelles plus fortes pour le contrôleur et transformer la comparaison qualitative en analyse quantitative. Des métriques utiles seraient le temps de complétion des checkpoints, la longueur de chemin, la marge de collision, le nombre de récupérations, l'erreur de cap et la sensibilité aux variantes de carte ou de seuil.`,
    tags: [
      "matlab",
      "contrôle",
      "robotique",
      "robots-mobiles",
      "évitement-obstacles",
      "simulation",
      "rapport",
    ],
    role: "Conception, implémentation et réglage du contrôleur MATLAB ; comparaison des variantes suivi de point, évitement ANN, récupération fixe et wall-follow ; rédaction du rapport.",
    outcome:
      "Production d'un rapport presque publiable et de preuves de simulation montrant que le contrôleur hybride préserve la progression dans le champ d'obstacles fourni. Les travaux futurs portent sur des dérivations formelles plus fortes et une analyse quantitative.",
  },
  "ledger-engine-v2": {
    title: "Ledger Engine v2",
    type: "système",
    summary:
      "Noyau de comptabilité en partie double, réécrit autour d'un journal d'événements append-only et de réducteurs déterministes.",
    body: `La première version dérivait sous charge. Les requêtes de réconciliation grandissaient avec le nombre de comptes, et chaque correction historique demandait des migrations manuelles. v2 traite chaque écriture comme un événement immuable et calcule les soldes comme un pli sur un flux stable et ordonné.

Le gain principal n'est pas la performance, même si elle s'est améliorée. Le gain, c'est que l'audit devient simple : chaque état, à chaque instant, est une fonction pure du journal jusqu'à ce point. Les corrections sont de nouveaux événements, jamais des modifications. Le système est devenu assez fiable pour être laissé tranquille.

Construit en Rust, avec une couche Postgres LISTEN/NOTIFY pour les consommateurs en aval. Environ 14 000 lignes, ~91 % de couverture ligne. Six semaines en shadow mode avant bascule.`,
    tags: ["rust", "postgres", "comptabilité", "event-sourcing"],
    role: "Conception du modèle de réducteurs, écriture du noyau, supervision de la migration.",
    outcome: "Clôture mensuelle réduite de 4 jours à 6 heures. Zéro rollback depuis le lancement.",
  },
  "operator-letter-q3-2024": {
    title: "Lettre opérateur, T3 2024",
    type: "lettre",
    summary:
      "Lettre trimestrielle à l'équipe sur le mix de revenus, l'arrêt du segment consumer et la manière d'embaucher sous contrainte.",
    body: `Trois choses ce trimestre. D'abord, la concentration des revenus a franchi un seuil qui ne me convient plus : les trois premiers clients représentent 61 %. Nous ne changeons pas de stratégie pour autant ; nous changeons de cadence. L'outbound reprend en novembre.

Ensuite, le segment consumer. Il a servi de canal de découverte et nous avons appris ce que nous devions apprendre. Il ne justifie plus l'attention qu'il coûte. Nous l'arrêtons par étapes au T4 et remboursons quand c'est approprié.

Enfin, le recrutement. Nous avançons toujours plus lentement que ce que le marché attend d'une entreprise à notre stade. C'est un choix. Chaque embauche rend l'équipe plus simple ou plus difficile à coordonner, et je préfère une année plus lente à une année plus bruyante.`,
    tags: ["opérations", "écriture", "lettres"],
    role: "Auteur.",
  },
  "thesis-vertical-llms": {
    title: "Thèse d'investissement : outillage LLM vertical",
    type: "mémo",
    summary:
      "Note de position sur pourquoi les prochains produits LLM utiles seront étroits, opinionated, et proches d'outils internes au départ.",
    body: `Les copilotes horizontaux sont devenus nécessaires et peu rentables. La surface intéressante se trouve dans des workflows étroits (gestion de sinistres, revue de contrats, réconciliation freight) où le modèle n'est qu'une partie d'un système qui possède déjà données, utilisateurs et relation commerciale.

Trois motifs que j'accepte d'underwriter : (a) des produits façonnés par le workflow qui ressemblent d'abord à des outils internes puis deviennent des plateformes ; (b) l'arbitrage du coût d'inférence comme moat temporaire, à convertir en données propriétaires sous 18 mois ; (c) des verticales régulées où la dette d'intégration est le moat, pas le modèle.

Je n'underwrite pas : wrappers de foundation models sans flywheel de données, ni decks "AI for X" qui ressemblent à un deck SaaS de 2014 avec un nom remplacé.`,
    tags: ["llm", "thèse", "saas", "vertical"],
  },
  "close-the-books": {
    title: "Clore les dossiers",
    type: "essai",
    summary:
      "Sur la discipline de finir, et pourquoi je traite la fin d'un projet comme un travail séparé.",
    body: `La plupart de ce que j'ai abandonné n'a pas été abandonné au début. C'était quelque part entre 80 % et 95 %, dans la partie du travail qui n'a plus d'élan et pas encore de public. Le travail de clôture.

Clore est une compétence à part entière. C'est écrire le README qui rend la chose transmissible, supprimer les trois branches qui ne seront jamais mergées, régler les petites dettes que l'on connaît en privé, et dire clairement, par écrit, ce que la chose a fait et n'a pas fait. C'est l'acte le plus sous-estimé d'une vie de travail.

Je planifie maintenant la clôture comme je planifie le départ. Une chose finie, même petite, compose. Une chose presque finie se dégrade.`,
    tags: ["pratique", "écriture", "processus"],
  },
  "graphite-studies": {
    title: "Études au graphite, 2023-2024",
    type: "série de dessins",
    summary:
      "Quarante petits dessins au graphite réalisés sur quatorze mois. Surtout des mains, surtout le soir.",
    body: `Une pratique privée devenue série presque par accident. J'ai commencé à dessiner des mains le soir parce que je voulais une activité quotidienne sans livrable. Après un an, il y en avait quarante.

Ils ne sont pas techniquement ambitieux. Le point, c'était le rythme. Je les ai scannés fin 2024, et une petite sélection vit ici.`,
    tags: ["dessin", "graphite", "pratique", "mains"],
  },
  "first-company-postmortem": {
    title: "Postmortem : première entreprise, 2017-2020",
    type: "postmortem",
    summary:
      "Ce que j'ai bien fait, ce que j'ai mal compris, et ce que je ne crois plus sur la construction d'une première entreprise.",
    body: `Nous avons vendu en 2020 pour moins que le dernier tour et plus que ce que les fondateurs avaient raison d'espérer. Les deux peuvent être vrais. Trois ans plus tard, voilà ce que je pense qu'il s'est passé.

Juste : recruter lentement la première année, choisir un marché difficile, refuser de lever une Series A sur une croissance que je ne pensais pas durable. Faux : croire que le produit porterait le fondateur, construire trop avant de facturer, confondre amour client et volonté de payer. Je ne crois plus que la ténacité du fondateur soit un bon prédicteur. La distribution l'est.`,
    tags: ["postmortem", "première-entreprise", "leçons"],
  },
  "memo-fintech-infra-2023": {
    title: "Mémo : infrastructure fintech, fin 2023",
    type: "mémo",
    summary:
      "Position prise sur l'orchestration des paiements à un moment où la catégorie semblait saturée, alors qu'elle ne l'était pas.",
    body: `Le pitch que j'entendais en 2023 disait que l'orchestration était une fonctionnalité, pas une catégorie. C'était faux, et le biais derrière (les entreprises d'infra devraient être "thin") a tenu de bons investisseurs loin d'une vague qu'ils auraient dû voir.

J'ai écrit un petit chèque dans une équipe de cet espace en novembre 2023. La thèse était simple : chaque moyen de paiement supplémentaire transforme une intégration ponctuelle en coût opérationnel récurrent, et quelqu'un va absorber ce coût professionnellement.`,
    tags: ["fintech", "paiements", "mémo"],
  },
  "tiny-pcb-clock": {
    title: "Petite horloge PCB",
    type: "hardware",
    summary:
      "Une horloge de bureau 35x35mm autour d'un ATtiny et d'un afficheur 7 segments. Un projet de week-end qui a duré quatre mois.",
    body: `Commencé comme projet de week-end, terminé comme étude du scope creep. La première version fonctionnait en deux jours. Les seize week-ends suivants sont partis dans le boîtier, le firmware basse consommation, et une petite série de dix envoyée à des amis.

Je ne recommande pas de concevoir son propre PCB pour économiser de l'argent. Je recommande de le faire une fois.`,
    tags: ["hardware", "pcb", "projet-parallèle"],
  },
  "generative-prints-001": {
    title: "Tirages génératifs, série 001",
    type: "série d'impressions",
    summary:
      "Douze impressions risograph générées depuis un petit programme Rust et imprimées en deux couleurs.",
    body: `Le programme fait vingt pages de Rust et produit des sorties déterministes à partir d'une seed. J'ai généré environ trois cents candidats, sélectionné douze images, puis les ai imprimées sur une RISO empruntée en deux couleurs.

La partie intéressante était la sélection : rester avec les sorties pendant deux week-ends et voir lesquelles revenaient. Le travail génératif rend l'étape curatoriale visible d'une manière que le dessin ne rend pas toujours.`,
    tags: ["génératif", "riso", "rust", "impression"],
  },
  "infra-bill-audit-2024": {
    title: "Audit de facture infra, mi-2024",
    type: "note d'opération",
    summary:
      "Audit ligne par ligne de notre facture cloud, qui a récupéré 38 % sans changement d'architecture.",
    body: `La plupart des économies venaient de trois endroits : environnements non-prod inactifs, tier Postgres managé surdimensionné pour un pic qui n'est jamais revenu, et egress vers un fournisseur dont nous avions déjà migré.

À faire chaque année. Moins cher qu'une réarchitecture, et très instructif sur le comportement réel du système.`,
    tags: ["opérations", "cloud", "coût"],
  },
  "reading-list-2024": {
    title: "Liste de lecture, 2024",
    type: "liste",
    summary:
      "Quarante et un livres terminés en 2024, avec les sept que je recommanderais vraiment.",
    body: `Les sept : *Seeing Like a State* (Scott), *The Idea of the Brain* (Cobb), *A Pattern Language* (Alexander et al.), *The Power Broker* (Caro, enfin), *Working in Public* (Eghbal), *The Goal* (Goldratt), *Piranesi* (Clarke).

Abandonnés ou sautés : beaucoup. Le temps passé à abandonner un livre est du temps passé à honorer le temps.`,
    tags: ["lecture", "liste", "annuel"],
  },
  "early-employee-handbook": {
    title: "Manuel early employee (brouillon)",
    type: "manuel",
    summary:
      "Court guide pour les dix premières personnes d'une entreprise, écrit pour elles, pas pour le fondateur.",
    body: `La plupart des conseils "first ten" sont écrits pour les fondateurs. Celui-ci est pour les personnes qu'ils recrutent : quoi demander pendant l'offre, comment lire des termes d'equity sans payer un avocat, comment savoir quand partir.

Environ 9 000 mots pour l'instant. J'y ajoute quelque chose tous les quelques mois quand une situation me fait souhaiter que quelqu'un l'ait écrit.`,
    tags: ["recrutement", "écriture", "manuel"],
  },
};

const FR_NOTE_COPY: Record<string, NoteCopy> = {
  "what-argus-taught-me-about-realtime-systems": {
    title: "Ce qu'A.R.G.U.S. m'a appris sur les systèmes temps réel",
    summary:
      "Post-mortem sur pourquoi une démo robotique fonctionnelle a quand même échoué au test central d'architecture temps réel, et comment je la reconstruirais depuis le modèle événementiel.",
    tags: [
      "ingénierie",
      "systèmes-embarqués",
      "temps-réel",
      "robotique",
      "architecture",
      "postmortem",
      "argus",
      "coursework",
      "apprentissage",
    ],
    coverAlt:
      "Banc d'essai A.R.G.U.S. avec bras robotique, caméra, Raspberry Pi et surface de test.",
    body: `A.R.G.U.S. est le projet que j'ai le plus besoin de garder honnêtement dans l'archive, parce que c'est l'exemple récent le plus clair d'un système qui semblait plus réussi de l'extérieur qu'il ne l'était de l'intérieur.

La version publique de l'histoire est facile à raconter. Un petit bras robotique observe un flux caméra en direct. Un pipeline vision détecte l'exposition d'une couche couleur dangereuse. Une machine d'état guardian décide quand le mouvement doit s'arrêter. Un interlock bloque le chemin de mouvement. Un Raspberry Pi pilote une carte servo PCA9685. La démo de banc tourne. Le README est solide. La documentation est étendue. Les logs montrent des mesures de latence. Le site, le wiki, les pages Doxygen et les surfaces sociales existent.

Tout cela est vrai.

Ce n'est pas la leçon.

La vérité plus profonde est qu'A.R.G.U.S. n'a pas échoué parce que l'idée était faible ou parce que l'équipe n'a pas travaillé. Il a échoué techniquement parce que l'implémentation a dérivé vers "faire marcher la démo" au lieu de faire correspondre l'architecture au modèle temps réel que le cours évaluait vraiment.

Les évaluateurs ne demandaient pas principalement si le robot pouvait bouger et s'arrêter. Ils demandaient si le code démontrait un système C++ temps réel propre et orienté objet : des capteurs qui produisent des événements, des callbacks qui transportent l'information entre frontières, des machines d'état qui réagissent directement à ces événements, et du code actionneur isolé derrière une interface fiable. Ils voulaient que la structure interne prouve les acquis d'apprentissage.

Notre système avait les bons noms. CameraCapture, VisionProcessor, GuardianStateMachine, RobotInterlock, MotionController, PhysicalButtonModule et MetricsLogger étaient des concepts sensés. L'échec venait du fait qu'une trop grande partie du vrai comportement vivait hors de ces concepts, dans un AppController énorme.

Ce fichier est devenu le projet. Il connaissait le flux caméra, le flux bouton, le clavier, le rendu UI, les transitions d'état, les routines de mouvement, les timers, les retries, les watchdogs, les métriques, le pose slewing et l'arrêt. Quand un seul fichier possède autant de choses, l'existence de classes séparées cesse d'être convaincante. Les classes deviennent des pièces contrôlées par un programme procédural central plutôt que des modules autonomes aux responsabilités claires.

C'était l'échec structurel. Le code avait des objets, mais le système n'avait pas vraiment une propriété orientée objet.

L'échec temps réel était plus net. Nous utilisions libcamera2opencv, qui est un framework caméra basé sur callbacks. C'était la bonne direction. Mais ensuite le callback caméra était enveloppé dans un buffer interne, protégé par mutex et condition variable, exposé via waitForNextFrame, consommé par un thread dans AppController, poussé dans une file de messages, puis finalement vidé par la boucle principale.

Autrement dit, nous avons pris une API callback et réintroduit autour d'elle un modèle getter/waiting.

C'est exactement le genre de chose qu'un cours de programmation temps réel est conçu pour remarquer. Le fait que des callbacks apparaissent quelque part dans le code ne suffit pas si l'effet architectural reste une boucle centrale qui attend des choses et demande l'état aux composants.

L'UI OpenCV a aggravé l'argument. imshow et waitKey sont acceptables pour une démo rapide de labo. Ce sont de mauvais centres de gravité pour un chemin de sécurité temps réel. Dans A.R.G.U.S., la boucle live mélangeait traitement image, rendu UI, entrée clavier, dessin du dashboard, mises à jour d'état et coordination du mouvement. Le chemin de sécurité et le chemin d'affichage étaient trop emmêlés, donc un correcteur pouvait raisonnablement demander si le système était temps réel ou simplement interactif.

Le travail sur la latence est la partie qui tenait vraiment. Les évaluateurs ont reconnu que le projet évaluait bien les latences et le taux d'échantillonnage. Cela veut dire que les instincts de mesure n'étaient pas faux. Mais mesurer la latence ne sauve pas une architecture qui route les événements temps réel à travers des waits, des queues, des getters et une énorme boucle de contrôle.

Cette distinction compte.

Un système peut avoir de bonnes mesures et être mal structuré. Un système peut utiliser des threads sans être event-driven. Un système peut avoir des classes sans avoir d'encapsulation réelle. Un système peut produire une démo fonctionnelle et quand même échouer au standard architectural qu'il devait démontrer.

C'est la leçon principale que je veux garder.

Si je reconstruisais A.R.G.U.S., je ne commencerais pas par la démo robot. Je commencerais par la chaîne événementielle, testée sans hardware :

Un événement image entre dans le système. La vision le transforme en décision de sécurité. Le guardian transforme cette décision en transition d'état. L'interlock transforme la transition en permission de mouvement ou commande de freeze. MotionController exécute la commande derrière une petite interface matérielle.

Cette chaîne serait le premier produit.

Pas de fenêtre OpenCV. Pas de dashboard. Pas de routine servo. Pas de README poli. Seulement une fausse caméra, un faux hardware moteur, et des tests C++ prouvant qu'une image dangereuse finit par appeler freezeMotion sans boucle centrale qui la poll.

Après cela seulement, j'attacherais la vraie caméra. CameraCapture exposerait onFrame, start et stop. Le callback libcamera serait enregistré directement et livrerait des FrameEvent à l'étape suivante. Il ne serait pas reconverti en waitForNextFrame.

Puis j'attacherais le bouton. PhysicalButtonModule exposerait un callback d'edge simple, pas un contrat de polling central. La classe bouton posséderait la gestion des fronts GPIO et émettrait des événements opérateur vers le haut.

Puis j'attacherais le mouvement. MotionController resterait petit : initialise, set targets, freeze, enable, shutdown. Il ne saurait rien de l'UI, des routines, de la caméra ou du guardian. RobotInterlock serait le seul endroit qui décide si le mouvement est autorisé.

Ensuite j'écrirais la couche de composition runtime, et je la garderais ennuyeuse. Son travail serait de connecter les objets et de gérer le cycle de vie. Elle ne devrait pas traiter chaque frame elle-même. Si la classe runtime commence à trop savoir, ce n'est pas un progrès. C'est l'ancien AppController qui revient sous un autre nom.

L'UI viendrait en dernier et serait observationnelle. Elle pourrait s'abonner à des snapshots et envoyer des commandes opérateur, mais elle ne posséderait pas le chemin de sécurité. Si l'UI se fige, le guardian doit continuer. Si le dashboard est fermé, la chaîne caméra-interlock doit rester vivante. Cette séparation n'est pas du polish. C'est le design temps réel.

Les tests partiraient aussi de l'architecture. Je voudrais des tests pour les transitions GuardianStateMachine, le freeze et resume de RobotInterlock, des frames synthétiques safe/unsafe pour VisionProcessor, la livraison callback d'une fausse CameraCapture, la livraison d'un faux edge bouton, et un test d'intégration runtime prouvant qu'une entrée dangereuse atteint le faux hardware moteur. Les scripts shell pourraient toujours valider le hardware, mais ils ne seraient pas le centre de la preuve.

La documentation serait écrite autrement aussi. Elle ne dirait pas principalement "voici ce que fait le produit." Elle montrerait le diagramme de flux événementiel, le diagramme de threads, les contrats de callbacks, la table des responsabilités de classes, et les endroits où le blocage est interdit ou isolé. Pour ce cours, l'architecture n'était pas un détail d'implémentation. L'architecture était l'évaluation.

Il y a aussi une leçon humaine ici. Près d'une deadline, il est naturel de centraliser le contrôle. Tout mettre dans un controller. Ajouter des flags. Ajouter des queues. Ajouter des waits. Ajouter des retries. Patcher la démo jusqu'à ce qu'elle survive. Cet instinct peut sauver une présentation, mais il peut aussi détruire la structure même que le travail est censé prouver.

Je dois reconnaître cela plus tôt.

Quand un projet est évalué sur son architecture, la démo n'est pas la source de vérité. Le flux de contrôle l'est. Les frontières de classes le sont. Le modèle de propriété l'est. Les points de test le sont. La question n'est pas "est-ce que je peux le faire marcher pour vendredi ?" La question est "est-ce que le système s'explique encore quand quelqu'un lit le code sous pression ?"

A.R.G.U.S. ne s'expliquait pas assez bien.

C'est la vérité académique du projet. La vérité personnelle est différente, et tout aussi importante. A.R.G.U.S. a été la première fois où j'ai construit un robot presque à partir de rien. J'arrivais avec un parcours d'aérospatial et de mécanique/manufacturing/matériaux, justement parce que ma compréhension du contrôle, de l'électronique, du logiciel embarqué et de l'informatique me semblait trop superficielle. Ce projet a forcé toutes ces zones faibles à se rencontrer dans un objet posé sur le banc.

Je n'avais jamais vraiment codé sérieusement en C++. J'avais assez évité Linux pour avoir, sur un autre projet, rebâti le travail sur macOS parce que Linux me faisait peur. À la fin d'A.R.G.U.S., Linux était devenu l'endroit naturel où commencer un travail proche du hardware. J'étais passé par la configuration Raspberry Pi, le plumbing caméra, les build systems C++, le GPIO, le contrôle servo, les scripts shell, les logs, et la frustration particulière du hardware réel qui refuse de se comporter comme une abstraction propre.

La même chose s'est produite physiquement. Je n'avais pas fait beaucoup de câblage ou de soudure pour un projet avant. Je n'avais pas vraiment touché à la CAO depuis un moment. Pour A.R.G.U.S., j'ai travaillé sur le châssis, repris la 3D, fabriqué des pièces, câblé l'électronique, géré batteries et connexions physiques, puis intégré le logiciel avec quelque chose qui pouvait réellement bouger. Ce n'était pas un projet de contrôle robotique avancé. Il n'y avait pas de matrices de Denavit-Hartenberg ni de cinématique sérieuse. Mais c'était quand même une chaîne robotique complète : concevoir, fabriquer, câbler, coder, observer, commander et arrêter.

C'est pour cela que la note a moins fait mal une fois que je l'ai comprise. Un résultat autour de 60% n'est pas un échec. Il dit : l'artefact existait, le système était intégré, la démo avait de la substance, mais la théorie et l'architecture étaient trop superficielles pour les bandes supérieures. C'est un jugement juste. D'une certaine manière, il aurait été pire que le projet reçoive une très bonne note pour un système que j'avais surtout vibe-codé au-delà de ma propre compréhension. Une bonne université devrait voir à travers cela.

L'erreur de calibration compte plus que le nombre. Je pensais que le projet était plus proche d'un bon B ou d'un A parce que la surface visible était forte. Les évaluateurs ont jugé la structure cachée. Cet écart m'a montré où je m'étais appuyé sur un assistant IA au-delà de ma capacité à le superviser.

C'est probablement la leçon moderne de programmation ici. Le problème n'est pas d'utiliser l'IA. Le problème est de demander à un agent IA de combler des trous de compréhension que je ne peux pas encore inspecter. En Python, où j'ai plus d'heures, je peux résister à l'abstraction inutile. Je peux voir quand une fonction helper est seulement décorative, quand un script devrait rester simple, quand la structure est plus grande que le problème. En C++, je n'avais pas encore cette résistance. Une complexité plausible pouvait passer parce que je ne savais pas toujours distinguer l'ingénierie nécessaire du brouillard architectural.

Coder avec l'IA demande quand même un chef de projet technique. Pas un manager qui distribue seulement des tâches, mais quelqu'un qui comprend assez le travail pour challenger les experts, inspecter les interfaces et savoir quand l'histoire ne tient pas. Sur A.R.G.U.S., je n'étais pas encore ce manager. Je donnais des instructions dans un domaine où je ne pouvais pas pleinement lire les conséquences.

Cela ne rend pas le travail inutile. Cela rend la leçon chère. Le projet avait un vrai chemin hardware, de vraies mesures, de la vraie documentation, un vrai effort et un vrai résultat. Il m'a appris C++, Linux, le câblage, l'intégration embarquée, et la différence entre une démo fonctionnelle et une architecture temps réel défendable. Mais la chose la plus importante qu'il a produite pour moi n'était pas seulement le bras robotique qui s'arrêtait sur le banc.

C'était cette règle :

Ne pas construire les systèmes temps réel depuis la démo vers l'intérieur. Les construire depuis le modèle événementiel vers l'extérieur.

Les capteurs émettent des événements. Les étapes de traitement transforment les événements. Les classes de sécurité émettent des commandes. Les actionneurs exécutent les commandes. L'UI observe. Le main câble. Aucune boucle centrale ne devrait posséder la vérité temps réel.

Si j'avais suivi cette règle dès la première semaine, A.R.G.U.S. aurait été un autre projet.`,
  },
  "on-archives-not-portfolios": {
    title: "Sur les archives, pas les portfolios",
    summary: "Pourquoi j'ai arrêté de maintenir un portfolio et commencé à garder une trace.",
    tags: ["méta", "écriture", "archive"],
    coverAlt: "Deux boîtes d'archive claires sur une étagère doucement éclairée.",
    body: `Un portfolio est un document de vente. Il sélectionne, polit, présente, et le critère de sélection est presque toujours : "ceci impressionnera quelqu'un." Ce critère déforme discrètement ce que l'on fabrique. Sur assez d'années, on commence à choisir des projets pour le portfolio qu'on écrira plus tard, et le travail se rétrécit.

Une archive est différente. Le critère d'inclusion est simplement : est-ce arrivé, et est-ce que cela vaut la peine d'en garder une trace ? Les échecs restent. Les travaux à moitié finis restent. Les lettres restent. La forme du registre est celle de la vie de travail, pas celle du pitch.

J'ai fait ce changement il y a environ un an. Le premier mois, l'absence de polish se sentait : envie d'ajouter un badge "featured", de recadrer une capture, d'écrire dans une voix marketing. J'ai attendu que ça passe. Ce qui reste est quelque chose que je peux assumer dans dix ans, parce que cela ne demande rien au visiteur.

Le coût est réel. Une archive ne convertit pas. Elle ne génère pas de leads, ne construit pas une personal brand, ne performe pas sur les plateformes faites pour la performance. Elle s'accumule lentement, et reste lisible surtout pour les personnes qui ont déjà une raison de regarder. C'est tout le point.`,
  },
  "the-cost-of-context": {
    title: "Le coût du contexte",
    summary:
      "Notes sur pourquoi garder plusieurs domaines en tête coûte cher, et pourquoi cela vaut quand même la peine.",
    tags: ["pratique", "ingénierie", "investissement"],
    coverAlt: "Un carnet ouvert, posé avec des feuilles ocre et ivoire.",
    body: `Travailler entre ingénierie, opérations, investissement et une pratique artistique discrète n'est pas une stratégie. C'est une description de la manière dont mon attention se comporte quand on la laisse tranquille. Je ne le défends pas. Je note le coût.

Le coût, c'est le contexte. Chaque domaine a son vocabulaire, son rythme, sa définition d'une bonne journée. Les journées d'ingénierie sont longues et ininterrompues ; les journées d'investissement sont courtes et conversationnelles ; les journées d'opération sont réactives ; les journées de dessin sont petites et souvent le soir. Les taxes de changement sont réelles et pas symétriques. Une bonne session d'ingénierie détruite par un call investisseur coûte plus cher que l'inverse.

Ce qui rend la chose supportable, c'est que les domaines ne sont pas séparés. Le goût d'ingénierie apparaît dans la lecture d'un mémo. Les réflexes d'opération apparaissent dans le dessin. La pratique du dessin apparaît, surtout, dans la patience nécessaire pour rester avec un système avant de le changer. Rien de tout cela n'est une compétence transférable au sens LinkedIn. C'est un sédiment.

Je ne le recommande pas. Je l'écris pour que, les années où les taxes semblent les plus lourdes, je garde la trace d'avoir choisi cela.`,
  },
  "what-investing-taught-me-about-product": {
    title: "Ce que l'investissement m'a appris sur le produit",
    summary:
      "Trois habitudes prises en analysant les entreprises des autres, qui ont changé ma manière de construire les miennes.",
    tags: ["investissement", "produit", "leçons"],
    coverAlt: "Une tasse de café à côté d'un carnet en cuir et d'un stylo sur du lin chaud.",
    body: `Un. Lire la cap table avant le pitch. Pas parce qu'elle prédit l'issue, mais parce qu'elle dit ce que le fondateur a déjà décidé à propos de la distribution de valeur, et c'est souvent plus porteur que le deck. Équivalent produit : lire le schéma avant la spec.

Deux. Time-boxer la diligence. Ce qu'une quatrième réunion révèle n'est presque jamais, dans mon expérience, ce qui compte vraiment. La décision était souvent disponible après la deuxième réunion ; le reste cherche du confort. Je l'applique maintenant aux revues produit : si je ne peux pas dire pourquoi je planifie une troisième revue, je devrais décider.

Trois. Underwriter une histoire que l'on défendrait dans cinq ans, pas cinq mois. Les investissements dont je suis le plus fier étaient démodés à l'entrée. Les fonctionnalités dont je suis le plus fier aussi.`,
  },
  "drawing-as-rest": {
    title: "Dessiner comme repos",
    summary: "Une pratique du soir qui n'est ni productive, ni thérapeutique, ni pour quelqu'un.",
    tags: ["pratique", "dessin", "repos"],
    coverAlt: "Un crayon posé sur du papier crème sous une lampe douce du soir.",
    body: `Je dessine la plupart des soirs entre quinze minutes et une heure. Ce n'est pas productif ; rien ne sort de la pièce. Ce n'est pas thérapeutique ; je ne me sens pas traité ensuite. Ce n'est pas pour quelqu'un, parce que je ne montre presque rien. C'est plus proche de marcher.

Ce que j'en retire, c'est l'absence de métriques. Pas de compte, pas de streak, pas d'audience, pas de courbe d'amélioration que je surveille. Je m'assois avec un crayon et un petit morceau de papier pendant un moment, puis j'arrête. Le lendemain je recommence, ou non. Les deux vont bien.

Un ami m'a demandé un jour à quoi servait cette pratique. La réponse honnête est peut-être que c'est la partie de ma semaine qui ne sert à rien. Tout le reste sert à quelque chose. Les dessins sont la soupape.`,
  },
};

export function localizeEntry(entry: Entry, locale: Locale): Entry {
  if (locale === "en") return entry;
  return { ...entry, ...FR_ENTRY_COPY[entry.slug] };
}

export function localizeNote(note: Note, locale: Locale): Note {
  if (locale === "en") return note;
  return { ...note, ...FR_NOTE_COPY[note.slug] };
}

export function entries(locale: Locale): Entry[] {
  return ENTRIES.map((entry) => localizeEntry(entry, locale));
}

export function notes(locale: Locale): Note[] {
  return NOTES.map((note) => localizeNote(note, locale));
}

export function sortedLocalizedEntries(locale: Locale): Entry[] {
  return entries(locale).sort((a, b) => b.date.localeCompare(a.date));
}

export function sortedLocalizedNotes(locale: Locale): Note[] {
  return notes(locale).sort((a, b) => b.date.localeCompare(a.date));
}

export function localizedTags(locale: Locale): string[] {
  return Array.from(
    new Set([
      ...entries(locale).flatMap((entry) => entry.tags),
      ...notes(locale).flatMap((note) => note.tags),
    ]),
  ).sort();
}

export function getLocalizedEntry(slug: string, locale: Locale): Entry | undefined {
  const entry = ENTRIES.find((item) => item.slug === slug);
  return entry ? localizeEntry(entry, locale) : undefined;
}

export function getLocalizedNote(slug: string, locale: Locale): Note | undefined {
  const note = NOTES.find((item) => item.slug === slug);
  return note ? localizeNote(note, locale) : undefined;
}

export function localizedLenses(locale: Locale) {
  if (locale === "en") return LENSES;
  return LENSES.map((lens) => ({
    ...lens,
    label: FR_LENSES[lens.slug].label,
    description: FR_LENSES[lens.slug].description,
  }));
}

export function localizedLensLabel(slug: Lens, locale: Locale): string {
  if (locale === "fr") return FR_LENSES[slug]?.label ?? slug;
  return LENSES.find((lens) => lens.slug === slug)?.label ?? slug;
}

export function localizedLensLabels(slugs: Lens[], locale: Locale): string[] {
  return slugs.map((slug) => localizedLensLabel(slug, locale));
}

export function localizedStatusLabel(status: Entry["status"], locale: Locale): string {
  if (locale === "en") return status;
  const labels: Record<Entry["status"], string> = {
    active: "actif",
    archived: "archivé",
    "in-progress": "en cours",
    historical: "historique",
    draft: "brouillon",
  };
  return labels[status];
}

export function entriesByLocalizedLens(slug: Lens, locale: Locale): Entry[] {
  return entries(locale)
    .filter((entry) => entry.lenses.includes(slug))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatLocalizedDate(
  iso: string,
  locale: Locale,
  opts?: {
    long?: boolean;
  },
) {
  if (!opts?.long) return iso.slice(0, 10);
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function localizedPath(locale: Locale, path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === "en") {
    if (normalized === "/fr") return "/";
    if (normalized.startsWith("/fr/")) return normalized.slice(3) || "/";
    return normalized;
  }
  if (normalized === "/") return "/fr";
  if (normalized === "/fr" || normalized.startsWith("/fr/")) return normalized;
  return `/fr${normalized}`;
}
