# Checklist de copie - Projet Kidi (Base44 → local)

⚠️ Certains noms étaient coupés dans tes captures d'écran (ex: "StepAvaila...", "ForgotPasswo...").
J'ai deviné les noms complets les plus probables. AVANT de copier, vérifie le nom EXACT
dans Base44 (clique sur le fichier, le nom complet s'affiche en haut de l'onglet) et
renomme le fichier local si besoin.

## Ordre de copie recommandé (du moins dépendant au plus dépendant)

### 1. Fichiers de config à la racine (copie-les en premier, sans les modifier)
- [ x] package.json
- [ x] vite.config.js
- [ x] jsconfig.json
- [ x] tailwind.config.js
- [ x] postcss.config.js
- [ x] components.json
- [ x] eslint.config.js
- [ x] index.html
- [ x] .gitignore
- [ x] README.md
- [ x] AGENTS.md
- [ x] CLAUDE.md

### 2. Dossier base44/ (config et entités du backend)
- [ x] base44/config.jsonc
- [ x] base44/entities/User.jsonc

### 3. src/utils/ (utilitaires de base, peu de dépendances)
- [ x] src/utils/index.ts

### 4. src/lib/ (logique partagée)
- [ xs] src/lib/utils.js
- [ x] src/lib/app-params.js
- [ x] src/lib/query-client.js
- [ x] src/lib/authReturnTo.js
- [ x] src/lib/AuthContext.jsx
- [ x] src/lib/PageNotFound... (vérifie le nom exact dans Base44)

### 5. src/hooks/
- [ x] src/hooks/use-mobile.jsx
- [ x] src/hooks/use-size.jsx

### 6. src/api/ (connexion backend)
- [ x] src/api/base44Client.js

### 7. src/components/ui/ (composants shadcn/ui - 50 fichiers, copie-les un par un)
⚠️ 2 noms étaient coupés sur tes captures ("image-hel..."). J'ai mis "image-helper.jsx"
par défaut — vérifie le nom exact dans Base44 et renomme si besoin.

- [ x] accordion.jsx
- [ x] alert-dialog.jsx
- [ x] alert.jsx
- [ x] aspect-ratio.jsx
- [ x] avatar.jsx
- [ x] badge.jsx
- [ x] breadcrumb.jsx
- [ x] button.jsx
- [ x] calendar.jsx
- [ x] card.jsx
- [ x] carousel.jsx
- [ x] chart.jsx
- [ x] checkbox.jsx
- [ x] collapsible.jsx
- [ x] command.jsx
- [ x] context-menu.jsx
- [ x] dialog.jsx
- [ x] drawer.jsx
- [ x] dropdown-menu.jsx
- [ x] form.jsx
- [ x] hover-card.jsx
- [ x] image-helper.jsx (⚠️ vérifie le nom exact)
- [ x] image.jsx
- [ x] input-otp.jsx
- [ x] input.jsx
- [ x] label.jsx
- [ x] menubar.jsx
- [ x] navigation-menu.jsx
- [ x] pagination.jsx
- [ x] popover.jsx
- [ x] progress.jsx
- [ x] radio-group.jsx
- [ x] resizable.jsx
- [ x] scroll-area.jsx
- [ x] select.jsx
- [ x] separator.jsx
- [ x] sheet.jsx
- [ x] sidebar.jsx
- [ x] skeleton.jsx
- [ x] slider.jsx
- [ x] sonner.jsx
- [ x] switch.jsx
- [ x] table.jsx
- [ x] tabs.jsx
- [ x] textarea.jsx
- [ x] toast.jsx
- [ x] toaster.jsx
- [ x] toggle-group.jsx
- [ x] toggle.jsx
- [ x] tooltip.jsx
- [ x] use-toast.jsx

### 8. src/components/ (fichiers directs)
- [ x] AuthLayout.jsx
- [ x] Header.jsx
- [ x] Footer.jsx
- [ x] Hero.jsx
- [ x] HowItWorks.jsx
- [ x] CareerPath.jsx
- [ x] TrustCircle.jsx
- [ x] SitterGallery.jsx
- [ x] GoogleIcon.jsx
- [ x] ScrollToTop.jsx
- [ x] ProtectedRoute.jsx
- [ x] UserNotRegistered... (vérifie le nom exact)

### 9. src/components/apply/ (étapes du formulaire de candidature baby-sitter)
- [ x] StepAvailability... (vérifie le nom exact - ex: StepAvailability.jsx)
- [ x] StepExperience... (ex: StepExperience.jsx)
- [ x] StepProfile... (ex: StepProfile.jsx)
- [ x] StepProgress... (ex: StepProgress.jsx ou StepProgram...)
- [ x] StepReview... (ex: StepReview.jsx)
- [ x] StepReview... (ex: StepReview.jsx)

### 10. src/pages/ (les écrans/routes de l'app)
- [ x] Home.jsx
- [ x] Login.jsx
- [ x] Register.jsx
- [ x] ForgotPassword... (vérifie le nom exact)
- [ x] ResetPassword... (vérifie le nom exact)
- [ x] OAuthConsent... (vérifie le nom exact)
- [ x] Apply.jsx

### 11. Fichiers racine de src/ (à copier en DERNIER, ils dépendent de tout le reste)
- [ x] src/main.jsx
- [ x] src/App.jsx
- [ x] src/index.css

---

## Méthode pour chaque fichier (sans erreur)

1. Clique sur le fichier dans le panneau "Code" de Base44
2. Vérifie le **nom exact** en haut (survole si coupé, ou élargis le panneau)
3. Sélectionne tout le contenu (Ctrl+A) → copie (Ctrl+C)
4. Ouvre le fichier correspondant déjà créé dans ton dossier local (même chemin, même nom)
5. Colle (Ctrl+V) → sauvegarde (Ctrl+S)
6. Coche la case dans cette liste

## Après avoir tout copié

```bash
npm install
npm run dev
```

Si erreur au démarrage → lis le message, il indique presque toujours :
- un import cassé (fichier renommé différemment)
- un fichier manquant
- une variable d'environnement manquante (fichier .env à recréer à part, jamais copié depuis Base44 tel quel — voir plus bas)

## Fichier .env à ne pas oublier

Base44 gère normalement les clés API (Mobile Money, backend, etc.) de son côté.
Regarde s'il existe un fichier `.env` ou `.env.example` dans Base44. S'il existe :
- Copie-le à part
- Crée un fichier `.env` à la racine de ton projet local avec les mêmes variables
- Ne le mets JAMAIS sur GitHub (il est déjà dans le .gitignore normalement)
