Stellamaris – Site vitrine (Festival Catholique)

Site statique prêt pour un déploiement simple sur Hostinger (HTML/CSS/JS). Design épuré, palette claire (blanc, or, bleu pastel), et SEO de base. Branding: "Stellamaris" organisé par KARANO EVENT & NIZ ÉVÉNEMENTS.

Arborescence
- index.html – Page d’accueil (landing, artistes, infos, à propos, organisateurs)
- mentions-legales.html – Mentions légales (placeholders à adapter)
- contact.html – Contact (emails génériques + réseaux)
- styles.css – Styles globaux responsives
- script.js – Interactions (menu mobile, smooth scroll, billetterie)
- assets/ – Images placeholders (à remplacer)
  - hero-video.mp4 / hero-video.webm – vidéo de fond (placeholders)
- robots.txt, sitemap.xml – SEO de base

Personnalisation rapide
1) Billetterie: ouvrez index.html et modifiez l’attribut data-billetterie-url sur la balise <html>
   Exemple: <html lang="fr" data-billetterie-url="https://votre-lien-de-billetterie.com">

2) Images: remplacez les fichiers dans assets/ (gardez les mêmes noms ou mettez à jour les chemins dans styles.css et index.html).
   - hero-placeholder.svg → votre grande image de couverture
   - artist-placeholder.svg → photos artistes (ou remplacez par image-artiste1.jpg, etc.)
   - favicon.svg → icône
   - logo-stellamaris.svg → logo du festival
   - logo-karano-event.svg, logo-niz-evenements.svg → logos organisateurs

2bis) Vidéo de fond (facultatif): placez votre vidéo dans assets/ en la nommant hero-video.mp4 (et idéalement hero-video.webm). La balise <video> du hero lira automatiquement la vidéo en sourdine, en boucle, avec poster de fallback.

3) Textes: modifiez directement dans index.html (Artistes, Infos pratiques, À propos), ainsi que dans mentions-legales.html et contact.html.

4) Couleurs: ajustez les variables en haut de styles.css.

Déploiement Hostinger
- Envoyez tout le dossier sur votre hébergement (public_html/)
- Assurez-vous que index.html est à la racine du site
- Mettez à jour votre domaine dans index.html (balises Open Graph), robots.txt et sitemap.xml

SEO
- Title + meta description présents
- Open Graph + Twitter Cards (renseignez l’URL absolue de votre image de couverture)
- JSON-LD (MusicEvent) inclus
- robots.txt et sitemap.xml fournis

Accessibilité
- Couleurs contrastées
- Navigation clavier et attributs ARIA principaux

Licence
Vous pouvez réutiliser et adapter librement ce code pour votre festival.

