import AsyncStorage from '@react-native-async-storage/async-storage';

// AsyncStorage n'enregistre que du texte : le tableau de notes est converti en JSON.
// note = { id, title, content, summary, date }
const STORAGE_KEY = 'notes';

export async function getNotes() {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  return json ? JSON.parse(json) : []; // rien d'enregistré au premier lancement
}

// Crée la note si elle n'a pas encore d'id, sinon remplace l'ancienne version.
export async function saveNote(note) {
  const savedNote = {
    ...note,
    id: note.id || Date.now().toString(),
    date: new Date().toISOString(),
  };
  const notes = await getNotes();
  const otherNotes = notes.filter((n) => n.id !== savedNote.id);
  // La note modifiée passe en premier : la liste va de la plus récente à la plus ancienne
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([savedNote, ...otherNotes]));
  return savedNote;
}

export async function deleteNote(id) {
  const notes = await getNotes();
  const otherNotes = notes.filter((n) => n.id !== id);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(otherNotes));
}
