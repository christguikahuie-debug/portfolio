# Portfolio ebook — Christ

## Structure (MVC)

```
index.html                      → structure des 10 pages
css/style.css                   → design (bleu nuit / blanc), animation "livre", loaders
js/model/PortfolioModel.js      → toutes les données (Model)
js/view/PortfolioView.js        → affichage / DOM (View)
js/controller/PortfolioController.js → interactions / navigation (Controller)
js/view/Effects.js              → animations (intro, particules, curseur, tilt 3D, confettis)
css/animations.css              → styles des animations
js/app.js                       → point d'entrée
php/contact.php                 → traitement du formulaire (envoi email)
assets/                         → à remplir : photo, logos, CV, aperçus d'apps
```

## Les 10 pages

1. Couverture — nom + citation
2. Profil — photo, réseaux sociaux, boutons CV / contact
3. Expériences (10 boxes)
4. Services (5 boxes)
5. Compétences (10 langages)
6. Réalisations / maquettes
7. Travail en cours
8. Formulaire de contact
9. Carte de visite — photo, réseaux, localisation, disponibilité, vision, devise
10. Promptitude / disponibilité pour travailler

## Personnaliser le contenu

Tout se modifie dans **`js/model/PortfolioModel.js`** :
- `profile.photo` → mets le chemin de ta photo (ex: `"assets/photo.jpg"`)
- `socials` → tes vrais liens
- `experiences`, `services`, `skills`, `mockups`, `wip` → tes vrais textes
- `cvUrl` → chemin vers ton CV en PDF

## Logos de compétences

Les logos utilisent la police d'icônes **Devicon** (chargée via CDN dans
`index.html`). Chaque compétence a un champ `logo` dans `PortfolioModel.js`
avec la classe Devicon correspondante, ex:
`{ name: "HTML5", level: "Avancé", logo: "devicon-html5-plain colored" }`.

Pour changer un logo :
1. Trouve la classe voulue sur https://devicon.dev/ (cherche le langage,
   copie la classe, ex: `devicon-nodejs-plain colored`).
2. Remplace la valeur du champ `logo` correspondant dans le Model.

Pour utiliser une vraie image à la place (logo perso, SVG maison) :
1. Ajoute le fichier dans `assets/logos/`.
2. Dans `renderSkills()` (View), remplace
   `<i class="${s.logo}"></i>` par `<img src="${s.logo}" alt="${s.name}">`
   et mets le chemin du fichier comme valeur de `logo` dans le Model.

## Formulaire de contact (PHP)

`php/contact.php` valide les champs et envoie un email via `mail()`.
- Remplace `RECEIVER_EMAIL` par ta vraie adresse.
- Sous EasyPHP, `mail()` ne fonctionne pas nativement sans configuration
  SMTP : configure `php.ini` (section `[mail function]`) avec un relais
  SMTP (Gmail, Mailtrap, etc.) ou utilise une librairie comme PHPMailer
  pour plus de fiabilité.
- Le site doit être servi par un serveur PHP (EasyPHP, `php -S`) pour que
  la requête `fetch("php/contact.php")` fonctionne — ouvrir `index.html`
  directement en double-clic ne suffira pas pour le formulaire.

## Design

- Palette : bleu nuit profond (`--navy-950/900/800`) + blanc (`--white`),
  avec un bleu accent discret (`--accent`) pour les interactions.
- Effet "livre numérique" : chaque section est une page en 3D (`perspective`
  + `rotateY`) qui se tourne comme une vraie page.
- Navigation : flèches en bas, clavier (← →), swipe sur mobile, et un
  sommaire (bouton en haut à gauche) pour sauter directement à une page.
- Chaque bouton a une animation de chargement différente : trait qui glisse
  (couverture), barre de progression (CV), anneau qui pulse (contact),
  points qui rebondissent (formulaire), onde qui s'étend (CTA finale),
  spinner (flèches de navigation).
- Responsive : grilles qui passent en une colonne, photo centrée, texte
  adapté dès 860px et 480px de large.

## Prochaines étapes suggérées

- Ajouter tes vraies photos et logos dans `assets/`
- Remplacer les textes d'exemple par ton contenu réel
- Ajouter des captures d'écran dans les cases `.mockup-thumb`
- Configurer l'envoi d'email côté serveur

## Animations

Tout est dans `js/view/Effects.js` et `css/animations.css` (aucun impact sur le Model/Controller).
Pour couper une animation, commente l'appel dans le constructeur de `PortfolioEffects`.
Les animations respectent `prefers-reduced-motion`.

## CV

Copie ton CV dans `assets/CV.docx` (ou change `cvUrl` dans le Model).
