import { PROMPTS, buildUserMessage } from './prompts';

// Variables lues depuis le fichier .env (préfixe EXPO_PUBLIC_ obligatoire avec Expo)
const API_KEY = process.env.EXPO_PUBLIC_AI_API_KEY;
const MODEL = process.env.EXPO_PUBLIC_AI_MODEL || 'ministral-8b-latest';
const USE_MOCK = process.env.EXPO_PUBLIC_USE_MOCK === 'true';

const API_URL = 'https://api.mistral.ai/v1/chat/completions';
const MAX_LENGTH = 5000; // nombre maximum de caractères envoyés à l'IA

// Lance une action IA sur le texte d'une note et renvoie le texte proposé.
// action = 'summary' (résumer) ou 'correction' (corriger)
export async function askAI(action, text) {
  if (text.length > MAX_LENGTH) {
    throw new Error(`Note trop longue pour l'IA (${MAX_LENGTH} caractères maximum).`);
  }

  if (USE_MOCK) {
    return mockReply(action, text);
  }

  let response;
  try {
    response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.2, // réponse fidèle à la note, peu de créativité
        messages: [
          { role: 'system', content: PROMPTS[action] },
          { role: 'user', content: buildUserMessage(text) },
        ],
      }),
    });
  } catch (e) {
    throw new Error('Pas de connexion réseau. Vérifie ta connexion.');
  }

  // fetch ne lève PAS d'erreur sur un code 401 ou 429 : il faut tester le statut nous-mêmes
  if (response.status === 401) {
    throw new Error('Clé API invalide ou manquante.');
  }
  if (response.status === 429) {
    throw new Error('Trop de requêtes ou quota dépassé, réessaie dans un moment.');
  }
  if (!response.ok) {
    throw new Error(`Erreur du serveur (${response.status}).`);
  }

  // Si la réponse n'est pas du JSON, data vaut null et l'erreur ci-dessous s'affiche
  const data = await response.json().catch(() => null);
  const content = data?.choices?.[0]?.message?.content?.trim();
  if (!content) {
    throw new Error("L'IA a renvoyé une réponse vide ou mal formée.");
  }
  return content.replaceAll('**', ''); // le modèle met parfois des mots en gras (Markdown)
}

// ----- Mode mock : fausse IA pour tester sans clé -----

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function mockReply(action, text) {
  await wait(1000); // simule le temps de réponse du réseau

  // Une note qui contient le mot « erreur » permet de tester l'affichage d'une erreur
  if (text.toLowerCase().includes('erreur')) {
    throw new Error('Erreur simulée (mode mock).');
  }

  if (action === 'summary') {
    return '(Mock) Ceci est un résumé simulé de la note.';
  }
  return `(Mock) ${text}`;
}
