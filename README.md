# 📺 YouTube Playlist Cleaner (Firefox Plugin)

## 🚀 Concept

Un plugin Firefox ultra-léger conçu pour accélérer le nettoyage des playlists YouTube (notamment "À regarder plus tard"). L'extension lit automatiquement les **10 premières secondes** de chaque vidéo pour te rafraîchir la mémoire, puis passe instantanément à la suivante.

> **Note :** La suppression des vidéos de la playlist est gérée manuellement ou via un autre outil. Ce plugin se concentre uniquement sur le **scanning automatique**.

---

## 🛠 Spécifications Techniques (V1)

### 1. Stack & Architecture

* **Navigateur :** Firefox (WebExtensions API).
* **Manifest :** Version 3 (V3).
* **Type de script :** `content_script` injecté sur les URLs `youtube.com/watch*`.

### 2. Logique de Scanning (Strict 10s Tracker)

L'extension utilise l'API native du lecteur vidéo HTML5 pour une fiabilité maximale.

* **Trigger de départ :** Événement `yt-navigate-finish` (pour gérer les transitions Single Page App de YouTube).
* **Variable de contrôle :** `WATCH_LIMIT = 10` (secondes).
* **Algorithme de saut :**
1. Récupération de l'élément `<video>`.
2. Écoute de l'événement `timeupdate`.
3. Si `video.currentTime >= WATCH_LIMIT`, simulation d'un clic sur le bouton `.ytp-next-button`.
4. Réinitialisation pour la vidéo suivante.



### 3. Gestion du "Déjà Entamé"

* Si une vidéo est chargée avec une progression déjà supérieure à 10 secondes (mémorisée par YouTube), le script déclenchera le passage à la suivante **immédiatement**. Cela permet de nettoyer encore plus vite les vidéos déjà partiellement visionnées.

---

## 📂 Structure du Projet

```text
.
├── manifest.json      # Configuration de l'extension
├── content.js         # Logique principale de détection et skip
└── icons/             # (Optionnel) Icônes de l'extension

```

---

## ⚙️ Installation (Mode Développeur)

1. Ouvre Firefox et tape `about:debugging` dans la barre d'adresse.
2. Clique sur **"Ce Firefox"**.
3. Clique sur **"Charger un module complémentaire temporaire..."**.
4. Sélectionne le fichier `manifest.json` à la racine de ton projet.
5. Ouvre une playlist YouTube et laisse la magie opérer.

---

## 🗺️ Roadmap (Améliorations futures)

* [ ] **Smart Ad-Detection :** Mettre le timer en pause tant qu'une publicité est active (via `.ad-showing`).
* [ ] **Dashboard de contrôle :** Toggle ON/OFF et réglage de la durée (ex: 5s, 10s, 30s).
* [ ] **Auto-Mute :** Couper le son par défaut pendant le scan pour éviter les nuisances sonores.
* [ ] **SponsorBlock Integration :** Sauter directement les segments sponsorisés pour scanner le vrai contenu.

---

## 📄 Licence

MIT - Libéré de tout droit pour usage personnel et hacking.

---

