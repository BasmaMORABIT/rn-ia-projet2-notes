import { useState } from 'react';
import { Alert, KeyboardAvoidingView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '../components/Button';
import { saveNote } from '../services/notesStorage';

const EMPTY_NOTE = { title: '', content: '', summary: '' };

// Le même écran sert à créer une note et à en modifier une (reçue dans route.params).
const NoteEditScreen = ({ navigation, route }) => {
  const note = route.params?.note || EMPTY_NOTE;

  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [isSaving, setIsSaving] = useState(false); // évite de créer deux notes avec un double appui

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await saveNote({
        ...note,
        title: title.trim() || 'Sans titre',
        content: content.trim(),
      });
      navigation.popToTop(); // retour à la liste, qui se met à jour
    } catch (e) {
      Alert.alert('Erreur', "La note n'a pas pu être enregistrée.");
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* keyboardVerticalOffset compense la hauteur de la barre de titre */}
      <KeyboardAvoidingView style={styles.form} behavior="padding" keyboardVerticalOffset={100}>
        <TextInput style={styles.input} placeholder="Titre" value={title} onChangeText={setTitle} />
        <TextInput
          style={[styles.input, styles.content]}
          placeholder="Écris ta note ici..."
          value={content}
          onChangeText={setContent}
          multiline
        />
        <View style={styles.row}>
          <Button
            title="Enregistrer"
            onPress={handleSave}
            disabled={content.trim() === '' || isSaving}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default NoteEditScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
  },
  form: {
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    fontSize: 16,
  },
  content: {
    flex: 1, // le champ prend toute la hauteur disponible
    textAlignVertical: 'top', // Android : le texte commence en haut du champ
  },
  row: {
    flexDirection: 'row',
  },
});
