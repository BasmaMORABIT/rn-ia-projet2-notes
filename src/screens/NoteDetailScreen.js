import { useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AiProposal from '../components/AiProposal';
import Button from '../components/Button';
import ErrorBanner from '../components/ErrorBanner';
import { askAI } from '../services/ai';
import { deleteNote, saveNote } from '../services/notesStorage';

const NoteDetailScreen = ({ navigation, route }) => {
  const [note, setNote] = useState(route.params.note); // note reçue de la liste
  const [action, setAction] = useState(null); // dernière action IA : 'summary' ou 'correction'
  const [proposal, setProposal] = useState(null); // texte proposé par l'IA
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const runAI = async (newAction) => {
    setAction(newAction);
    setProposal(null);
    setError(null);
    setIsLoading(true);
    try {
      setProposal(await askAI(newAction, note.content));
    } catch (e) {
      setError(e.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Le résumé s'ajoute à la note ; la correction remplace son contenu
  const handleAccept = async () => {
    const newNote =
      action === 'summary' ? { ...note, summary: proposal } : { ...note, content: proposal };
    try {
      setNote(await saveNote(newNote));
      setProposal(null);
    } catch (e) {
      Alert.alert('Erreur', "La note n'a pas pu être enregistrée.");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteNote(note.id);
      navigation.goBack();
    } catch (e) {
      Alert.alert('Erreur', "La note n'a pas pu être supprimée.");
    }
  };

  const confirmDelete = () => {
    Alert.alert('Supprimer cette note ?', 'Cette action est définitive.', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: handleDelete },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView>
        <Text style={styles.title}>{note.title}</Text>
        {note.summary !== '' && <Text style={styles.summary}>Résumé : {note.summary}</Text>}
        <Text style={styles.content}>{note.content}</Text>

        <View style={styles.row}>
          <Button title="Résumer (IA)" onPress={() => runAI('summary')} disabled={isLoading} />
          <Button title="Corriger (IA)" onPress={() => runAI('correction')} disabled={isLoading} />
        </View>

        {isLoading && <ActivityIndicator size="large" color="#4f46e5" />}
        {error && <ErrorBanner message={error} onRetry={() => runAI(action)} />}
        {proposal && (
          <AiProposal
            title={action === 'summary' ? 'Résumé proposé' : 'Correction proposée'}
            text={proposal}
            onAccept={handleAccept}
            onReject={() => setProposal(null)}
          />
        )}
      </ScrollView>

      <View style={styles.row}>
        <Button title="Supprimer" onPress={confirmDelete} disabled={isLoading} color="#b91c1c" />
        <Button
          title="Modifier"
          onPress={() => navigation.navigate('NoteEdit', { note })}
          disabled={isLoading}
        />
      </View>
    </SafeAreaView>
  );
};

export default NoteDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  summary: {
    marginTop: 12,
    padding: 10,
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    fontSize: 16,
  },
  content: {
    marginVertical: 16,
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
  },
});
