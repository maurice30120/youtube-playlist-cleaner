# Feature Specification: Lecture automatique depuis une playlist YouTube

**Feature Branch**: `001-autoplay-playlist`  
**Created**: 22 janvier 2026  
**Status**: Draft  
**Input**: User description: "Un plugin Firefox ultra-léger conçu pour lire les video YouTube automatiquement depuis une playlist (notamment \"À regarder plus tard\"). L'extension lit automatiquement la premier video"

## Clarifications

### Session 2026-01-22

- Q: Bloquage d'autoplay par la politique du navigateur — comportement désiré quand le navigateur bloque la lecture sans interaction utilisateur ? → A: Exiger un geste utilisateur unique (clic) pour activer l'autoplay lorsque Firefox bloque la lecture programmatique.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Lecture automatique de la playlist (Priority: P1)

Un utilisateur souhaite que la première vidéo d'une playlist YouTube démarre automatiquement et que les vidéos suivantes s'enchaînent sans intervention manuelle (ex. playlist « À regarder plus tard »).

**Why this priority**: C'est la valeur principale attendue par l'utilisateur — lecture hands-free d'une playlist.

**Independent Test**: Installer l'extension, ouvrir une playlist contenant au moins 2 vidéos accessibles publiquement, activer l'option autoplay. Vérifier que la première vidéo démarre et que la transition vers la suivante se produit automatiquement.

**Acceptance Scenarios**:

1. **Given** l'extension installée et activée, **When** l'utilisateur ouvre la page d'une playlist ciblée, **Then** la première vidéo commence à jouer automatiquement.
2. **Given** la première vidéo en cours, **When** la vidéo se termine, **Then** la vidéo suivante démarre automatiquement.
3. **Given** une vidéo supprimée/privée, **When** la transition se produit, **Then** l'extension saute la vidéo non disponible et tente la suivante.

### Manual Test Steps (Integration)

- Préparation: créer ou choisir une playlist publique contenant au moins 3 vidéos, inclure au moins une vidéo privée/supprimée pour tester le saut.
- Étape 1: Installer l'extension en mode temporaire (sideload) depuis `extension/` ou après `npm run build` charger `extension/dist/manifest.json`.
- Étape 2: Activer `Activer autoplay` dans le popup.
- Étape 3: Ouvrir la page de la playlist (avec param `list=`). Observer que la première vidéo démarre automatiquement si le navigateur permet autoplay.
- Étape 4: Laisser la vidéo se terminer; vérifier que la navigation s'effectue vers la vidéo suivante. Si une vidéo est privée/supprimée, vérifier que l'extension passe à la suivante.
- Étape 5: Si la lecture est bloquée par le navigateur, cliquer sur le popup `Play` pour fournir le geste utilisateur, vérifier que la lecture démarre.
- Étape 6: Vérifier que les préférences (toggle autoplay) sont persistées dans `browser.storage.local` et que la dernière position jouée est stockée (clé `playlist:<LIST_ID>:lastIndex`).

---

### User Story 2 - Choix de la playlist cible (Priority: P2)

L'utilisateur peut choisir la playlist à lire par défaut (par ex. « À regarder plus tard ») ou lancer la lecture depuis la playlist courante.

**Why this priority**: Permet flexibilité; la valeur principale reste la lecture automatique, mais UX nécessite un moyen de sélectionner la source.

**Independent Test**: Dans l'UI de l'extension, définir la playlist cible, puis lancer la lecture et vérifier que la playlist choisie est utilisée.

**Acceptance Scenarios**:

1. **Given** l'utilisateur n'a pas configuré de playlist, **When** il active l'extension, **Then** la playlist par défaut est utilisée (par défaut: « À regarder plus tard").
2. **Given** l'utilisateur a sélectionné une playlist, **When** il lance l'extension, **Then** la lecture démarre sur cette playlist.

---

### User Story 3 - Commandes minimales et contrôle (Priority: P3)

L'utilisateur peut mettre en pause, passer à la vidéo suivante, ou arrêter l'enchaînement via une UI ultra-légère.

**Why this priority**: Nécessaire pour contrôle utilisateur et pour garantir expérience non intrusive.

**Independent Test**: Pendant la lecture automatique, utiliser les commandes pause/next/stop et vérifier que le comportement est conforme.

**Acceptance Scenarios**:

1. **Given** une vidéo en cours, **When** l'utilisateur clique sur « Pause », **Then** la lecture s'arrête et n'enchaîne pas.

---

### Edge Cases

- Playlist vide — l'extension n'essaie pas de lire et affiche notification discrète.
- Vidéos privées/supprimées — l'extension les ignore et passe à la suivante.
- Vidéos nécessitant authentification — comportement: ne pas tenter d'extraire ou forcer l'accès; afficher message invitant l'utilisateur à se connecter.
- Bloquage d'autoplay par la politique du navigateur — Comportement: exiger un geste utilisateur unique (clic) pour activer l'autoplay lorsque Firefox bloque la lecture programmatique.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: L'extension MUST démarrer automatiquement la lecture de la première vidéo d'une playlist ciblée lorsque l'utilisateur a activé la fonctionnalité.
- **FR-002**: L'extension MUST enchaîner vers la vidéo suivante à la fin de la vidéo courante, en sautant les vidéos non disponibles.
- **FR-003**: L'extension MUST permettre à l'utilisateur de sélectionner une playlist par défaut (ex. « À regarder plus tard ») et d'override la sélection à la volée.
- **FR-004**: L'extension MUST fournir des commandes minimales (Pause, Next, Stop) accessibles depuis une UI compacte.
- **FR-005**: L'extension MUST être ultra-légère — ne pas impacter sensiblement la navigation ou la consommation mémoire lors d'usage normal.
- **FR-006**: L'extension MUST respecter la vie privée — ne PAS envoyer de données de playlist/vidéo vers des services externes sans consentement explicite.

### Key Entities *(include if feature involves data)*

- **Playlist**: identifiant de playlist, titre, nombre d'items (méta uniquement, pas de contenu utilisateur envoyé).
- **Video**: identifiant, titre, disponibilité (publique/privée/supprimée).
- **Settings**: option `autoplay_enabled`, `default_playlist`, contrôles minimaux.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Dans 95% des tests utilisateurs sur connexions grand public, la première vidéo d'une playlist configurée commence à jouer dans les 3 secondes après l'ouverture de la playlist.
- **SC-002**: Dans 95% des enchaînements, la transition vers la vidéo suivante se produit dans les 2 secondes après la fin de la vidéo précédente (sauf pour vidéos non disponibles qui doivent être ignorées).
- **SC-003**: 95% des utilisateurs test peuvent configurer la playlist cible et activer/désactiver l'autoplay en moins de 30 secondes.
- **SC-004**: Les tests utilisateurs indiquent qu'au moins 90% trouvent l'extension non intrusive et sans impact perceptible sur la navigation normale.

## Assumptions

- L'utilisateur utilise Firefox sur desktop.
- Les vidéos publiques/playlist accessibles depuis la page YouTube peuvent être lues via le lecteur standard.
- L'extension n'a pas besoin d'accéder à des données privées sur des serveurs externes pour le MVP.

## Privacy & Security

- Ne collecter ni transmettre des identifiants de vidéos ou des données de playlist sans consentement explicite.
- Documenter clairement toute permission demandée (ex. accès aux onglets ou pages YouTube) et lister pourquoi elle est nécessaire.

## Notes

- Implémentation: garder la logique côté client et privilégier des options configurables pour l'utilisateur.
- [NEEDS CLARIFICATION: voir la section "Edge Cases" concernant les politiques d'autoplay du navigateur — choix requis avant développement]
# Feature Specification: [FEATURE NAME]

**Feature Branch**: `[###-feature-name]`  
**Created**: [DATE]  
**Status**: Draft  
**Input**: User description: "$ARGUMENTS"

## User Scenarios & Testing *(mandatory)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE - meaning if you implement just ONE of them,
  you should still have a viable MVP (Minimum Viable Product) that delivers value.
  
  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Tested independently
  - Deployed independently
  - Demonstrated to users independently
-->

### User Story 1 - [Brief Title] (Priority: P1)

[Describe this user journey in plain language]

**Why this priority**: [Explain the value and why it has this priority level]

**Independent Test**: [Describe how this can be tested independently - e.g., "Can be fully tested by [specific action] and delivers [specific value]"]

**Acceptance Scenarios**:

1. **Given** [initial state], **When** [action], **Then** [expected outcome]
2. **Given** [initial state], **When** [action], **Then** [expected outcome]

---

### User Story 2 - [Brief Title] (Priority: P2)

[Describe this user journey in plain language]

**Why this priority**: [Explain the value and why it has this priority level]

**Independent Test**: [Describe how this can be tested independently]

**Acceptance Scenarios**:

1. **Given** [initial state], **When** [action], **Then** [expected outcome]

---

### User Story 3 - [Brief Title] (Priority: P3)

[Describe this user journey in plain language]

**Why this priority**: [Explain the value and why it has this priority level]

**Independent Test**: [Describe how this can be tested independently]

**Acceptance Scenarios**:

1. **Given** [initial state], **When** [action], **Then** [expected outcome]

---

[Add more user stories as needed, each with an assigned priority]

### Edge Cases

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right edge cases.
-->

- What happens when [boundary condition]?
- How does system handle [error scenario]?

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements

- **FR-001**: System MUST [specific capability, e.g., "allow users to create accounts"]
- **FR-002**: System MUST [specific capability, e.g., "validate email addresses"]  
- **FR-003**: Users MUST be able to [key interaction, e.g., "reset their password"]
- **FR-004**: System MUST [data requirement, e.g., "persist user preferences"]
- **FR-005**: System MUST [behavior, e.g., "log all security events"]

*Example of marking unclear requirements:*

- **FR-006**: System MUST authenticate users via [NEEDS CLARIFICATION: auth method not specified - email/password, SSO, OAuth?]
- **FR-007**: System MUST retain user data for [NEEDS CLARIFICATION: retention period not specified]

### Key Entities *(include if feature involves data)*

- **[Entity 1]**: [What it represents, key attributes without implementation]
- **[Entity 2]**: [What it represents, relationships to other entities]

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes

- **SC-001**: [Measurable metric, e.g., "Users can complete account creation in under 2 minutes"]
- **SC-002**: [Measurable metric, e.g., "System handles 1000 concurrent users without degradation"]
- **SC-003**: [User satisfaction metric, e.g., "90% of users successfully complete primary task on first attempt"]
- **SC-004**: [Business metric, e.g., "Reduce support tickets related to [X] by 50%"]
