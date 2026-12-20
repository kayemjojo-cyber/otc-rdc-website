# Nouveau site otc-rdc.com : guide de mise en ligne

Ce guide s'adresse au responsable informatique d'OTC (Only Technology & Consulting).

## 1. Ce que contient le paquet

`otc-rdc-site.zip` contient le nouveau site complet d'OTC. C'est un **site statique** : il n'y a ni base de données ni PHP, et il n'y a rien à installer. N'importe quel hébergement web peut le servir.

- Une seule page, `index.html`, avec trois onglets : **Accueil** (`#accueil`), **Expérience OTC** (`#experience`) et **Logiciels** (`#logiciels`). Le passage d'un onglet à l'autre se fait dans le navigateur, avec l'adresse après le `#`. Aucune réécriture d'URL n'est nécessaire, et cela fonctionne aussi depuis un sous-dossier.
- Cinq langues : le français (par défaut), l'anglais, le swahili, le chinois simplifié et le portugais.
- Tout est hébergé dans le paquet : les polices, les images, les logos, les bibliothèques d'animation (GSAP et Lenis, avec leurs licences) et les traductions. La page n'appelle aucun service extérieur au chargement.
- Les formulaires (devis et pré-inscription aux formations) n'ont pas besoin de serveur. Ils ouvrent WhatsApp (+243 99 216 2000) avec le message déjà rempli, et proposent aussi d'envoyer le même message par e-mail à info@otc-rdc.com.

## 2. Structure des fichiers

```
index.html              la page (3 onglets)
404.html                page « introuvable » dans le même style
favicon.ico             icône du site
robots.txt, sitemap.xml référencement Google
.htaccess               configuration Apache : HTTPS, redirections, cache (fichier caché)
nginx.conf.example      la même configuration pour un serveur nginx
README-DEPLOIEMENT.md   ce guide
assets/
  css/site.css          styles
  js/                   app.js (page), i18n.js (changement de langue), icons.js,
                        exp.js (outils Expérience OTC), layers.js (site couche par couche),
                        motion.js (animations)
  vendor/               GSAP 3, ScrollTrigger, SplitText, Lenis + licences (VERSIONS.txt)
  fonts/                Inter et Instrument Serif (licence SIL OFL)
  images/               photos OTC en .webp, avec une copie .jpg/.png pour les vieux navigateurs
  logos/                logos des partenaires (fichiers officiels, voir docs/LOGO-SOURCES.md)
  icons/                favicons 16/32/180/512 et site.webmanifest
  media/                vide pour l'instant : vidéos OTC à venir (voir docs/VIDEO.md)
  translations-i18n.js  tous les textes traduits (EN, SW, ZH, PT)
docs/
  DESIGN.md             système graphique (couleurs, typographie, composants)
  VIDEO.md              comment ajouter les vidéos et photos du tournage
  LOGO-SOURCES.md       origine de chaque logo partenaire
  OTC-shot-list.md      liste des prises de vue pour le photographe
```

## 3. Avant tout : sauvegarder le site actuel

1. Dans cPanel, ouvrez le **Gestionnaire de fichiers**, ou connectez-vous en FTP (FileZilla) au dossier racine du site, en général `public_html/`.
2. Téléchargez **tout** le contenu de ce dossier sur votre ordinateur, par exemple en compressant `public_html` puis en téléchargeant l'archive. Gardez cette sauvegarde.
3. Notez bien les dossiers qu'il **ne faut jamais supprimer** :
   - `/telechargements/` : le lien d'essai HaySight https://www.otc-rdc.com/telechargements/dl.php?l=haysight doit continuer à fonctionner (lien diffusé aux clients) ;
   - `/gallery/` : anciennes photos et PDF, dont `gallery/OTC-Profil-Entreprise-2025.pdf`, qui peuvent être liés depuis l'extérieur.

## 4. Comment mettre en ligne

Les pages actuelles d'otc-rdc.com contiennent des chemins `gallery_gen/`, ce qui indique que le site a été fait avec un **constructeur de sites** (site builder). Deux cas se présentent.

### Cas A : vous avez un accès FTP ou cPanel à l'hébergement (recommandé)

1. Faites la sauvegarde de l'étape 3.
2. Décompressez `otc-rdc-site.zip` sur votre ordinateur.
3. Envoyez **le contenu** du dossier `otc-rdc-site/` à la racine du site (`public_html/`), et non le dossier lui-même. N'oubliez pas le fichier caché `.htaccess` : dans FileZilla, activez « Afficher les fichiers cachés ».
4. Remplacez l'ancien `index.html` (ou `index.php`) quand on vous le demande.
5. Laissez en place `gallery/` et `telechargements/`. Les anciennes pages (`about-us`, `our-services`, etc.) peuvent rester, car les redirections passent devant elles. Une fois le nouveau site validé, vous pourrez les supprimer, **après** la sauvegarde.
6. Videz le cache de l'hébergement ou du CDN s'il y en a un, comme Cloudflare.

### Cas B : le site est géré uniquement dans l'interface d'un constructeur de sites

Un constructeur ne permet pas toujours d'envoyer un site complet. Il y a trois possibilités :

- **Demander au fournisseur** une option « site statique », « HTML personnalisé » ou un accès FTP au domaine. Beaucoup en proposent.
- **Changer d'hébergement** pour le site principal (un hébergement mutualisé avec cPanel suffit), en gardant le nom de domaine. Il faut alors aussi récupérer et recopier les dossiers `gallery/` et `telechargements/`, y compris `dl.php` et ses fichiers, pour que le lien HaySight continue de marcher. Ce dossier utilise PHP : le nouvel hébergement doit donc avoir PHP.
- En dernier recours, publier le nouveau site sur un sous-domaine (par exemple `nouveau.otc-rdc.com`) pour le valider, puis basculer.

Ne coupez pas l'ancien site avant que le nouveau soit en ligne et vérifié.

### Installation dans un sous-dossier (test)

Le site fonctionne aussi dans un sous-dossier, par exemple `https://otc-rdc.com/nouveau/`, car tous les chemins sont relatifs. Pour un test, il suffit d'envoyer le contenu dans `public_html/nouveau/`. Dans ce cas :

- dans `nouveau/.htaccess`, remplacez `RewriteBase /` par `RewriteBase /nouveau/` et `ErrorDocument 404 /404.html` par `ErrorDocument 404 /nouveau/404.html`. Les redirections d'anciennes pages ne servent qu'à la racine, vous pouvez les laisser ;
- dans `404.html`, les liens commencent par `/` : ajoutez `/nouveau` devant `/assets/...` et devant les liens si vous voulez une page 404 parfaite pendant le test.

## 5. Redirections des anciennes adresses

Le fichier `.htaccess` (Apache) redirige définitivement (301) les anciennes pages vers la bonne section, pour que Google et les liens existants ne tombent pas sur une erreur :

| Ancienne adresse | Nouvelle adresse |
|---|---|
| /about-us | /#apropos |
| /our-services | /#services |
| /materiel | /#materiel |
| /audits | /#audits |
| /formations | /#formations |
| /nos-logiciels | /#logiciels |
| /contact-us | /#contact |
| /Demander-un-devis | /#contact |
| /en | /?lang=en |
| /en/our-software | /?lang=en#logiciels |
| /en/… (autres pages anglaises) | /?lang=en |

Les variantes `/about-us/`, `/about-us.html` et `/about-us.php` sont aussi couvertes, en majuscules comme en minuscules.

Le fichier `nginx.conf.example` donne les mêmes règles pour un serveur nginx. Copiez la partie utile dans la configuration du site.

## 6. HTTPS, cache et sécurité

- **HTTPS** : `.htaccess` redirige tout le trafic `http://` vers `https://`. Le certificat SSL doit déjà être actif sur l'hébergement (Let's Encrypt est gratuit dans cPanel, rubrique « SSL/TLS Status »). Testez `https://otc-rdc.com` **avant** d'envoyer le `.htaccess`, sinon le site deviendra inaccessible.
- **Adresse principale** : l'adresse officielle déclarée à Google est `https://otc-rdc.com/`. Si vous préférez `www.otc-rdc.com`, remplacez-la dans `index.html` (balises `canonical`, `og:url`, `hreflang`), `sitemap.xml` et `robots.txt`.
- **Cache** : la page HTML est toujours revalidée. Les images et les polices sont gardées 30 jours à 1 an par les navigateurs. Les fichiers CSS et JS ont un numéro de version (`?v=20261220`) dans `index.html` : changez ce numéro après chaque modification de ces fichiers pour que les visiteurs reçoivent la nouvelle version.
- **HSTS** : la ligne est prête dans `.htaccess`, mais commentée. Activez-la seulement quand HTTPS fonctionne partout.

## 7. Modifier les textes

- **Textes en français** : ils sont dans `index.html`. Ouvrez-le dans un éditeur de texte (VS Code, Notepad++), en UTF-8, cherchez la phrase et modifiez-la.
- **Traductions** : elles sont dans `assets/translations-i18n.js`, une ligne par texte, avec le français en premier (`"fr": "…", "en": "…", "sw": "…", "zh": "…", "pt": "…"`). Si vous changez une phrase française dans `index.html`, changez **la même phrase** dans `"fr"` de ce fichier, sinon la traduction ne sera plus trouvée et le texte restera en français dans les autres langues.
- Les textes produits par les outils (diagnostic, outil de conception, jeu, calculateur) sont dans `assets/js/app.js` et `assets/js/exp.js`.
- Numéros et adresses : faites une recherche-remplacement dans `index.html` et `assets/js/*.js` (par exemple `243992162000` pour WhatsApp).

## 8. Remplacer les photos et ajouter les vidéos

- Pour remplacer une photo, gardez **le même nom de fichier** dans `assets/images/`, en deux formats : `.webp` (utilisé par la page) et `.jpg` (copie de secours, `.png` pour les détourages). Ne mettez jamais une photo plus petite que l'ancienne : le site n'agrandit jamais les images. Si la nouvelle photo n'a pas les mêmes proportions, mettez à jour `width` et `height` dans `index.html`.
- Pour les vidéos (fonds animés du haut de page, bande « En action », séquence « pose d'une caméra ») : suivez `docs/VIDEO.md`. Il donne les noms de fichiers, les commandes ffmpeg et la ligne à remplir dans `index.html` (`window.OTC_MEDIA`). Uniquement des images réelles d'OTC : pas d'IA, pas de banque d'images.
- Les photos du tournage professionnel : voir `docs/OTC-shot-list.md`.

## 9. Vérifications avant l'ouverture

- [ ] Sauvegarde complète de l'ancien site faite et conservée.
- [ ] `https://otc-rdc.com/telechargements/dl.php?l=haysight` télécharge toujours HaySight.
- [ ] Les liens vers `/gallery/…` (dont le PDF de présentation) fonctionnent toujours.
- [ ] Les anciennes adresses du tableau de la section 5 redirigent vers la bonne section.
- [ ] Les trois onglets, le menu mobile, le changement de langue et les formulaires (WhatsApp et e-mail) fonctionnent sur un téléphone.
- [ ] **Relecture des traductions** EN, SW, ZH et PT par des locuteurs natifs. Ce sont des traductions automatiques à corriger dans `assets/translations-i18n.js`.
- [ ] **Droits d'usage des logos partenaires** (Hikvision, Avigilon, Cisco, Fortinet, MikroTik, Ubiquiti, Yealink, Panasonic, Starlink) confirmés avec chaque marque ou distributeur. Pour ZKTeco, Yeastar, Perkins, Stamford et Grandstream, le nom est écrit en texte en attendant les fichiers officiels de leur kit presse.
- [ ] **Numéro de téléphone de Hauguy Mande Kayembe** à ajouter dans la section Équipe, s'il doit apparaître (aujourd'hui, seul son e-mail est affiché).
- [ ] **Logos clients, lieux et années des réalisations**, à ajouter quand les clients ont donné leur accord. Rien n'est inventé sur le site : les champs inconnus sont simplement masqués.
- [ ] Favicon : il est fait à partir du logo actuel en basse définition. Remplacez les fichiers de `assets/icons/` et `favicon.ico` par une version faite depuis le logo vectoriel quand OTC l'aura.
- [ ] Google Search Console : ajoutez le site et envoyez `https://otc-rdc.com/sitemap.xml`. Vérifiez aussi la fiche Google (horaires, téléphone) pour qu'elle corresponde au site.
- [ ] Partage sur WhatsApp et Facebook : collez l'adresse dans le débogueur de partage de Facebook pour vérifier l'image d'aperçu (`assets/images/og-otc.jpg`).

## 10. En cas de problème

- **Page blanche ou styles absents** : vérifiez que le dossier `assets/` a été envoyé en entier, avec ses sous-dossiers.
- **Erreur 500** après l'envoi de `.htaccess` : l'hébergement n'accepte pas une directive. Renommez le fichier en `htaccess.txt` pour revenir en arrière, puis réactivez les blocs un par un.
- **Retour à l'ancien site** : remettez la sauvegarde de l'étape 3.
