# YouTube Autoplay Playlist — Extension (MVP)

Courte description

Cette extension Firefox (MVP) démarre automatiquement la première vidéo d'une playlist YouTube et enchaîne les vidéos suivantes. Stack: TypeScript + Vite + Manifest V3.

Prérequis

- Node.js 18+ et npm

Installation locale

```bash
cd extension
npm install
```

Développement (mode dev)

```bash
cd extension
npm run dev
# Ouvrir la popup source (vite sert les fichiers)
```

Build (produire `dist/`)

```bash
cd extension
npm run build
# Les fichiers compilés seront dans extension/dist/
```

Chargement temporaire dans Firefox (sideload)

1. Ouvrir `about:debugging#/runtime/this-firefox` dans Firefox.
2. Cliquer sur **This Firefox** (si besoin), puis **Load Temporary Add-on**.
3. Sélectionner le fichier `manifest.json` dans `extension/dist/` (après build) ou dans `extension/` pour le développement sans build.

Tests

```bash
cd extension
npm test
npm run coverage
```

CI

Le dépôt contient un workflow GitHub Actions minimal dans `.github/workflows/ci.yml` qui installe les dépendances, exécute les tests, génère la couverture et construit l'extension.

Notes

- Pour l'instant le test d'exemple vérifie juste que le runner fonctionne (Vitest). Remplacer et ajouter des tests unitaires et e2e pour couvrir les scénarios d'acceptation.

## Permissions & Privacy

This extension requires a small set of permissions to function. They are requested in `manifest.json` and used only for the purposes described below:

- **`tabs`**: to observe and navigate YouTube tabs when advancing to the next video.
- **`storage`**: to persist user preferences such as `autoplay_enabled` and `default_playlist`.
- **`scripting`**: to inject and run content scripts on YouTube pages.
- **`activeTab`**: optionally used for user-initiated actions on the active tab.
- **Host permission `https://www.youtube.com/*`**: required to run content scripts and control playback on YouTube pages.

Privacy notes:

- The extension does not transmit playlist or video metadata to any external service.
- All settings are stored locally in the browser (`browser.storage.local`).
- If you plan to add telemetry or external integrations, document consent and explain which data is sent.

If you want, I can add a short permissions explanation dialog in the popup UI.
