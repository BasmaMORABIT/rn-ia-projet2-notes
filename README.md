# Carnet de notes intelligent — React Native + IA

Application mobile (Expo / React Native) pour écrire, retrouver et organiser ses notes, enregistrées sur le téléphone.
L'IA **Mistral** aide à résumer une note ou à la corriger ; rien n'est modifié sans l'accord de l'utilisateur.
Un **mode mock** permet de tester l'application sans clé API.

## Captures d'écran

| Liste | Recherche | Correction proposée |
|---|---|---|
| ![Liste](docs/screenshots/liste.jpeg) | ![Recherche](docs/screenshots/recherche.jpeg) | ![Correction](docs/screenshots/correction.jpeg) |

| Résumé accepté | Erreur réseau | Mode mock |
|---|---|---|
| ![Résumé](docs/screenshots/resume.jpeg) | ![Erreur](docs/screenshots/erreur.jpeg) | ![Mode mock](docs/screenshots/mock.jpeg) |

> Les autres captures (création, édition, suppression...) sont dans le dossier [docs/screenshots](docs/screenshots).
> La roue dentée en haut à droite n'appartient pas à l'application : c'est le bouton d'outils de développement d'Expo Go.

## Installation et lancement

Prérequis : Node.js (LTS), npm et l'application **Expo Go** sur un téléphone (Android ou iOS), ou un émulateur.

```bash
git clone https://github.com/BasmaMORABIT/rn-ia-projet2-notes.git
cd rn-ia-projet2-notes
npm install
cp .env.example .env      # Windows (cmd) : copy .env.example .env
npx expo start
```

Scanner ensuite le QR code avec Expo Go (Android : bouton « Scan QR code » dans Expo Go ; iOS : appareil photo).

Si le téléphone n'arrive pas à joindre l'ordinateur (réseau d'école, pare-feu) : `npx expo start --tunnel`.

## Mode mock (tester sans clé API)

Le fichier `.env.example` contient `EXPO_PUBLIC_USE_MOCK=true` : une fois copié en `.env`, l'application démarre directement en mode mock.

- Les réponses sont simulées (elles commencent par « (Mock) ») après un délai d'une seconde.
- **Une note qui contient le mot « erreur »** déclenche une erreur simulée, pour tester le message et le bouton « Réessayer ».
- Le reste de l'application est identique : seule la source de la réponse change (voir `src/services/ai.js`).

## Utiliser la vraie IA (Mistral)

1. Créer une clé API sur [console.mistral.ai](https://console.mistral.ai).
2. Compléter le fichier `.env` (jamais commité) :
   ```env
   EXPO_PUBLIC_AI_API_KEY=votre_cle
   EXPO_PUBLIC_AI_MODEL=ministral-8b-latest
   EXPO_PUBLIC_USE_MOCK=false
   ```
3. Relancer le serveur avec `npx expo start -c` : le `.env` n'est lu qu'au démarrage.

## IA utilisée et pourquoi

- **Fournisseur : Mistral AI.** Fournisseur européen, offre gratuite pour l'expérimentation, API simple.
- **Modèle : `ministral-8b-latest`.** Modèle léger, suffisant pour des tâches courtes, et déjà utilisé dans le projet 1.
- **Température 0,2** : on attend un résultat fidèle à la note, pas de la créativité.

## Architecture

```
App.js                     → navigation entre les 3 écrans (React Navigation)
src/
  screens/                 → écrans : ils gèrent le state
    NotesListScreen.js     → liste + recherche
    NoteDetailScreen.js    → lecture, actions IA, suppression
    NoteEditScreen.js      → création et modification
  components/              → composants de présentation (tout passe par les props)
    NoteCard.js, AiProposal.js, ErrorBanner.js, Button.js
  services/
    ai.js                  → appel à Mistral, mode mock, gestion des erreurs
    prompts.js             → tous les prompts
    notesStorage.js        → lecture et écriture des notes (AsyncStorage)
  utils/
    notes.js               → extrait, date et recherche
```

**Parcours d'une action IA :** appui sur « Corriger » → `askAI('correction', texte)` → Mistral ou mock → affichage dans `AiProposal` → « Accepter » enregistre la note, « Refuser » efface la proposition.

## Fonctionnalités

- [x] Liste des notes (titre, extrait, date), de la plus récente à la plus ancienne
- [x] Création, modification et suppression, avec confirmation avant suppression
- [x] Navigation entre 3 écrans : liste, détail, édition
- [x] Notes conservées après fermeture de l'application (AsyncStorage)
- [x] 2 actions IA : résumer et corriger
- [x] Résultat de l'IA proposé, à accepter ou à refuser
- [x] Chargement et erreurs gérés pour chaque action (réseau, clé invalide, quota), avec « Réessayer »
- [x] Recherche dans le titre et le contenu
- [x] Cas limites : note vide (enregistrement bloqué), texte trop long, réponse de l'IA vide ou mal formée
- [x] Mode mock, avec erreur déclenchable
- [ ] Bonus : JSON structuré, mode sombre, tests unitaires

## Limites connues

- **Clé API embarquée dans l'application** : les variables `EXPO_PUBLIC_*` font partie du code de l'app. Acceptable pour un exercice, jamais en production : il faudrait un serveur intermédiaire (proxy).
- **Vie privée** : le contenu de la note est envoyé à Mistral quand on lance une action IA. Les notes sont stockées sans chiffrement sur le téléphone.
- **L'IA peut se tromper** : lors des essais, la correction a changé « 14 h » en « 14 heures » et le résumé a ajouté un détail absent de la note. Il faut relire la proposition avant d'accepter.
- **Une correction acceptée remplace le texte** : il n'y a pas d'historique pour revenir en arrière.
- **Le résumé n'est pas recalculé** quand la note est modifiée : il faut relancer l'action.
- **Modifications non enregistrées** : elles sont perdues si on quitte l'écran d'édition sans appuyer sur « Enregistrer ».
- **Note limitée à 5 000 caractères pour l'IA** : au-delà, l'action est refusée.
- **Offre gratuite Mistral** : plusieurs actions rapprochées peuvent provoquer une erreur 429 (limite de requêtes).

## Auteur

Basma Morabit
