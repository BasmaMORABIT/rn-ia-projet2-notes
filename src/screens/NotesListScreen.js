import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '../components/Button';
import NoteCard from '../components/NoteCard';
import { getNotes } from '../services/notesStorage';
import { filterNotes } from '../utils/notes';

const NotesListScreen = ({ navigation }) => {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');

  // « focus » se déclenche chaque fois que l'écran s'affiche : la liste est donc
  // relue après une création, une modification ou une suppression.
  useEffect(() => {
    const loadNotes = async () => {
      try {
        setNotes(await getNotes());
      } catch (e) {
        Alert.alert('Erreur', 'Impossible de lire les notes.');
      }
    };
    return navigation.addListener('focus', loadNotes);
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <TextInput
        style={styles.search}
        placeholder="Rechercher une note..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filterNotes(notes, search)}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard note={item} onPress={() => navigation.navigate('NoteDetail', { note: item })} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Aucune note.</Text>}
        keyboardShouldPersistTaps="handled"
      />

      <View style={styles.row}>
        <Button title="Nouvelle note" onPress={() => navigation.navigate('NoteEdit')} />
      </View>
    </SafeAreaView>
  );
};

export default NotesListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
  },
  search: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    fontSize: 16,
  },
  empty: {
    textAlign: 'center',
    color: '#6b7280',
    marginTop: 40,
  },
  row: {
    flexDirection: 'row',
  },
});
