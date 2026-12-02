# ISALIPLS Beauty Experience

Application web d'essayage virtuel de gloss pour la maison **ISALIPLS**. Le parcours complet — accueil, selfie, collection, essayage, comparaison — fonctionne sans compte, sans serveur d'images et sans collecte de données : la photo et le rendu restent dans le navigateur.

Le projet contient **deux surfaces distinctes** :
- le **site public** (`/`, `/experience`, `/selfie`, `/catalog`, `/try-on`, `/comparison`), dont les routes et fonctionnalités sont conservées ; l'accueil reçoit la nouvelle direction artistique ;
- la **vraie application mobile installable** (`/app`), avec son propre shell, ses modes cliente/vendeuse et son installation PWA.

Réalisée avec Next.js (App Router), React, TypeScript, Tailwind CSS, MediaPipe Face Landmarker, Canvas 2D/WebGL et Three.js. Installable en PWA.

L'accueil 2026 s'ouvre sur **l'image de campagne fournie** — une femme au maquillage glamour, les lèvres gloss, dans un univers de roses et de satin. La composition éditoriale place le texte à gauche et le visage à droite sur desktop ; sur mobile, l'image passe en pleine largeur et le texte dans un panneau nacré. Les quatre gloss officiels sont ensuite présentés en fiches éditoriales, puis mis en scène dans une **scène Three.js** construite à partir de leurs détourages réels.

![Accueil ISALIPLS](docs/screenshots/01-accueil.jpg)

![Produits réels en scène 3D](docs/screenshots/06-experience-3d.jpg)

## Application mobile ISALIPLS (`/app`)

L'application est une PWA mobile-first, séparée du site public, qui s'ouvre en mode `standalone` une fois installée. Le site public et ses routes restent inchangés.

### Écrans de l'application
1. **Accueil** (`/app`) — logo officiel, bienvenue, mode Cliente / Vendeuse, bouton « Essayer mes gloss », « Prendre un selfie », « Importer une photo », accès catalogue, bloc « INSTALLER ISALIPLS » et rappel confidentialité.
2. **Catalogue** (`/app/catalog`) — quatre gloss réels, douze teintes filtrables, fiche de teinte et bouton d'essai.
3. **Selfie** (`/app/selfie`) — caméra frontale, cadre, capture, reprise, import galerie, validation, gestion des permissions.
4. **Essayage** (`/app/try-on`) — détection MediaPipe, masque des lèvres, douze teintes instantanées, intensité, contour, avant/après, réinitialisation, ajustement manuel en repli.
5. **Comparaison** (`/app/comparison`) — curseur horizontal, retour à l'essayage, recommencer, enregistrement local de l'aperçu.

### Deux modes, un seul moteur
- **Cliente** : selfie personnel et essayage.
- **Vendeuse** : photographie d'une cliente avec consentement explicite obligatoire (case à cocher), puis présentation des teintes. Les deux modes utilisent exactement le même moteur d'essayage et les mêmes données locales.

### Installation
- Bouton **« INSTALLER ISALIPLS »** sur le site (accueil, pied de page) et dans l'application.
- **Android / Chrome** : invite d'installation native (`beforeinstallprompt`), icône officielle ISALIPLS, ouverture en plein écran.
- **iPhone / Safari** : dialogue avec les étapes « Partager → Sur l'écran d'accueil → Ajouter ».
- Manifeste : `id` et `start_url` sur `/app`, `display: standalone`, `orientation: portrait`, icônes 192/512/maskable, raccourcis Selfie / Essayage / Catalogue.
- Service worker versionné (`isalipls-v4-gh-pages`) : pré-cache des écrans web et app, cache-first des images/polices/modèle, navigation hors ligne.

![Application ISALIPLS — accueil](docs/screenshots/07-app-accueil.jpg)

![Application ISALIPLS — essayage](docs/screenshots/08-app-essayage.jpg)

![Application ISALIPLS — comparaison](docs/screenshots/09-app-comparaison.jpg)

![Installation iPhone](docs/screenshots/10-app-installation.jpg)

![Application — selfie](docs/screenshots/12-app-selfie.jpg)


## Fonctionnalités

### Les cinq écrans
1. **Accueil** (`/`) — image de campagne fournie, composition éditoriale, univers ISA / ISALIPLS, collection premium, scène 3D Three.js, palette, section d'essayage virtuel avec capture réelle de l'app, shorts produits, galerie beauté et appel à l'action final.
2. **Selfie** (`/selfie`) — caméra frontale, cadre de cadrage, détection de présence du visage, capture, reprise, import galerie, validation.
3. **Collection** (`/catalog`) — quatre gloss issus de la photographie officielle, douze teintes filtrables par famille, fiche de teinte et bouton « Essayer ».
4. **Essayage** (`/try-on`) — détection des lèvres, rendu du gloss, sélecteur de douze teintes, intensité, comparaison maintenue « avant », affichage du contour détecté, réinitialisation, mode caméra direct.
5. **Comparaison** (`/comparison`) — curseur avant/après accessible, téléchargement local de l'aperçu, retour à l'essayage, redémarrage du rituel.

### Fonctionnel vérifié
- Les douze teintes changent le rendu instantanément, sans reprise de photo.
- L'intensité (0–100 %) module la couche cosmétique.
- Le rendu conserve la texture, les reliefs et les reflets des lèvres (multiply + overlay + specular screen), plutôt qu'un aplat.
- La caméra est libérée à la sortie de l'écran et lors du passage en veille.
- En cas d'échec du moteur local, un **contour manuel** (position, taille, inclinaison) prend le relais.
- Le mode direct suit les lèvres image par image avec lissage temporel.
- Aucune requête vers un domaine tiers (vérifié : seules les ressources locales sont chargées).
- Contrastes et tailles de texte audités sur les six écrans, en mobile et en desktop : **0 texte sous 4,5:1**, **0 libellé sous 12 px**.
- Scène produit Three.js avec les vrais flacons : sélection, glisser/tourner, lumière studio et fallback statique.
- Nouvelle composition : image de campagne exacte, collection éditoriale, section d'essayage avec capture réelle de l'app, galerie beauté et CTA final.
- Header premium avec cinq entrées, bouton application distinct, compactage au scroll et menu mobile.
- Révélations au scroll, transitions de page, barre de progression et états de survol/focus, avec repli `prefers-reduced-motion`.

## Lisibilité et contraste

La nouvelle direction artistique conserve la signature de la maison tout en reconstruisant la hiérarchie pour rester lisible en extérieur ou en faible luminosité :

- échelle d'encre dédiée : `#3d1622` (titres), `#53303a` (texte courant), `#6b4550` (labels), `#7a5a2c` (or textuel) ;
- plus aucune couleur de texte en dessous de 4,5:1 sur crème, rose poudré et rose clair ;
- taille racine à 17 px sur desktop et mobile, corps de texte à 16–17 px, micro-labels à 12,5 px minimum ;
- graisse 500 pour les capitales espacées (Jost 300 était trop fin aux petites tailles) ;
- logo du header agrandi (48 px) et wordmark renforcé ;
- bouton secondaire avec bordure bordeaux à 55 % et fond blanc ;
- zones tactiles de 44 px minimum.

## Direction artistique

- **Palette 2026** : rose poudré `#F4C8D1`, rose champagne `#F8DDE1`, rose intense `#E98BAA`, bordeaux profond `#70243F`, rouge cerise `#A82042`, or champagne `#D6B16D`, blanc nacré `#FFF9FA`, noir doux `#292127`.
- **Composition** : alternance de sections nacrées, rose poudré, bordeaux profond et photographies pleine largeur ; filets d'or, grands titres Cormorant, interface Jost.
- **Hero** : l'image de campagne fournie est utilisée telle quelle, avec un voile dégradé nacré côté texte pour la lisibilité ; aucun visage ni logo n'est masqué par les boutons.
- **Navigation** : Accueil, Nos gloss, Nos teintes, Essayage virtuel, Notre univers, bouton distinct « L'application » ; header qui se compacte au scroll ; menu mobile raffiné.
- **Hiérarchie** : titres éditoriaux jusqu'à 5,6 rem, corps de texte 0,95–1 rem, micro-labels à 12 px minimum.
- **Accessibilité** : contrastes ≥ 4,5:1 sur les surfaces claires et les surfaces bordeaux, zones tactiles ≥ 44 px, focus visibles, `prefers-reduced-motion` respecté.

## Scène produit 3D et motion design

- **Three.js réel** : les quatre gloss sont des plans texturés à partir des **détourages des photographies officielles**. Le packaging, les couleurs et le lettrage restent les pixels du produit ; la scène ajoute profondeur, ombres de contact, poussière d'or et lumière de studio.
- **Interaction** : sélection par vignette, glisser à la souris ou au doigt pour faire tourner la scène, produit actif qui avance et s'agrandit, rotation douce en automatique.
- **Tokens visuels** : fond bordeaux profond, halos cerise/or, sol sombre, raccord avec l'image de campagne.
- **Performance** : `three` chargé en import dynamique, rendu limité au viewport, `devicePixelRatio` plafonné, pause hors écran, nettoyage complet des géométries, matériaux, textures et WebGL au démontage.
- **Fallback** : si WebGL n'est pas disponible, les quatre détourages sont affichés en grille statique.
- **Motion system** : entrée du hero en fondu/zoom, révélations au scroll, header qui se compacte, survols produits, transitions de teintes et micro-interactions ; repli `prefers-reduced-motion`.
- **Images** : photographie de campagne, recadrages produits et captures de l'application servis par Next/Image ; les vidéos restent chargées à la demande.

## Shorts produits

Quatre films courts fournis par la maison sont intégrés dans une section compacte `#shorts` :
- **Noël ISALIPLS** — la collection sous les lumières ;
- **Le geste** — quatre flacons dans la lumière ;
- **La texture** — la brillance en mouvement ;
- **La matière** — le détail des tubes.

La section est présente sur l'accueil du site et dans l'application (`/app`). Les vidéos sont encodées en H.264 pour le web (640×360, 960×540 pour la vidéo de Noël, ~2 Mo au total) avec posters. Lecture au toucher, une seule vidéo à la fois, son coupé par défaut, contrôles natifs pour le son. Les posters sont mis en cache par le service worker ; les vidéos restent chargées à la demande.

![Shorts produits](docs/screenshots/13-shorts-produits.jpg)

![Galerie beauté](docs/screenshots/14-galerie-beaute.jpg)

![Appel à l'action final](docs/screenshots/15-cta-final.jpg)

![Palette ISALIPLS](docs/screenshots/16-palette.jpg)



## Démarrage

Prérequis : **Node.js 20.9+** (testé avec Node 24), npm.

```bash
npm install
npm run dev
```

Ouvrir <http://localhost:3000> pour le site, et <http://localhost:3000/app> pour l'application mobile. La caméra nécessite **HTTPS** ou `localhost`.

Les ressources lourdes sont déjà présentes dans le dépôt :

| Ressource | Emplacement | Taille |
| --- | --- | --- |
| Modèle MediaPipe | `public/models/face_landmarker.task` | 3,7 Mo |
| Runtime WASM MediaPipe | `public/models/wasm/` | ~29 Mo |
| Polices auto-hébergées | `public/fonts/` | ~600 Ko |
| Logos et photographies | `public/branding/`, `public/products/` | ~3 Mo |
| Image de campagne | `public/branding/hero-eclat.jpg` | 224 Ko (fournie, optimisée) |
| Shorts produits | `public/videos/` | ~2 Mo (4 films + posters) |

Régénération facultative :

```bash
npm run models   # retélécharge le modèle + les polices Google (auto-hébergées ensuite)
npm run assets   # recrée les recadrages produits et les icônes (Python + Pillow)
```

## Build et production

```bash
npm run build
npm start
```

Vérifications :

```bash
npm run typecheck
```

### Déploiement

- **Vercel / Netlify / Node** : `npm run build` puis `npm start` (ou import du dépôt sur Vercel). Aucune variable serveur n'est nécessaire.
- Définir `NEXT_PUBLIC_SITE_URL` (URL HTTPS publique) pour les métadonnées Open Graph et le manifeste.
- **HTTPS obligatoire** en production : l'API caméra est bloquée sur `http://` hors localhost, et l'installation PWA l'exige.
- Le manifeste ouvre `/app` en mode standalone. Vérifier que `/app`, `/manifest.webmanifest`, `/sw.js` et `/icons/*` sont servis par le même domaine.
- Les en-têtes de cache longs pour `/models` et `/fonts`, ainsi que `no-cache` pour `/sw.js`, sont configurés dans `next.config.ts`.
- Le modèle (3,7 Mo) et le WASM (~29 Mo) doivent être servis par le même domaine que l'application. Aucun CDN tiers n'est utilisé.

## Architecture

```
src/
  app/
    page.tsx                 Accueil éditorial
    experience/page.tsx      Point d'entrée du rituel
    selfie/page.tsx          Caméra + import
    catalog/page.tsx         Collection et palette
    try-on/page.tsx          Studio d'essayage
    comparison/page.tsx      Comparateur avant/après
    offline/page.tsx         Repli hors ligne (service worker)
    app/                     Application PWA mobile
      layout.tsx             Shell app (header + navigation basse)
      page.tsx               Accueil application
      catalog/page.tsx       Catalogue
      selfie/page.tsx        Caméra + import
      try-on/page.tsx        Essayage
      comparison/page.tsx    Avant / après
    template.tsx             Transition de page
    manifest.ts              Manifeste PWA
    globals.css              Direction artistique, tokens, motion (Tailwind v4)
  components/
    app/                     AppShell, accueil, selfie, catalogue, essayage, comparaison
    branding/                Logos officiels, sceaux
    home/                    Hero éditorial, collection premium, scène Three.js, sections app/gamme
    camera/                  Écran selfie du site
    catalog/                 Cartes produits
    try-on/                  Studio du site
    comparison/              Curseur avant/après du site
    experience/              Passerelle caméra / galerie
    motion/                  Reveal, barre de progression
    shorts/                  Section et lecteur des shorts produits
    pwa/                     Installation, service worker
    ui/                      Boutons, ornements, pastilles, curseur
    providers/               Contexte d'expérience (session locale + mode app)
  hooks/
    useCamera.ts             Cycle de vie du flux caméra
    useFaceLandmarker.ts     Chargement et inférence MediaPipe
    useLipTracking.ts        Détection des lèvres sur photo
    useVirtualGloss.ts       Dessin du cadre + couche cosmétique
  lib/
    canvas/geometry.ts       Contours de lèvres, lissage, gabarit manuel
    canvas/gloss.ts          Rendu cosmétique (masque + blending + brillance)
    canvas/image.ts          Préparation locale des photos
    mediapipe/               Chargement singleton du modèle
    privacy/storage.ts       sessionStorage uniquement
  data/
    products.ts              Quatre gloss officiels
    shades.ts                Douze teintes de démonstration
    shorts.ts                Quatre films produits fournis
  types/                     Types partagés
public/
  branding/                  Logos officiels, maquette, OG
  products/                  Photographie de collection + recadrages
  videos/                    Shorts produits optimisés + posters
  models/                    Modèle et runtime local
  icons/                     Icônes PWA + écrans de lancement
  fonts/                     Polices auto-hébergées
scripts/
  fetch-assets.mjs           Téléchargement local modèle/polices
  prepare-assets.py          Recadrages produits, icônes, écrans de lancement
docs/screenshots/            Captures de référence
```

## Moteur de maquillage virtuel

1. **Détection locale** : MediaPipe Face Landmarker (478 points, `numFaces: 1`) exécuté avec le délégué GPU, repli CPU si nécessaire. Le modèle et le WASM sont servis depuis `/models`.
2. **Contour des lèvres** : les indices `FACEMESH_LIPS` (contour externe + ouverture buccale) sont convertis en polygones normalisés, avec lissage exponentiel en mode direct.
3. **Masque** : remplissage du contour externe puis effacement de l'ouverture, avec un flou de 1–2 px pour éviter une découpe dure.
4. **Rendu** : la teinte est appliquée en `multiply` (conserve ombres et texture), renforcée en `overlay`, puis une couche spéculaire (reflet lèvre inférieure, points lumineux, film) est composée en `screen`. La finition (satin, gloss, velours) module l'intensité du reflet.
5. **Performance** : les calques sont mis en cache par taille ; le mode direct limite la résolution de travail à 900 px de large et détecte environ 14 fois par seconde. La version photo reste la voie principale.
6. **Repli** : en cas d'échec du modèle (WASM indisponible, appareil trop limité), un contour manuel réglable (5 curseurs) est proposé automatiquement, avec le même pipeline de rendu.

## Confidentialité

- Aucune photo n'est envoyée à un serveur : les images sont des data URLs manipulées localement.
- La photo est conservée dans `sessionStorage` (onglet courant), effacée à la fermeture de l'onglet ou via « Recommencer ».
- Aucun compte, aucun cookie, aucun outil de mesure d'audience, aucune API distante de reconnaissance faciale.
- Le service worker ne met en cache que les ressources de l'application et le modèle local ; il n'intercepte jamais les photos.
- Le flux caméra est arrêté à la sortie de l'écran et lors du passage de l'onglet en arrière-plan.

## PWA

- Manifeste (`/manifest.webmanifest`) : `id` et `start_url` sur `/app`, `display: standalone`, orientation portrait, icônes 192/512/maskable, raccourcis app.
- Service worker (`public/sw.js`, version `isalipls-v2-app`) : pré-cache des écrans du site **et** de l'application, ressources statiques et modèle en cache-first, navigation en réseau d'abord avec page `/offline`.
- Installation : invite native Android/Chrome, instructions Safari pas à pas sur iPhone.
- L'application reste utilisable dans le navigateur sans installation ; l'installation est facultative.
- Écrans de lancement iOS et icône officielle ISALIPLS.

## Tests effectués

- `npm run typecheck` : aucune erreur.
- `npm run build` : build de production réussi, 16 routes générées (site + app).
- Toutes les routes web et app répondent en 200 ; une URL inconnue renvoie bien 404.
- Image de campagne : `hero-eclat.jpg` 1672×941 (224 Ko) chargée localement, sans ressource tierce.
- Parcours web automatisé dans Chrome : import d'une photo → selfie validé → détection des lèvres → changement de teinte → contour → comparaison → réglage du curseur.
- Parcours application automatisé (`/app`) : import d'une photo → validation → détection → teinte Rose Poudré → passage à Fuchsia → comparaison avant/après.
- Capture caméra testée avec un flux vidéo de test Chrome : caméra active → déclencheur → photo capturée → validation → détection des lèvres sur `/app/try-on`.
- Mode vendeuse : selfie bloqué avant consentement, débloqué après la case de consentement.
- Mode dégradé du site : modèle bloqué → panneau manuel ouvert automatiquement, rendu fonctionnel.
- Caméra refusée : message explicite, boutons « Réessayer » et « Importer une photo ».
- PWA : service worker `activated`, aucune ressource tierce chargée (uniquement `127.0.0.1:3100`), application `/app` rechargée **hors ligne** avec succès.
- Chrome DevTools `Page.getInstallabilityErrors` : **aucune erreur d'installabilité** ; manifeste `start_url: /app?source=pwa`, `display: standalone`.
- Instructions iPhone/Safari vérifiées en émulation d'agent iPhone (texte Safari + Partager).
- Contrôles ciblés de taille et de contraste sur les nouvelles sections, en 390×844 et 1440×1000 : aucune étiquette sous 12 px, contrastes renforcés sur les surfaces bordeaux et rose ; l'audit automatisé précédent reste valable pour les pages inchangées.
- Scène 3D : canvas WebGL actif, quatre gloss issus des détourages officiels, sélection par vignette vérifiée (`Gloss Glamour` / Fuchsia), rotation au glisser testée.
- Navigation : ancres `#palette` et `#univers` vérifiées, menu mobile (7 liens) fonctionnel, aucun débordement horizontal à 390 px.
- Shorts produits : section `#shorts` sur le site et dans l'application ; lecture au toucher testée (une seule vidéo à la fois, son coupé par défaut).

## Limites connues

- **Les tests physiques Android et iPhone n'ont pas été réalisés** dans cet environnement : l'installabilité, le mode standalone, le service worker, le hors-ligne et les instructions iOS ont été validés dans Chrome/émulation mobile. Un test sur appareil réel reste nécessaire avant mise en production.
- La caméra exige un contexte sécurisé (HTTPS ou localhost). Safari iOS exige HTTPS.
- Les photos HEIC non décodables par le navigateur sont refusées avec un message ; un JPEG/PNG fonctionne.
- Le premier chargement du moteur de détection télécharge ~33 Mo (modèle + WASM) depuis l'application elle-même ; il est ensuite mis en cache. Le hors-ligne de l'essayage n'est complet qu'après ce premier chargement.
- Le mode direct du site est plus gourmand ; l'application privilégie la photo, plus stable sur mobile.
- La scène 3D utilise uniquement les **photographies officielles détourées**, plaquées sur des plans texturés : ce n'est pas un modèle volumétrique du packaging. Les logos et couleurs sont ceux des photos.
- La scène nécessite WebGL ; un fallback statique en grille affiche les quatre flacons si le contexte WebGL est indisponible.
- Les douze teintes sont des **variantes numériques de démonstration** ; la collection physique compte quatre gloss. Les noms des gloss sont des noms de démonstration.
- Aucune fonction boutique, panier, paiement ou compte n'est présente, conformément au périmètre.

## Crédits

Direction artistique et assets fournis par ISALIPLS : logos officiels, photographie de la collection, **image de campagne Éclat rose glamour**, maquette des cinq écrans et les quatre films courts. Les visuels produits sont des recadrages/détourages de la photographie officielle. La section d'essayage utilise une capture réelle de l'application (`public/branding/app-essayage.jpg`). Les captures d'écran de `docs/screenshots/03` et `04` utilisent un visage issu de la maquette officielle, uniquement pour la validation visuelle.
