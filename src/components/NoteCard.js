import { Text, TouchableOpacity, StyleSheet } from 'react-native';

import { formatDate, getExcerpt } from '../utils/notes';

// Une note dans la liste : titre, extrait et date.
const NoteCard = ({ note, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.title}>{note.title}</Text>
      <Text style={styles.excerpt}>{getExcerpt(note.content)}</Text>
      <Text style={styles.date}>{formatDate(note.date)}</Text>
    </TouchableOpacity>
  );
};

export default NoteCard;

const styles = StyleSheet.create({
  card: {
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
  },
  excerpt: {
    marginTop: 4,
    color: '#4b5563',
  },
  date: {
    marginTop: 6,
    fontSize: 12,
    color: '#6b7280',
  },
});
