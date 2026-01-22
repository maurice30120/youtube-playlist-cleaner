# Plan d'implémentation — 001-autoplay-playlist

Version: MVP (TypeScript + Manifest V3 + Vite)

Objectif: fournir une extension Firefox minimale qui démarre la première vidéo d'une playlist YouTube et enchaîne les vidéos suivantes, avec un popup de contrôle et stockage local des préférences.

Phases:

1) Recherche & préparation (1 day)
- Vérifier contraintes d'autoplay sur Firefox MV3
- Confirmer permissions nécessaires (`tabs`, `storage`, `scripting`, host permission `https://www.youtube.com/*`)

2) Design (0.5 day)
- Définir schéma `settings` dans `browser.storage.local` (`autoplay_enabled`, `default_playlist`, `skip_unavailable`)
- Définir messages entre `popup`, `background` et `content` scripts

3) Implémentation core (2 days)
- Content script: détecte page playlist YouTube, construit liste d'IDs, tente play() sur premier élément en respectant la clarification (si lecture bloquée, attendre geste utilisateur)
- Background/service worker: gère état global et messages, stocke préférences
- Popup: UI minimal Play/Pause/Next + selector pour playlist par défaut

4) Tests & QA (1 day)
- Tests manuels sur playlists publiques, playlist « À regarder plus tard »
- Tests edge cases: vidéo privée/supprimée, playlist vide, navigateur bloquant autoplay

5) Packaging & release (0.5 day)
- Générer bundle via Vite → `dist/`, produire `manifest.json` final, instructions de sideload pour Firefox

Deliverables
- `specs/001-autoplay-playlist/plan.md` (ce fichier)
- Minimal starter under `extension/` (manifest + src + package.json + README)
- Tests de validation manuels listés dans `specs/001-autoplay-playlist/spec.md` acceptance scenarios

Risques & points ouverts
- Détail exact de la compatibilité MV3 sur la version cible de Firefox (vérifier avant dev)
- Comportement attendu si l'utilisateur n'est pas connecté à YouTube (afficher message dans UI)
