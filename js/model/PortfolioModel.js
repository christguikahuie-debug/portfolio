/**
 * PortfolioModel
 * ------------------------------------------------------------
 * Toutes les données du portfolio sont centralisées ici.
 * Modifie ces valeurs pour mettre à jour le contenu du site
 * (photos, réseaux sociaux, expériences, services, compétences...).
 * Le View n'affiche que ce que ce modèle contient.
 * ------------------------------------------------------------
 */
class PortfolioModel {
  constructor() {
    this.profile = {
      name: "Christ Guikahuie",
      tagline: "Étudiant en informatique option genie logiciel — développement web & sécurité",
      photo: "assets/logos/christ.jpg", // ex: "assets/photo.jpg" — laisse null pour le placeholder
      phone: "+2250507193690", // <-- remplace par ton vrai numéro (format international)
      location: "yamoussoukro, Côte d'ivoire",
      availability: "Disponible pour missions freelance & stages",
      vision:
        "Construire des interfaces qui allient rigueur technique et sensibilité esthétique, où chaque interaction raconte quelque chose.",
      motto: "Coder avec précision, créer avec émotion.",
    };

    this.socials = [
      { label: "GitHub", url: "https://github.com/christguikahuie-debug" },
      { label: "LinkedIn", url: "https://linkedin.com/Christ Guikahuie" },
      { label: "WhatsApp", url: "https://wa.me/2250507193690" },
      { label: "Instagram", url: "https://instagram.com/777ch.rist" },
      { label: "Email", url: "mailto:christguikahuie@gmail.com" },
    ];

    this.cvUrl = "assets/CV_Christ_Guikahuie.pdf";

    this.experiences = [
      { title: "Le Bon Artisan", sub: "Plateforme marketplace", text: "Mise en relation clients / artisans avec dispatch par secrétaires. Modèle MLD et feuille de route en 8 phases." },
      { title: "Yakro Courses", sub: "Application de courses rapides (en développement)", text: "PWA en PHP/MySQL avec 4 rôles (client, vendeur, livreur, admin) et paiement GeniusPay." },
      { title: "VitiCoop", sub: "Gestion d'une coopérative viticole", text: "Application PHP/MySQL : cuves, contrats, négociants, livraisons, paiements et statistiques." },
      { title: "GENIUS MARKET", sub: "Application de vente de produits", text: "Application web HTML/CSS/JS, PHP et SQL, conçue en méthode Scrum à partir d'un rapport de gestion de projet." },
      { title: "Relai Santé", sub: "Application Node/Express + MongoDB", text: "Transformation de l'application en PWA installable, testée en local." },
      { title: "Institut Excellence", sub: "Site vitrine animé", text: "Écran de chargement, effets de survol et animations CSS pures, inspirés des TP HTML/CSS." },
      { title: "Refonte du site ESETEC", sub: "Site éducatif multi-pages", text: "Version plus professionnelle : accueil, à propos, formations, actualités et formulaire de contact PHP." },
      { title: "Location de maisons", sub: "Application mobile (conception)", text: "Application Flutter et Firebase qui met en relation maisons à louer et locataires, adaptée à la Côte d'Ivoire." },
      { title: "Gestion des étudiants", sub: "Application de gestion scolaire", text: "Tableau de bord multi-rôles pour établissement francophone, avec règles de gestion complètes." },
      { title: "Portfolio ebook MVC", sub: "Projet personnel", text: "Ce site : pages animées façon livre, architecture MVC, HTML/CSS/JS pur." },
    
    ];

    this.services = [
      { title: "Développement web", text: "Sites et applications sur mesure, du cahier des charges à la mise en ligne." },
      { title: "Intégration UI/UX", text: "Transformation de maquettes en interfaces fluides et responsives." },
      { title: "Modélisation de bases de données", text: "Conception de schémas MLD/MCD clairs et évolutifs." },
      { title: "Back-end PHP / MySQL", text: "Logique serveur, formulaires, authentification, gestion de données." },
      { title: "Audit & sécurisation basique", text: "Bonnes pratiques de sécurité pour sites et applications web." },
    ];

    this.skills = [
      { name: "HTML", level: "Avancé", logo: "devicon-html5-plain colored" },
      { name: "CSS", level: "Avancé", logo: "devicon-css3-plain colored" },
      { name: "JavaScript", level: "Intermédiaire", logo: "devicon-javascript-plain colored" },
      { name: "PHP", level: "Intermédiaire", logo: "devicon-php-plain colored" },
      { name: "MySQL", level: "Intermédiaire", logo: "devicon-mysql-plain colored" },
      { name: "React", level: "Débutant", logo: "devicon-react-original colored" },
      { name: "Python", level: "Intermédiaire", logo: "devicon-python-plain colored" },
      { name: "Java", level: "Débutant", logo: "devicon-java-plain colored" },
      { name: "C", level: "Intermédiaire", logo: "devicon-c-plain colored" },
      { name: "Node.js", level: "Débutant", logo: "devicon-nodejs-plain colored" },
    ];

    this.mockups = [
      { title: "Le Bon Artisan", text: "Marketplace artisans — landing page & dashboard." },
      { title: "Yakro Courses", text: "Courses rapides en PWA, vert et blanc, 4 espaces utilisateurs." },
      { title: "Relai Santé", text: "Application de santé installable (PWA)." },
      { title: "GENIUS MARKET", text: "Boutique web de vente de produits." },
      { title: "VitiCoop", text: "Gestion des récoltes et de la coopérative viticole." },
      { title: "Institut Excellence", text: "Site vitrine animé de l'institut." },
      { title: "Refonte du site ESETEC", text: "Site éducatif plus professionnel et attractif." },
      { title: "Gestion des étudiants", text: "Interface d'administration multi-rôles." },
      { title: "Galaxy Gallery", text: "Expérience romantique interactive." },
      { title: "Portfolio ebook", text: "Ce site — navigation façon livre numérique." },
    
    ];

    this.wip = [
      { title: "Le Bon Artisan — module paiement", sub: "Intégration du système de paiement contrat/adhérent", percent: 70 },
      { title: "Portfolio — personnalisation avancée", sub: "Animations avancées et contenu à jour", percent: 60 },
      { title: "Yakro Courses — développement réel", sub: "Inscription 3 étapes, validation admin, paiement GeniusPay", percent: 55 },
      { title: "Location de maisons — app Flutter", sub: "Conception de l'application avec Firebase", percent: 25 },
      { title: "Plateforme de jeux — défis", sub: "Conception : pièces, défis et vente de comptes", percent: 15 },
      { title: "Audit sécurité — laboratoire", sub: "Approfondissement Aircrack-ng en environnement contrôlé", percent: 40 },
      { title: "Audit sécurité — laboratoire", sub: "maitrise sur les logiciel microsoft", percent: 70 },
      { title: "Audit sécurité — laboratoire", sub: "Maitrise sur les reseau(LAN,MAN,WAN,VPN.....etc)", percent: 60 },
    ];

    this.readiness =
      "Réactif, rigoureux et curieux : je réponds sous 24h et je m'investis pleinement dans chaque projet, du premier échange jusqu'à la mise en ligne.";
  }
}
