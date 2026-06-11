# ProLodges 🏷️

> **L'espace pro qui vous ressemble.**
> Plateforme de location flexible d'espaces pour les professionnels du soin, du bien-être et du sport.

Site web complet construit avec **Next.js 15** d'après la maquette Figma *Prolodge*.

---

## ✨ Stack

| | |
|---|---|
| Framework | **Next.js 15** (App Router) |
| Langage | **TypeScript** |
| Styles | **Tailwind CSS v3** (design tokens sur-mesure) |
| Animations | **Framer Motion** |
| Cartes | **Leaflet / react-leaflet** (tuiles CARTO) |
| Base de données | **MongoDB local** (auto-seed, voir ci-dessous) |
| Icônes | **lucide-react** |
| Polices | **Sora** (titres) + **Mulish** (UI/texte) |

## 🚀 Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
```

Autres scripts :

```bash
npm run build     # build de production
npm run start     # serveur de production
npm run typecheck # vérification TypeScript
```

## 🗺️ Pages

| Route | Description |
|-------|-------------|
| `/` | Accueil — hero + mascotte, recherche, espaces, matching, offres, témoignages |
| `/espaces` | Recherche — vue **carte** + vue **liste** + panneau **filtres** |
| `/espaces/[slug]` | Fiche d'un espace — galerie, hôte, réservation, avis, règles |
| `/profil/[id]` | Profil public d'un professionnel |
| `/inscription` | Création de compte (Pro / Hôte) |
| `/dashboard/hote` | Tableau de bord Hôte — revenus, occupation, demandes |
| `/dashboard/pro` | Tableau de bord Pro — score de matching, calendrier |
| `/admin` | **Back office** — ajouter / supprimer des points sur la carte (MongoDB) |
| `/faq`, `/contact`, `/carrieres` | Pages support |
| `/cgu-professionnels`, `/cgu-hotes`, `/confidentialite`, `/mentions-legales` | Pages légales |

## 🔐 Comptes de test

L'authentification est réelle (mots de passe chiffrés scrypt, sessions httpOnly en base).
Trois comptes de démonstration sont **créés automatiquement** au premier lancement :

| Rôle | Email | Mot de passe | Accès |
|------|-------|--------------|-------|
| **Admin** | `admin@prolodges.fr` | `Admin123!` | Back office `/admin` |
| **Utilisateur (Pro)** | `sophie@prolodges.fr` | `Demo123!` | `/dashboard/pro` + réservations |
| **Utilisateur (Hôte)** | `claire@prolodges.fr` | `Demo123!` | `/dashboard/hote` |

La page `/connexion` propose des boutons « Démo » qui remplissent et connectent en un clic.
L'inscription `/inscription` crée de vrais comptes en base.

## 🗄️ Base de données (MongoDB local)

Le site lit les **points de la carte** dans MongoDB (`mongodb://127.0.0.1:27017`, base `prolodges`).

- **Auto-seed** : au premier accès, si la collection est vide, les 6 espaces de démo
  sont insérés automatiquement. Déployé sur une machine neuve avec un MongoDB local,
  le site **recrée sa base tout seul** — aucune migration à lancer.
- **Repli gracieux** : si MongoDB est éteint, le site public continue de fonctionner
  avec les données de démo (lecture seule) ; le back office affiche un avertissement.
- **Back office** : `/admin` permet d'**ajouter** un point (clic sur la carte pour le
  positionner + formulaire) et de **supprimer** des points. Bouton « Réinitialiser la
  démo » pour repartir des 6 espaces d'origine.
- Variables d'environnement optionnelles : `MONGODB_URI`, `MONGODB_DB`.

API REST : `GET /api/spaces` · `POST /api/spaces` · `DELETE /api/spaces/:id` · `POST /api/admin/reset`

## 🎨 Design system

Palette : `cream` (fond), `ink`/`navy` (texte & sections sombres), `steel` (panneaux bleus),
`azure` (accent / CTA / liens). Définie dans **`tailwind.config.ts`**.

Composants partagés dans `src/components/ui/` et `src/components/` : `Mascot`, `SpaceCard`,
`SearchBar`, `RatingStars`, `SectionHeading`, `Counter`, `ProgressBar`, `Reveal`, `Logo`…

## 📁 Structure

```
src/
├── app/
│   ├── (site)/          # pages publiques (Header + Footer)
│   │   ├── page.tsx      # accueil
│   │   ├── espaces/
│   │   ├── profil/
│   │   └── inscription/
│   ├── dashboard/        # espaces connectés (chrome propre)
│   ├── layout.tsx        # fonts + métadonnées
│   └── globals.css
├── components/
│   ├── home/             # sections de l'accueil
│   ├── search/  listing/  dashboard/  profile/  signup/
│   ├── ui/               # primitives réutilisables
│   └── layout/           # Header, Footer
└── lib/
    └── data.ts           # données mock (espaces, hôtes, avis…)

public/images/            # photos d'intérieurs (Unsplash) + galeries
design-references/        # captures Figma d'origine (gitignored)
```

## 🖼️ Images

Les photos d'intérieur proviennent d'Unsplash et sont stockées dans `public/images/`.
Les avatars utilisent `i.pravatar.cc`. Remplacez-les par vos propres visuels pour la mise en production.

---

*Construit à partir de la maquette Figma « Prolodge ». Contenu de démonstration.*
