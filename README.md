# Tennis de table · Élève (GAREEPS) — Première

Appli élève hors ligne du lycée Georges Pompidou. Un téléphone pour 2 ou 3 élèves, 36 élèves et 12 tables.

- **Étoile** : grille du coach (codes 0, 1, 2, 3, x), étoile à 7 axes et 4 niveaux (rouge, jaune, vert, vert foncé), pistes de travail.
- **Séance** (n° 1 à 9, au choix) : 2 axes de travail, n° d'exercice du catalogue filtré par axe, niveau atteint (4 pastilles), match à thème validé. Changer d'axe non validé : avertissement + motif enregistré.
- **Poule** : 2 à 6 joueurs, tous contre tous, arbitre désigné, 1, 2 ou 3 manches gagnantes, classement FFTT (V 2, D 1, forfait 0 ; égalité : matchs entre ex aequo, manches, points). Un seul téléphone par poule.
- **Envoyer** : QR code par élève (+ un pour la poule), ou fichiers JSON à déposer dans le Nuage (lien « Demande de fichier – Téléversement seulement »).

## Réglages
- Lien de dépôt : constante `DEPOT_DEFAUT` en haut de `app.js` (jamais affiché aux élèves). Vide = le bouton « Envoyer ma séance du jour en ligne » renvoie vers le QR code.
- Après une modification des fichiers : augmenter `VERSION` dans `sw.js`.

## Format des fichiers
`1G3_MartinL_S4.json` : `eleve`, `seance`, `date`, `exportedAt`, puis `axes`, `changementsAxe`, `exercices`, `bilan`, `etoile`, `grilleCoach`, `poule`.
Joueurs de la poule hors du groupe : `…_S4_poule.json` avec `"type": "poule"`.
QR : `TTE1:` + JSON compact compressé (deflate-raw, base64url) ; `TTE0:` sans compression.

Données GAREEPS reprises de `tennis-de-table` (sans modification). QR : qrcode-generator (Kazuhiko Arase, licence MIT). Polices : licence SIL OFL (voir `polices/LICENCES.txt`).

## Vidéos (19/10/2026)
- `videos.js` : correspondance exercice → vidéo de la chaîne PeerTube `tennis_de_table_montpellier` (apps.education.fr). Une nouvelle vidéo = une ligne à ajouter.
- `img/` : illustrations des exercices et des matchs à thème, découpées dans le document « cycle complet TT GAREEPS ». Toucher l'image ouvre la vidéo (lecteur intégré, internet nécessaire).
- Onglet **Règles** : règles du service, du double, gestes de l'arbitre, effet coupé, top spin, et les 8 matchs à thème.

## Changement de groupe (19/10/2026)
Groupe → « … part » affiche un QR avec l'historique de l'élève (étoile, axes, matchs à thème validés, poules). Sur le téléphone du nouveau groupe : Groupe → « Scanner le QR de l'élève qui arrive ». Les séances reçues ne sont pas renvoyées une seconde fois.

## Outil prof
Dans son propre dépôt : **tennis-de-table-prof** (https://yannickdartois-hue.github.io/tennis-de-table-prof/). `donnees.js`, `logique.js`, `scan.js`, `qrcode.js`, `jsqr.js` y sont copiés : garder la même version dans les deux dépôts.

## Organisation par année (19/10/2026)
Rien à modifier dans le code d'une année sur l'autre.
1. **Rentrée** : outil prof (dépôt tennis-de-table-prof) → onglet **Classes** → importer l'export Pronote de chaque classe (xlsx, xls ou csv ; ou coller la liste). Coller le lien d'envoi en ligne de la classe (Nuage, « Demande de fichier »).
2. **1er cours** : bouton **QR de démarrage** de la classe ; chaque téléphone de groupe le scanne (Groupe → « Scanner le QR de la classe »). Les élèves choisissent leur nom dans la liste.
3. **Chaque séance** : les élèves envoient (QR ou en ligne) ; onglets **Appel** (présents, dispensés, rien reçu, corrections), **Tournoi** (poules + classement de la classe), **Élèves** (classement du cycle = moyenne des rangs dans la classe).
4. **Fin d'année** : Classes → « Archiver l'année et repartir à zéro ».
Dispensés : case « Aujourd'hui je suis dispensé(e) » ; axes analyse, coach ou arbitrage seulement ; arbitre de sa poule (« Arbitre dispensé »).
Bibliothèque ajoutée : SheetJS (Apache 2.0) pour lire les fichiers Pronote.

## Tablettes partagées entre classes (19/10/2026)
Une tablette garde un carnet par groupe, toutes classes confondues. Chaque carnet est protégé par un **code secret de 4 chiffres** choisi par le groupe et **chiffré** avec ce code (AES-GCM, clé dérivée PBKDF2) : un autre groupe ne peut ni l'ouvrir ni le lire depuis l'appli. Seuls la classe et les prénoms apparaissent sur l'écran « Qui utilise la tablette ? ».
- Limite honnête : 4 chiffres = 10 000 codes. Dans l'appli, après 5 codes faux, une attente qui double (30 s → 5 min au plus) rend l'essai de tous les codes impossible pendant un cours. Quelqu'un qui copie les données de la tablette sur un ordinateur pourrait, lui, retrouver un code : c'est une protection contre la curiosité entre groupes, pas un coffre-fort. La liste de la classe (noms complets, reçue par le QR de démarrage) est gardée en clair sur la tablette pour créer les groupes.
- « Changer » (en haut), 10 min sans activité ou la réouverture de l'appli verrouillent le carnet.
- Code oublié : le carnet ne peut pas être ouvert (pas de passe-partout) ; on le supprime, on crée un nouveau groupe, et l'outil prof donne à chaque élève un **QR de reprise** (fiche de l'élève) qui lui rend étoile, axes, matchs à thème validés et poules.
- Les carnets des versions précédentes sont repris : le groupe choisit un code à la première ouverture.

## Tours de poule (19/10/2026)
Onglet Poule : boutons « Tour 1 à 4 ». D'habitude un seul tour ; le jour de l'évaluation, 4 tours (le 1er sert de calage). Chaque tour part dans les fichiers (`tours`) et a son propre QR « Poule ». Côté prof, séance 8 tour 2 = « 8.2 ».

## Tableau de marque, projets de jeu, observateur (19/10/2026)
- **Tableau de marque** (bouton 🏓 de chaque match) : plein écran, on touche le côté du joueur qui marque ; le service est indiqué (2 points chacun, puis 1 à partir de 10-10) ; la manche s'enregistre seule à 11 avec 2 points d'écart ; changement de côté à chaque manche.
- **Projets de jeu** : avant le match, chaque joueur annonce son projet (liste commune dans `logique.js`) ; après, l'arbitre dit s'il est réalisé. Sert à la note « choix tactiques ».
- **Vérifié par l'observateur** : un niveau d'exercice compte quand un camarade (ou le prof) le confirme.
- **Séance du jour** : à l'ouverture, l'appli prend la séance déjà commencée aujourd'hui, sinon la suivante de la dernière faite.

## Suivi élève, coach en match, secours (19/10/2026) — `eleve-plus.js`
- **Rappel d'envoi** : si une séance a été modifiée depuis le dernier envoi (QR ou en ligne), bandeau rouge « Séance N non envoyée » dans l'appli, onglet Envoyer en rouge, mention sur le bouton du groupe à l'accueil, et confirmation avant « Changer ». Les envois contiennent la liste du `groupe` (fichier) / `gr` (QR) : l'outil prof liste dans **Appel** les groupes qui n'ont rien envoyé.
- **Onglet Progrès** : étoile début/fin, matchs à thème validés, niveaux par exercice et par séance (✓ = vérifié), poules et rangs.
- **Prochain pas** sous chaque niveau coché : critère suivant, ou exercice suivant de l'axe (bouton « Ajouter »), ou match à thème.
- **Codes du coach** sur le tableau de marque (codes GAREEPS 0, 1, 2, 3 au gagnant ; x au perdant), « − 1 » annule le dernier code. Stockés par match (`codes`, `co` dans les fichiers, 8e élément du match dans le QR de poule). Reprise en un clic dans la grille du coach de l'étoile.
- **Temps mort** guidé (1 min, conseils tirés des codes et du projet), **chronos** repérés dans les consignes (« 2 min », « 30 s »), **grand écran** pour poser la tablette sur la table, icônes.
- **Mise à jour visible** : bandeau « Nouvelle version » quand le service worker change.
- **Copie de secours chiffrée** : le QR de classe contient la clé publique du prof (`k`, ECDH P-256). À chaque envoi en ligne, un fichier `secours_….json` (carnet complet chiffré AES-GCM) part avec les séances ; seul l'outil prof qui a créé la clé peut l'ouvrir.

## Mode démo (19/10/2026) — `demo.js`
Bouton « Essayer l'appli (démo) » à l'accueil, ou adresse `…/tennis-de-table-eleves/?demo`. Groupe fictif pré-rempli (étoiles, exercices, poules, codes du coach), séance 3 en cours. Rien n'est enregistré sur la tablette ni envoyé ; scan de QR, transferts, sauvegarde et effacement sont désactivés. « Quitter la démo » ou « Changer » revient à l'accueil.

## QR de poule (19/10/2026)
Onglet Poule → « Scanner le QR de la poule » (préparé par le prof) : séance, tour, numéro, format, joueurs et arbitre dispensé sont pré-remplis ; les élèves corrigent si besoin puis « Créer les matchs ».

## Parcours GAREEPS 2026 (12/11/2026)
Activé classe par classe par le professeur (outil prof → Classes → « Parcours de la classe »). Le QR de démarrage porte `pa:'g26'`, les paliers du polygone (`pal`) et l'historique des SCE déjà reçues (`h`). Sans ce réglage, l'appli reste exactement comme avant.
- `donnees-g26.js` (identique dans l'outil prof) : 4 bonus / branches (rapide, architecte, KO avec « PAN ! », tactique), 4 SRP, 4 STOM × 3 ateliers à 2 niveaux, d'après les fiches d'Arnaud Boissière.
- `gareeps26.js` : onglets **SCE** (table de 4, ou de 3 pour compléter, un téléphone, matchs de 12 balles, rotation où l'on observe son prochain adversaire, bonus annoncés par l'observateur, polygone, 3 priorités), **SRP** (score parlant, temps mort à 6 balles en SRP 4), **STOM** (ateliers, 5 essais, niveau calculé).
- Envoi : la table de SCE part dans un fichier `…_Table4_S1_sce1.json` ou un QR « SCE » (`t:'S'`) ; SRP et STOM dans le fichier de l'élève (`g26`, QR `g6`).
- Table de 3 (26/12/2026) : 3 matchs, ordre `G26.rot3`, un observateur pour les deux joueurs, le gagnant du point annonce son bonus et l'observateur le valide ; avec un marqueur dispensé, `G26.rot3d` (index 3 = le marqueur), chaque joueur a son observateur. Toujours passer par `G26.rotDe(nombre de joueurs, marqueur)`, jamais par `G26.rot` seul.
- Tables composées par le professeur (26/12/2026) : champ `tb` du QR du cours (4 bits par élève), lu dans `cfg.tb` ; « C'est ma table » crée la table sans rien taper.
- SCE pas finie (26/12/2026) : `S.g26t[séance]` passe à la séance du jour quand la table la reprend (`de` = séance de départ), sur le même téléphone ; `m.x` = match passé. Rattrapage : `t.vol` = volontaires qui ont déjà cette SCE en entier, leur premier résultat reste (`hx` du QR = SCE incomplètes, pas concernées).
- Rangs ATP : `G26.rangs`, à points égaux même rang. La phrase « Si Léa (7ᵉ) gagne : +4 » donne les rangs du calcul (`G26.rangsG` : début de séance, sans les absents du jour) ; 1re séance : aucun rang affiché.
- QR du cours (25/12/2026) : classement ATP, absents, polygones et priorités par numéro d'élève (`ln`, `at`, `hi`, lus par `G26.deQR`) au lieu des noms ; 3 fois moins de caractères en fin de cycle. `ln` contient l'empreinte de la liste : si elle ne correspond plus (élève ajouté), le téléphone garde ce qu'il a et demande le QR d'inscription (`cfg.lc`). Les anciens champs `atp` et `h` restent lus.
- Polygone (25/12/2026) : `G26.pct(bonus, points, points sur son service)`. Architecte, KO et Tactique sont rapportés à tous les points gagnés ; Rapide, possible seulement sur son service, aux points gagnés sur son service. QR : `hs`, lu en plus de `hi`.
- STOM (25/12/2026) : `en` = niveau choisi quand chaque essai a été tapé ; un essai ne compte que pour ce niveau. Atelier « moins, c'est mieux » : jugé en quittant la case.

## Partenaire en Or (05/12/2026) — `eps-or.js`, `or-eleve.js`
Défis coopératifs (idée : « Le Partenaire en Or », EPS Mania). L'onglet **Défis** n'apparaît que les séances cochées par le professeur (outil prof → Défis or → Réglages ; réglage transmis par le QR du jour, champ `po`), ou en démo. Chaque élève touche le niveau réussi (🥉 bronze 1 pt, 🥈 argent 2, 🥇 or 3 ; critères calés sur l'axe GAREEPS « Assurer la continuité du jeu »), puis son partenaire. Partenaire du même groupe : noté pour les deux. Envoi avec la séance : fichier `…_or.json` (`type: "or"`) ou QR « Défis or » (`t:'O'`). `eps-or.js` est identique dans les 6 dépôts (applis élève, outils prof, cycles).
