// Début du contenu de la note, affiché dans la liste.
export function getExcerpt(content) {
  if (content.length <= 80) return content;
  return content.slice(0, 80) + '...';
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('fr-FR');
}

// Garde les notes dont le titre ou le contenu contient le texte recherché.
export function filterNotes(notes, search) {
  const text = search.trim().toLowerCase();
  return notes.filter(
    (note) => note.title.toLowerCase().includes(text) || note.content.toLowerCase().includes(text)
  );
}
