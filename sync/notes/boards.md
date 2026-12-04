# Relevé des planches (lecture du code des planches .dc.html)

## Commun
- Police BDO Grotesk VF (blob 00edb3d9…), poids 300–900, body 350, antialiased. Fond #060606, texte #fff, gris #989898.
- Lien : a{color:#fff} a:hover{color:#ccc}
- Logo SVG viewBox 0 0 630.88 208.58 (polygones S M H). Mobile 59×19.51, desktop 42×13.89.
- Overline : 11px/1, 400, uppercase, tnum + case. Overline small : 9px, -0.02em.
- Flèche lien : svg 10×10 path "M1.6 8.4 L8.4 1.6 M3.2 1.6 H8.4 V6.8" stroke 1 square.
- Icône widgets : 4 cercles r=1 en (3,3)(7,3)(3,7)(7,7) viewBox 10.
- Icône copier : rect 3.5,3.5 5×5 + path "M1.5 6.5 V1.5 H6.5".
- Icône play : "M2.9 1.6 L9.4 5 L2.9 8.4 Z". Pause 24×24 : cercle r 11.5 opacity .2 + "M10.2 8.6 V15.4 M13.8 8.6 V15.4" opacity .5.

## Header mobile (Main)
- header absolu h80. Logo top16 left20, h44. À droite top16 right16 gap4 : bouton "Menu" 80×45 + bouton widgets 44×44 ; fond rgba(255,255,255,.05), blur 40px, radius 2.

## Header desktop (Work 1440)
- Pilule top16 left16, 320×48, radius 4, fond #141414, padding-right 8. Logo margin-left 14. Libellé de section (overline, #989898, padding-left 24). Point 3px #595959 dans une case 24×24 à droite.
- Bouton widgets top20 right20, h40, mix-blend exclusion : "18:40 UTC+1" (overline, rgba(255,255,255,.7)) + icône 24×24 opacité .7.

## Accueil mobile (Main 375, hauteur 4124)
- Section présentation 1624 : vidéo plein cadre 812 (showreel b3507a9e…), bouton play 44 centré top360, H1 36/1 300 bottom92 left/right16, mix-blend exclusion, "SMH STUDIO" + span "Independent brand design" #989898 (lang en). Bouton pause 24 bottom/right 8.
- Puis bloc 812 : padding-top 8, vidéo h238 radius 4 marges 8 ; paragraphe 26/1.2 300 padding 56 16 0 : "Branding, direction artistique, interfaces UI/UX." + gris " Le studio travaille aux côtés de marques ambitieuses, pour qui le design est un levier stratégique. Basé à Paris."
- Sélection (h1114, padding 0 16) : h2 26/1.2 "Sélection" ; 3 cartes gap 24, image 343×257 radius 4 ; légende mt12 padding 2 20 4 0, nom blanc 15/1.25 + description grise, flèche top5 right0 grise.
  - irestore a7eff415 bg #fefefe « Le rebranding d’un réparateur orléanais »
  - Cercle Jules Ferry 2c8bc736 (jpg) « Le rebranding d’un club de football »
  - Kilira fa05c3e5 bg #2c3753 « L’identité d’une marque de livres d’occasion »
- Services (h680, padding 24 16 0) : h2 "Services" + span gris "Stratégie, marque, digital, campagne". Carte Marque image 7c40a750 343×193 radius 6 bg #fff, h3 15 mt12, p 13 gris mt6 clamp 2 "Un système d’identité qui rend la marque reconnaissable partout." Lignes Digital (vignette ac4b4956 60×48) et Campagne (351a37b7) h72 border-top rgba(255,255,255,.1), gap 16. Lien [Tout voir] overline gris mt20.
  - Liens : /services#marque, #digital, #campagne, /services
- Contact (h484, padding 24 16 0) : h2 "Contact" + "Quelle que soit l’idée." ; mt48 ; lignes padding 12 0 36, filet top, grille 8 col gap 8 : h3 col 1-4, valeurs col 5-8 (15 gris). Nouveau projet / Collaboration → email ; Réseaux → Instagram, LinkedIn, X.
- Footer (h222, padding 0 16 16) : carte 343×206 radius 6, image 8f2c6618 object-position 85% 50%, en bas padding 8 : "Dites bonjour" overline #ccc + email overline blanc, bouton copier 26×27 gris.

## Work desktop (1440, h1104)
- main flex gap16 padding 0 16. Aside sticky 320×900 padding 16 0 : padding-top 48 → 36 12 0 → 24 0 12 : h1 24/1.2 300 "Projets" + p gris "Une sélection de projets récents." Carte vedette en bas (margin-top auto) radius 6 fond #141414 padding 8 4 8 8 gap 12 : vignette 76×76 radius 2 b29879ac bg #92dfa7 ; irestore / description / tag 9px #ccc "Réparation tech" ; bouton verre 26×26 (pilule scale .7→1 radius 10→2, ease .85,0,.85,1 → .15,0,.15,1 250ms, fond blanc .1 au survol).
- Grille : 2 colonnes flex gap 8 padding 16 0. Col1 : irestore 4/5 (contain, #fefefe), Kilira 4/3. Col2 : CJF 5/3 (dd20f1a8).
- Carte : média radius 6 clip-path inset(0 0 0 0 round 6) → au survol inset(0 0 24px 0) 167ms linear ; voile rgba(6,6,6,.7) sur les autres cartes au survol de la grille ; légende en bas (nom + desc grise 16/20) opacité 0→1 délai 167ms.
- NB : la maquette Work desktop ne montre que 3 projets (les 12 provisoires sont dans la note de page) → à confirmer dans Work tablette/mobile.

## Accueil desktop (1440, h5158)
- Header accueil : bloc logo 195×48 (logo 42 × scale 1.238), nav top16 left96 padding-left36 gap36 mix-blend exclusion, liens overline rgba(255,255,255,.7) : Work Profil Services Contact. Widgets à droite.
- Présentation 1800 : vidéo 900 (=100vh), H1 48/1 300 -0.01em left28 bottom24 width600, exclusion. Pas de bouton play sur desktop. Puis bloc 900 : vidéo h206 radius4 marges 8 ; grille 16 col padding 40 16 0 ; p col 1-8 padding-left 12, 38/1.1.
- Sélection 1836, grille 16 : col 1-6 h900 (sticky en vrai) : h2 38/1.1 top270 left12 "Sélection" + nom projet gris ; p 16 gris bottom112 w338 (description irestore) ; mini-carte top836 : vignette 40×40 b29879ac + "Le rebranding…" 14 + "2025, Réparation tech" 9px gris. Col 7-16 : 3 images h493 radius6 gap12 (opacité 1 / .2 / .2) + carte "[ Tous les projets ]" h160 padding36 fond blanc .1, texte gris en bas à droite.
  - Description irestore : « Certaines choses ne changeront jamais chez irestore. Depuis plus de quinze ans à Orléans, l’enseigne fait durer les appareils, et rien ne repart sans être vérifié. Mais irestore grandit aujourd’hui au-delà de son premier magasin. Or confier son téléphone, c’est confier ses photos, ses messages, ses comptes. L’équipe d’irestore a fait appel au studio pour repenser un logo connu de toute une ville, pour montrer le résultat plutôt que l’outil, l’étendre à chaque point de vente et le rendre durable. »
- Services 789 padding 96 28 0 : barre h60 border-top : h2 overline "Services" blanc + gris "Stratégie, marque, digital, campagne", [Tout voir] à droite. Cartes gap12 mt36 : Marque 599 (img 337), Digital 381 (img 214, 5a6002c6), Campagne 381 (1658e017). h3 16, p 14 gris (Marque seulement), étiquette verre h27 padding 0 8 fond blanc .1 + texte 12 gris : Marque « Cercle Jules Ferry » / « Branding, identité de marque, direction artistique » ; Digital « irestore » / « UI/UX design, interfaces web et mobile » ; Campagne « Kilira » / « Print, social media, photographie ». Alt Digital « Publications irestore pour les réseaux sociaux », Campagne « Affiche Kilira tenue en main ».
- Contact 625 padding 172 16 0, grille 16 : h2 col 1-5 pl12 38/1.1 ; lignes col 8-16 (grille 9) : h3 col 1-3, contenu col 4-8. padding 12 0 48. Nouveau projet : « Une marque à créer, à refaire ou à étendre. » + email ; Collaboration : « Studios et indépendants. » + email ; Réseaux.
- Footer 108 : carte 366×220 left16 bottom16 ; ligne bottom32 grille 16 : « © 2026 SMH STUDIO » col 8-10 (14 #808080), liens Mentions légales / Confidentialité col 11-16 gap36 + point 3px #595959 à droite.

## Accueil tablette (834, h5867)
- Header = desktop (logo 195 + nav + widgets).
- Présentation : vidéo 1112 (100vh) + bouton play top510, H1 48 left16 bottom92. Bloc 2 : vidéo h542 ; p 38/1.1 padding 56 16 0.
- Sélection : h2 38, cartes 802×451 radius 6, légende 16.
- Services : h2 32/1.15 ; Marque 802×451 ; lignes Digital/Campagne 72 ; texte 16 / 14.
- Contact : h2 38 ; lignes comme mobile en 16 px.
- Footer : carte 802×481.

## Notes du canvas (lues le 04/12)
- Work : colonne gauche collante 320 (titre bicolore, projet mis en avant en bas), grille quinconce 2 col de 532, formats 4:5, 5:3, 4:3 (ordre Koto). Survol : média réduit de 24 px, client+titre apparaissent, autres cartes voilées 70 %. Tablette 2 col 4:3, légende dessous. Mobile 1 col. Pastille 320 WORK. 12 projets provisoires. Pas de pied de page.
- Projet : desktop colonne collante 320 (titre, secteur/année, sommaire, carte Crédits en bas). Mobile/tablette : titre+intro sous média d'ouverture, barre sommaire fixe bas (cachée en haut, monte au scroll, chapitre en cours, redescend au dernier écran). Tablette textes 2 col. Blocs : plein cadre 16:9, duo 4:5, trio grand à gauche, bandeau 1072×329. irestore 7 chapitres (Contexte, Identité, Système graphique, Applications, Photographie, Campagne, Points de vente). CJF : Contexte, Écusson, Partenariat ; Football · 2023 ; « Le rebranding d’un club de football ». Kilira : Contexte (2 §), Direction graphique ; Livres d’occasion · 2023 ; « L’identité d’une marque de livres d’occasion ».
- Profil : ouverture (titre, phrase, Aller à : Valeurs, Portrait, Localisation ; bandeau), valeurs (3), portrait, localisation (Paris blanc, Lyon/Montpellier gris), contact, widget Projets, ligne légale. Ancres : arrêt 60 px sous le haut.
- Services : ouverture + Aller à (Stratégie, Marque, Digital, Campagne, Clients), 4 services ; desktop colonne collante + masque nom (actif quand haut du bloc à 356 px), clients 6 tuiles + témoignage [TÉMOIGNAGE À FOURNIR], contact (Start a project), pied de page + ligne légale.
- Contact : titre bicolore collant desktop, lignes à filet : formulaire, Contact direct (email, tél, Paris, France, nom en desktop), Réseaux. Carte studio fixe bas gauche desktop. Erreurs : « Indique ton nom. », « Cette adresse semble incomplète. Exemple : nom@domaine.fr », « Dis-moi quelques mots sur ton projet. ». Envoyé : « Message envoyé. » / « Merci, ton message est bien arrivé. Je te réponds personnellement, très vite. » + Voir les projets / Nouveau message. Échec : « L’envoi n’a pas abouti. Réessaie, ou écris-moi directement à <email>. »
- 404 : grand 404 #141414 BDO 300 en filigrane (desktop 47,55 % largeur, mobile/tablette tourné 90° à 132 %), ligne ERREUR 404 / PAGE INTROUVABLE à gauche mi-hauteur, boutons ACCUEIL (verre) et VOIR LES PROJETS centrés bas ; fondu texte 1 s, boutons 1,3 s. Pastille ERREUR 404.
- Légal : titre colonne collante, sommaire en tirets bas gauche (desktop, étiquette au survol, tiret suit la section, bascule au 1er tiers, défilement ~1,2 s), sections numérotées sous filet, corps gris, puces carrées. À fournir : SIRET, tél hébergeur, date de mise en ligne.

## Page projet mobile (ProjetCjfMobile, lue le 04/12)
- Couverture 4:5 pleine largeur sans arrondi (coverMobile). Puis padding 0 8px ; bloc titre : margin 8px 0 28px, padding 16px 8px, gap 24 ; h1 23/27.6 300 + accroche grise ; ligne SECTEUR • ANNÉE (t-over gris, point 2px) ; intro 15/18.75 grise (sans titre de chapitre).
- Blocs : gap 8, radius 6. Trio mobile : petites images hauteur (4:5 − 8)/2.
- Chapitre : section padding-top 4 ; filet #2d2d2d ; padding 24px 0 12px ; gap 36 ; libellé t-over gris (padding 0 8) ; titre 23 blanc ; paragraphes gap 8, padding-bottom 12.
- À suivre : padding 24px 8px 0 ; ligne « À SUIVRE » + [TOUS LES PROJETS] ; gap 192 ; nom suivant 23 (blanc + accroche grise), padding-right 50 ; image du suivant 4:5 (contain pour Kilira, position 50% 0) coupée à 179.5 px de haut (radius 4).
- Barre de sommaire fixe : left/right 35, hauteur 46, fond #141414, radius 4, padding 4 4 4 0 ; nom du projet t-over gris (padding 0 16) ; bouton verre (chapitre courant t-over blanc + anneau de progression 24 px r=11 stroke 1.25, fond 20 %, et icône +).
- Pas de pied de page ni de bloc « Un projet en tête ? » en mobile (à vérifier sur tablette).
