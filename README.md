# Naifos — site vitrine

Site immersif pour Naifos, pianiste, compositeur et producteur de musique urbaine : hero plein
écran sur son portrait (le piano est déjà réfléchi dans ses lunettes — animé en parallaxe), piano
jouable, mur des collabs avec vraies pochettes et certifications, contact & booking, et un CTA
vers sa bibliothèque de loops (untitled.stream) mis en avant pour les autres beatmakers dès la
page d'accueil. **Site vitrine, pas une boutique** — rien n'est à vendre ici.

## Stack

- **Frontend** : React 18 + Vite + TypeScript (strict) + Tailwind CSS + Framer Motion
- **State** : Zustand (préférences audio)
- **Backend** : Supabase (Postgres) pour le mur des collabs
- **Hébergement** : Netlify (`netlify.toml` + `public/_redirects`, les deux fournis), avec une
  Netlify Function (`netlify/functions/deezer-preview.js`) pour les extraits audio du mur des
  collabs — voir la section dédiée plus bas. Le formulaire de contact/booking passe par Netlify
  Forms (natif, pas de service externe) — voir plus bas.

## Démarrage

```bash
npm install
cp .env.example .env   # puis renseigner les variables (voir ci-dessous) — rien n'est obligatoire
npm run dev
```

Le site fonctionne **sans aucune variable d'environnement configurée** : le mur des collabs se
charge depuis les données locales (`src/data/collabs.ts`). Le formulaire de contact, lui, passe
par Netlify Forms et n'a besoin d'aucune variable (voir ci-dessous) — il ne fonctionne
simplement pas en local avec `npm run dev` (Netlify Forms n'intercepte que les déploiements réels),
affichant alors un message clair plutôt que de planter silencieusement.

## Variables d'environnement

Voir `.env.example`.

| Variable | Rôle |
| --- | --- |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | Si absentes, le mur des collabs sert `src/data/collabs.ts`. Une fois renseignées, `getCollabs()` lit la table Supabase (voir migration ci-dessous). |
| `VITE_INSTAGRAM_HANDLE`, `VITE_GENIUS_URL` | Liens affichés en footer/contact. |
| `VITE_UNTITLED_STREAM_URL` | Lien vers la bibliothèque de loops de Naifos sur untitled.stream — CTA principal du hero ("Tu es beatmaker ?") et lien en footer. |

## Formulaire de contact (Netlify Forms)

Pas de service externe ni de clé API : le formulaire (`BookingForm.tsx`) poste directement sur
Netlify Forms (`src/lib/contact.ts`), que Netlify détecte via le formulaire miroir statique et
caché dans `index.html` (mêmes noms de champs — Netlify scanne le HTML construit au déploiement,
il ne voit jamais le vrai formulaire React). Chaque soumission arrive dans l'onglet **Forms** du
site sur le dashboard Netlify.

Seule étape manuelle restante, côté dashboard Netlify (aucun déploiement de code requis) :
**Site settings → Notifications → Forms → Add notification → Email notification**, puis renseigner
**naifos.contact@gmail.com**. Sans ça, les messages arrivent quand même dans l'onglet Forms, mais
sans email de notification.

## Supabase

`supabase/migrations/0001_init.sql` crée uniquement la table `collabs`, en lecture publique
(RLS). Pour ajouter un crédit : une ligne dans cette table, via le SQL Editor du tableau de bord
Supabase ou la CLI — `getCollabs()` retombe sur les seeds locales si Supabase n'est pas
configuré ou renvoie une liste vide, donc rien ne casse en attendant.

## Données de démonstration restantes

`src/data/collabs.ts` contient 22 crédits compositeur/producteur (+ "Mauvais état", son propre
titre en tant qu'artiste), fournis directement par l'artiste en deux temps : une capture d'écran
de <https://genius.com/artists/Naifos> pour 4 titres (Kaneki, Niro "Tous les jours", Yaro, Béné
(FRA) — années inconnues, `year` reste vide plutôt que deviné), puis une recherche plus complète
sourcée Deezer/Qobuz/Apple Music/YouTube pour le reste, années incluses. Cette seconde source est
elle-même non exhaustive (pas de page officielle listant toute la discographie), donc la liste
peut encore grandir. Les trois "top crédits" signalés par l'artiste (Bouss "Biff pas d'love",
Emkal "Oublie-moi", Ninho "Grands ensembles") sont placés en tête du tableau pour passer en
premier dans le mur des collabs et dans son aperçu sur la page d'accueil.

La page Collabs affiche ces morceaux dans un carrousel 3D en CSS pur
(`src/components/ui/image-stream-hero.tsx`), avec leurs vraies pochettes officielles : chaque
`coverUrl` dans `src/data/collabs.ts` pointe directement sur le CDN d'images de Deezer (recherche
via leur API publique, sans clé), donc ce sont des liens vers l'image telle que Deezer la sert —
rien n'est copié ni réhébergé ici, comme n'importe quel embed. Un seul morceau ("Tous les jours")
n'a pas de correspondance fiable trouvée et retombe sur le dégradé généré
(`src/lib/coverPlaceholder.ts`) — même filet de sécurité si Deezer retire un jour une pochette
(`onError` sur l'`<img>` dans `CollabTile`). Volontairement non stocké : l'URL d'extrait audio que
l'API Deezer renvoie aussi, parce qu'elle expire au bout d'environ 15 minutes (lien signé) — la
coder en dur aurait cassé la lecture peu après le déploiement.

### Lecture audio réelle dans le mur des collabs

Chaque crédit porte à la place un `deezerTrackId` (id numérique du morceau sur Deezer, 21/22
résolus). Au clic sur play dans `WaveformPlayer` (`src/components/audio/`), le composant appelle
`/.netlify/functions/deezer-preview?id=...` — une Netlify Function qui va chercher côté serveur un
lien d'extrait frais sur `https://api.deezer.com/track/{id}` et le renvoie au navigateur. Ce détour
serveur est nécessaire pour deux raisons : l'API Deezer ne renvoie pas d'en-tête
`Access-Control-Allow-Origin` (un appel direct depuis le navigateur serait bloqué par CORS), et le
lien qu'elle fournit expire en ~15 minutes, donc il doit être récupéré à la demande plutôt que
stocké. Si la fonction n'est pas joignable — `npm run dev` classique, ou un dépôt manuel du dossier
`dist/` sans fonctions — le clic ouvre directement la page du morceau sur Deezer dans un nouvel
onglet, pour que play fasse toujours quelque chose. Les deux chemins ont été vérifiés (`netlify dev`
pour la lecture en direct, `npm run dev` seul pour le repli).

### Certifications

Quatre titres portent un badge de certification (`Collab.certification`, affiché par
`CertificationBadge` sur la vignette et dans la modale du mur des collabs) :

| Titre | Certification | Source |
| --- | --- | --- |
| Bouss — Biff pas d'love | Diamant | SNEP (vérifié) |
| Ninho — Grands ensembles | Or | SNEP (vérifié) |
| Kaneki feat. Ninho — Jules César | Or | SNEP (vérifié) |
| Emkal — Oublie-moi | Or | Déclaré par l'artiste (France + export) |

Les trois premières ont été vérifiées directement sur la base officielle du SNEP
(snepmusique.com/les-certifications — recherche par artiste et titre, avec repli sur une
recherche par artiste seul pour écarter les faux négatifs liés aux accents/apostrophes).
"Oublie-moi" est affiché sur la confirmation directe de l'artiste ; ni la base SNEP ni les
rapports Certifications Export du CNM n'en montraient trace au moment de la vérification
(2026-12-14) — probablement une certification pas encore remontée publiquement. Aucun des 18
autres titres du mur n'a de certification confirmée à ce jour (vérifié individuellement, par
titre et par artiste seul).

### Composants au format shadcn

`src/components/ui/` suit la convention shadcn (un composant = un fichier, style copié-collé plutôt
qu'installé en dépendance) même si le projet n'a pas été scaffoldé avec le CLI shadcn — il a déjà
tout ce qu'il faut pour l'accueillir : TypeScript strict, Tailwind, et ce dossier. `src/lib/utils.ts`
ré-exporte le `cn` du projet (`src/lib/cn.ts`) sous le nom que ces composants attendent par
convention (`@/lib/utils`), pour que de nouveaux composants shadcn puissent être copiés-collés
tels quels sans réécrire leurs imports.

## Structure

```
netlify/
  functions/   deezer-preview.js — extrait audio frais à la demande (voir plus haut)
src/
  components/
    hero/        portrait animé du hero (parallaxe souris/scroll + Ken Burns CSS)
    piano/       piano interactif jouable (Web Audio, pas de fichiers son requis)
    audio/       WaveformPlayer, réutilisé par le mur des collabs
    collabs/     mur des collabs
    contact/     formulaire de booking
    layout/      footer, toggle son, transitions de page (pas de nav — voir plus bas)
    intro/       écran d'entrée (une fois par session)
  pages/         Home, Collabs, Contact, NotFound
  data/          seeds + accès Supabase-first (lecture) pour les collabs
  lib/           supabase client, webhook de contact, synthé piano, tempo partagé
  hooks/         usePrefersReducedMotion
  state/         préférences audio (Zustand)
```

## Choix techniques notables

- **Pas de header** : navigation uniquement via les liens du footer (Accueil/Collaborations/
  Contact) et les CTA de chaque page — choix délibéré de l'artiste, pas un oubli.
- **Pas de boutique** : il n'y a jamais eu de panier ni de checkout actifs sur le site public ; le
  catalogue de packs à vendre et l'espace admin qui le gérait ont été retirés entièrement. La
  bibliothèque de loops de Naifos vit sur untitled.stream, pas ici — le site n'y fait que
  pointer, en clair, dès le haut de la page d'accueil, pour les autres beatmakers.
- **Piano en reflet** : le hero utilise le portrait de l'artiste (`public/images/naifos-portrait.webp`)
  plutôt qu'une scène abstraite — le piano y est déjà réfléchi dans les lunettes, donc l'idée du
  brief d'origine ("le piano n'est jamais montré brut, seulement réfléchi") y est réalisée
  littéralement. `AnimatedPortrait` (`src/components/hero/`) l'anime : une couche gère la
  parallaxe souris/scroll (translation, Framer Motion), une autre le zoom Ken Burns continu (CSS,
  classe `animate-kenburns`) — deux transforms séparés pour qu'ils ne s'écrasent jamais l'un
  l'autre. `usePrefersReducedMotion` fige les deux. (Le site utilisait avant une scène Three.js
  procédurale pour la même idée ; la dépendance a été retirée avec elle.)
- **Tempo partagé** (`src/lib/tempo.ts`) : toutes les transitions (pages, reveals, hovers) sont
  dérivées d'un BPM unique (90) pour que la navigation ait un groove cohérent plutôt que des
  durées CSS arbitraires.
- **Piano jouable sans assets audio** : `src/lib/audioEngine.ts` synthétise les notes en Web
  Audio (deux oscillateurs + reverb par convolution) — le piano est jouable immédiatement, sans
  attendre de vrais samples.
- **Aucun autoplay** : le son ambiant et les extraits ne démarrent que sur clic explicite
  (`SoundToggle`, `WaveformPlayer`).

## Déploiement (Netlify)

Deux façons, au choix :

- **Dépôt connecté** (recommandé pour la durée) : connecte ce repo GitHub à Netlify — `netlify.toml`
  configure déjà le build (`npm run build`, publish `dist`) et les redirections SPA. C'est la
  seule option qui permet de renseigner les variables `VITE_*` (Supabase, contact, untitled.stream)
  depuis l'interface Netlify et de les voir prises en compte au build — et la seule qui déploie
  aussi `netlify/functions/deezer-preview.js`, donc la seule où les extraits audio du mur des
  collabs jouent vraiment en direct plutôt que de renvoyer vers Deezer.
- **Glisser-déposer manuel** (netlify.com/drop) : build en local (`npm run build`) puis dépose le
  dossier `dist/`. `public/_redirects` est copié dedans pour que la navigation entre pages
  fonctionne même sans passer par `netlify.toml`. Dans ce cas, les variables d'environnement
  doivent être définies **avant** le build local (fichier `.env`), puisqu'un dépôt manuel ne
  déclenche aucun build côté Netlify — et les Netlify Functions ne sont pas disponibles non plus
  dans ce mode : le mur des collabs reste pleinement fonctionnel, mais play ouvre Deezer dans un
  nouvel onglet au lieu de lire l'extrait sur place.
