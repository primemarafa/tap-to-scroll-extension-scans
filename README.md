# Tap to Scroll Scans

Extension Safari (iOS/macOS) qui transforme un tap en haut/bas de l'écran en un défilement fluide, pratique pour lire des scans/webtoons sur des sites conçus pour le glisser (swipe).

## Fonctionnalités
- Tap dans le tiers bas de l'écran → défilement vers le bas
- Tap dans le tiers haut de l'écran → défilement vers le haut
- Zone centrale neutre pour éviter les faux positifs
- Détection automatique du conteneur scrollable (fenêtre ou `div` interne)
- Popup de réglages (vitesse, taille des zones) avec sauvegarde persistante

## Déploiement sur iPhone (nécessite un Mac + Xcode)
1. Créer un projet Xcode avec le template **Safari Extension App**.
2. Remplacer les fichiers du dossier `Resources` de la cible extension par ceux de ce dépôt (`manifest.json`, `content.js`, `popup.html`, `popup.js`).
3. Configurer le Signing (Apple ID personnel suffit pour un test local).
4. Lancer le build sur l'iPhone connecté en USB.
5. Autoriser l'app dans Réglages > Général > VPN et gestion des appareils.
6. Activer l'extension dans Réglages > Safari > Extensions.

## Structure
- `manifest.json` — configuration de l'extension (WebExtensions)
- `content.js` — script injecté dans les pages, gère le tap et le scroll
- `popup.html` / `popup.js` — interface de réglages accessible depuis la barre Safari
