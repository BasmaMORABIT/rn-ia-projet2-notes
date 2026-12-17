# AI_LOG.md — Projet 2 : Carnet de notes intelligent

## 1. Outils utilisés

- **Claude (Claude Code dans VS Code)** : utilisé comme assistant de développement. Il m'a aidée pour le diagnostic d'erreurs et la documentation.
- **Mistral AI** (`ministral-8b-latest`) : c'est l'IA *utilisée par l'application*, pas un outil de développement.

## 2. Utilisations de l'IA

### Utilisation 1 — Comprendre la sauvegarde des notes

**Contexte :** les notes doivent rester disponibles après la fermeture de l'application.

**Prompt envoyé :**
> Peux-tu m'expliquer simplement le principe de la persistance des données dans une application React Native ? Explique la différence entre le state React et AsyncStorage.

**Apport de l'IA :** j'ai compris que `useState` conserve les données uniquement pendant l'exécution du composant, alors qu'AsyncStorage les sauvegarde dans le stockage du téléphone, même après la fermeture de l'application.

### Utilisation 2 — Comprendre la navigation entre les écrans

**Contexte :** l'application a trois écrans : liste, détail et édition.

**Prompt envoyé :**
> Explique-moi les bases de la navigation dans React Native : la navigation vers un écran et le passage d'un paramètre simple.

**Apport de l'IA :** je pensais que la liste envoyait seulement l'identifiant de la note, puis que l'écran de détail la recherchait. C'est une méthode possible, mais dans mon application la note entière est transmise avec `navigate('NoteDetail', { note: item })`, puis récupérée avec `route.params.note`.

### Utilisation 3 — Comprendre une erreur

**Contexte :** en scannant le QR code, Expo Go affichait « Something went wrong ».

**Prompt envoyé :**
> Quand je scanne le QR code, l'application m'affiche « Something went wrong ».

**Apport de l'IA :** le serveur fonctionnait et l'application se compilait, donc la cause la plus probable était le Wi-Fi de l'école, qui empêche le téléphone de joindre l'ordinateur. Piste proposée : `npx expo start --tunnel`. J'ai ensuite pu lancer et tester l'application sur mon téléphone.

## 3. Limites de l'IA repérées et corrections

### Limite 1 — Des explications parfois trop complexes

**Problème :** certaines explications de Claude utilisaient des termes techniques ou des notions que je ne connaissais pas encore.

**Correction :** je lui ai demandé de reformuler ses explications avec des mots plus simples et des exemples courts, adaptés à mon niveau.

**Ce que j'en retiens :** il est important de préciser son niveau et de demander des explications progressives pour réellement comprendre.

### Limite 2 — Des réponses parfois trop générales

**Problème :** certaines réponses ne prenaient pas suffisamment en compte le contexte de mon problème et proposaient plusieurs solutions possibles sans identifier clairement la plus adaptée.

**Correction :** j'ai précisé le message d'erreur, le contexte et ce que j'avais déjà essayé afin d'obtenir une réponse plus ciblée.

**Ce que j'en retiens :** plus une question est précise et contextualisée, plus la réponse de l'IA peut être pertinente.

### Limite 3 — Des réponses qui nécessitent une vérification

**Problème :** une réponse de l'IA peut sembler correcte sans être totalement adaptée à la situation ou à la version d'une bibliothèque utilisée.

**Correction :** j'ai pris l'habitude de vérifier les informations proposées, notamment avec la documentation officielle, avant de les appliquer.

**Ce que j'en retiens :** l'IA est un outil d'aide, mais il faut garder un esprit critique et ne pas considérer toutes ses réponses comme forcément correctes.

## 4. Ce que j'ai appris

- **Sauvegarde :** les notes sont enregistrées dans le stockage local du téléphone grâce à AsyncStorage. Au démarrage, l'application les récupère et les affiche à nouveau.
- **Navigation :** un écran peut transmettre des données au suivant avec les paramètres de navigation, soit un identifiant, soit l'objet entier comme ici.
- **Prompts :** il faut donner des limites précises à l'IA et séparer les consignes du texte à traiter.

## 5. Bilan personnel

Cette expérience m'a permis de mieux comprendre comment intégrer l'IA dans une application React Native. J'ai appris à utiliser l'IA comme un outil d'aide au développement, notamment pour comprendre certaines notions, résoudre des erreurs et améliorer mes prompts. J'ai également compris qu'il ne faut pas accepter toutes les propositions de l'IA sans les vérifier. Il est important de tester, de comprendre le code et de garder le contrôle sur les choix techniques. Cette expérience m'a permis de gagner en autonomie et de progresser dans mon développement.
