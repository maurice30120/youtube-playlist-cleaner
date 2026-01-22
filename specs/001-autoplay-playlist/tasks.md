# Tasks for 001-autoplay-playlist

Feature: Lecture automatique depuis une playlist YouTube
Branch: `001-autoplay-playlist`

Phase 1: Setup (project initialization)

 - [x] T001 Create project skeleton in extension/ with `package.json` and basic files (extension/package.json)
 - [x] T002 Add TypeScript config `extension/tsconfig.json` to enable TypeScript compilation (extension/tsconfig.json)
 - [x] T003 Add Vite config `extension/vite.config.ts` to build extension assets into `dist/` (extension/vite.config.ts)

Phase 2: Foundational (blocking prerequisites)

- [x] T004 [P] Add build output manifest and verify `extension/manifest.json` points to `dist/` artifacts (extension/manifest.json)
- [x] T005 [P] Add `README.md` with build and sideload instructions (extension/README.md)

Phase 3: User Story Implementation (Priority order)

**User Story: US1 - Lecture automatique de la playlist (P1)**

 - [x] T006 [US1] Implement content script logic to detect playlist pages and extract playable video IDs in `extension/src/content.ts`
 - [x] T007 [US1] Implement autoplay behavior and skipping unavailable videos in `extension/src/content.ts` (ensure blocked autoplay is reported)
 - [x] T008 [US1] Implement background/service worker to orchestrate playback requests and persist runtime state in `extension/src/background.ts`
 - [x] T009 [US1] Add integration tests / manual test checklist in `specs/001-autoplay-playlist/spec.md` acceptance scenarios (specs/001-autoplay-playlist/spec.md)

**User Story: US2 - Choix de la playlist cible (P2)**

- [x] T010 [US2] Implement popup UI for selecting default playlist and toggling `autoplay_enabled` in `extension/src/popup.html` and `extension/src/popup.ts`
- [x] T011 [US2] Persist and read settings from `browser.storage.local` (`extension/src/popup.ts` and `extension/src/content.ts`)

**User Story: US3 - Commandes minimales et contrôle (P3)**

- [ ] T012 [US3] Implement Play/Pause/Next commands wiring between popup, background and content scripts (`extension/src/popup.ts`, `extension/src/background.ts`, `extension/src/content.ts`)
- [ ] T013 [US3] Ensure UI shows status/errors when autoplay is blocked or when playlist is empty (`extension/src/popup.html`, `extension/src/popup.ts`)
 - [x] T012 [US3] Implement Play/Pause/Next commands wiring between popup, background and content scripts (`extension/src/popup.ts`, `extension/src/background.ts`, `extension/src/content.ts`)
 - [x] T013 [US3] Ensure UI shows status/errors when autoplay is blocked or when playlist is empty (`extension/src/popup.html`, `extension/src/popup.ts`)

Phase 4: Integration, QA & Packaging

 - [x] T014 [P] Build and bundle the extension into `extension/dist/` using Vite (project root: extension/)
 - [x] T015 [P] Create manual QA report file `specs/001-autoplay-playlist/tests/report.md` containing test results for all acceptance scenarios (specs/001-autoplay-playlist/tests/report.md)
 - [ ] T016 Prepare Firefox sideload and packaging instructions in `extension/README.md` (extension/README.md)

Final Phase: Polish & Cross-cutting

 - [x] T016 Prepare Firefox sideload and packaging instructions in `extension/README.md` (extension/README.md)

- [x] T017 [P] Review privacy & permissions text and finalize `manifest.json` permissions (extension/manifest.json)
- [x] T018 [P] Small performance check to ensure extension remains ultra-light (document findings in `specs/001-autoplay-playlist/notes.md`)

Dependencies & Execution Order

- Phase 1 → Phase 2 → Phase 3 (US1 → US2 → US3) → Phase 4 → Final Phase
- Parallel opportunities: tasks marked with [P] can be executed concurrently (T004, T005, T014, T015, T017, T018)

Parallel execution example
# Parallel execution example

- Développeur A : Implémente `extension/src/content.ts` (T006,T007) et le background (T008)
- Développeur B (en parallèle) : Crée la config Vite et TS (T002,T003) et l'UI du popup (T010)

Stratégie d'implémentation (MVP en priorité)

- MVP = compléter US1 + toggle minimal dans le popup pour `autoplay_enabled` (T006..T009, T010, T011, T014)
- Livraison incrémentale : confirmer que l'autoplay fonctionne sur une playlist publique avant d'ajouter la sélection de playlist et les contrôles supplémentaires

Validation de la checklist

- Toutes les tâches sont actionnables et référencent des fichiers spécifiques. Exécuter les tâches selon les dépendances ; les tâches parallèles sont marquées [P].