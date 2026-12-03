import { ENTRIES, LENSES, NOTES, type Entry, type Lens, type Note } from "@/content/data";

export type Locale = "en" | "fr";

type EntryCopy = Partial<
  Pick<Entry, "title" | "type" | "summary" | "body" | "tags" | "role" | "outcome">
>;
type NoteCopy = Partial<Pick<Note, "title" | "summary" | "body" | "tags" | "coverAlt">>;

const FR_LENSES: Record<Lens, { label: string; description: string }> = {
  engineer: {
    label: "ingénierie-recherche",
    description: "Ce que j’étudie, conçois, construis et mets à l’épreuve.",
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
  "just-friends": {
    type: "clip musical",
    summary: "Un clip tourné en une semaine à Nottingham avec Nil Hervé, un ami rencontré pendant mon année d’anglais à Oxford.",
    body: `J’ai rencontré Nil Hervé à Oxford, au début de l’année que j’avais prise après le secondaire pour étudier l’anglais avec EF. Il rappait déjà depuis un moment. De mon côté, la musique me donnait un espace pour créer. On avait chacun un an pour décider de la suite et on en a passé une bonne partie à faire de la musique ensemble. On est restés proches quand je suis parti étudier à Nottingham et qu’il est retourné à Paris.

Quand Nil est venu me voir à Nottingham, je lui ai fait écouter Just Friends, un morceau sur lequel je travaillais. Je l’ai écrit et interprété sous le nom de Mike. rn.b a fait la première prod, que Sweaky a ensuite samplée. Nil a écouté le morceau et m’a proposé d’en faire un clip.

Pendant une semaine, je lui ai fait visiter la ville. Quand un endroit nous plaisait, on filmait sur place ou on revenait avec du matériel. Pour les plans de rue, on lançait le morceau sur une enceinte et je faisais du playback. J’ai donné un coup de main à la réalisation, et Nil a assuré l’essentiel de la réalisation et de la production. Le clip mélange des plans tournés pour l’occasion et des images du vlog qu’on faisait cette semaine-là. Moi qui étais mal à l’aise devant la caméra, j’ai dû m’habituer à l’avoir autour de moi aussi souvent.

Le souvenir qui me reste le plus, c’est le montage. Une fois les rushs réunis, on a affiché l’écran de l’ordi sur la télé, ouvert deux bières et commencé à monter. On a enchaîné les coupes, les effets visuels et le son en rigolant, sans voir la nuit passer. Quand on a fini, on a regardé l’heure : six heures du matin. On le dit même dans le vlog. La fatigue nous est tombée dessus d’un coup, quand on a réalisé qu’on venait de passer la nuit à monter un clip.`,
    tags: ["musique", "clip", "cinéma"],
    role: "Écriture et interprétation du morceau, présence à l’écran et contribution à la réalisation.",
    outcome: "Mise en ligne du clip de Just Friends sur YouTube.",
  },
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
