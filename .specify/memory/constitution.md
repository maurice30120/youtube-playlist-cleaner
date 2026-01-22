<!--
Rapport d'impact de synchronisation

- Changement de version : 1.0.0 -> 1.0.1
- Principes modifiés :
	- I. Code Quality (NON-NEGOTIABLE) -> I. Qualité du code (NON-NÉGOCIABLE)
	- II. Testing Standards (NON-NEGOTIABLE) -> II. Normes de tests (NON-NÉGOCIABLE)
	- III. User Experience Consistency -> III. Cohérence de l'expérience utilisateur
	- IV. Performance & Reliability -> IV. Performance et fiabilité
- Sections ajoutées : Exigences non fonctionnelles; Flux de développement et portes de qualité
- Sections supprimées : liste de principes placeholder remplacée par des principes concrets
- Modèles nécessitant une mise à jour :
	- .specify/templates/plan-template.md : ⚠ en attente (fichier introuvable)
	- .specify/templates/spec-template.md : ⚠ en attente (fichier introuvable)
	- .specify/templates/tasks-template.md : ⚠ en attente (fichier introuvable)
	- .specify/templates/commands/*.md : ⚠ en attente (répertoire introuvable)
- Tâches de suivi :
	- TODO(RATIFICATION_DATE) : Confirmer la date d'adoption initiale et remplacer le placeholder.
	- Vérifier/ajuster les chemins de modèles spécifiques au projet s'ils existent.
-->

# Constitution du projet youtube

## Principes fondamentaux

### I. Qualité du code (NON-NÉGOCIABLE)
Tout code de production DOIT être lisible, maintenable et relu. Règles spécifiques :
- **DOIT** inclure un en-tête descriptif et l'objectif de chaque module ou paquet.
- **DOIT** respecter la guide de style du projet et passer les linters automatisés avant fusion.
- **DOIT** minimiser la complexité : préférer des implémentations simples et explicites plutôt que des raccourcis astucieux.
- **DEVRAIT** inclure une documentation inline minimale quand l'intention n'est pas évidente ; les API publiques exigent des docstrings complètes et des exemples.

Justification : Un code de haute qualité réduit les défauts, accélère l'intégration des nouveaux et diminue le coût de maintenance à long terme.

### II. Normes de tests (NON-NÉGOCIABLE)
Les tests sont obligatoires et contrôlés par l'intégration continue (CI). Règles spécifiques :
- **DOIT** écrire des tests automatisés pour toutes les nouvelles fonctionnalités et corrections de bugs couvrant les chemins critiques.
- **DOIT** inclure des tests unitaires pour la logique, des tests d'intégration pour les contrats inter-composants, et des tests de bout en bout pour les parcours utilisateurs lorsque pertinent.
- **DOIT** garantir que la couverture des tests pour le code nouveau/modifié respecte le seuil minimal du projet (par défaut 80% sauf accord contraire).
- **DOIT** que les tests soient déterministes, rapides et isolés ; les tests instables sont inacceptables et DOIVENT être corrigés avant fusion.

Justification : L'application stricte des tests évite les régressions et assure un comportement produit fiable.

### III. Cohérence de l'expérience utilisateur
Le projet DOIT fournir une expérience utilisateur cohérente et accessible sur l'ensemble des interfaces. Règles spécifiques :
- **DOIT** suivre les tokens de design partagés, les espacements et les patterns d'interaction documentés dans le guide UX.
- **DOIT** respecter les normes d'accessibilité (niveau de base WCAG 2.1 AA) pour les interfaces publiques.
- **DEVRAIT** inclure une revue UX pour les fonctionnalités affectant les parcours utilisateurs principaux ; les écarts exigent une justification documentée et l'approbation du responsable produit.

Justification : La cohérence améliore l'utilisabilité, réduit la confusion et renforce la confiance des utilisateurs.

### IV. Performance et fiabilité
Les applications et services DOIVENT atteindre les cibles définies de performance et de fiabilité. Règles spécifiques :
- **DOIT** définir des SLO et des budgets de performance de base pour les lancements de fonctionnalités (par ex. temps de réponse au 95e percentile, limites mémoire).
- **DOIT** inclure des tests de performance pour les changements pouvant impacter la réactivité ou l'utilisation des ressources.
- **DEVRAIT** instrumenter les services avec une observabilité de base (métriques, traces, logs) pour diagnostiquer les régressions et incidents.

Justification : La performance et la fiabilité sont essentielles à la satisfaction des utilisateurs et au contrôle des coûts opérationnels.

## Exigences non fonctionnelles
Cette section codifie des contraintes complémentaires qui soutiennent les principes ci‑dessus.
- **Sécurité** : Le code manipulant des secrets ou des données personnelles DOIT suivre des pratiques sécurisées de stockage et de transmission ; l'analyse statique et le scan des dépendances DOIVENT être exécutés en CI.
- **Accessibilité** : Les fonctionnalités UI publiques DOIVENT respecter WCAG 2.1 AA ; les vérifications d'accessibilité DEVRAIENT faire partie de la CI lorsque cela est faisable.
- **Compatibilité** : Les environnements/versions supportés DOIVENT être documentés dans le README du projet ; tout changement des plateformes supportées DOIT suivre la politique de dépréciation définie dans la Gouvernance.

## Flux de développement et portes de qualité
Flux standard et contrôles obligatoires :
- **Pull Requests** : Chaque changement DOIT être soumis via une PR, inclure une description claire et référencer les tickets associés.
- **Revue de code** : Au moins une approbation d'un mainteneur est requise pour les changements non triviaux ; les changements sensibles ou d'architecture exigent deux approbateurs.
- **Portes CI** : Les PRs DOIVENT passer les linters, les tests unitaires et les scans de sécurité avant fusion. Les échecs d'intégration et d'e2e bloquent la livraison.
- **Versioning des releases** : Suivre le versionnage sémantique. Les changements incompatibles DOIVENT être documentés et accompagnés d'un plan de migration.

## Gouvernance
Amendements, versionnage et conformité :
- **Amendements** : Les modifications de cette constitution DOIVENT faire l'objet d'une proposition d'amendement documentée, d'une revue par les mainteneurs du projet et d'un plan de migration pour les modèles ou automatisations affectés.
- **Politique de versionnage** : Ce document suit le versionnage sémantique. Les patches correspondent à des corrections de formulation/typos, les versions mineures à l'ajout de principes ou clarifications, et les versions majeures aux suppressions ou changements incompatibles de gouvernance.
- **Revue de conformité** : Une revue périodique (au moins annuelle) DOIT être planifiée pour vérifier l'alignement avec l'implémentation. Les non-conformités DOIVENT être suivies comme tâches avec responsables et échéances.

**Version** : 1.0.1 | **Ratifiée** : TODO(RATIFICATION_DATE) : confirmer la date d'adoption | **Dernière modification** : 2026-01-22
