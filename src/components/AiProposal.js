import { View, Text, StyleSheet } from 'react-native';

import Button from './Button';

// Affiche le texte proposé par l'IA : rien n'est enregistré avant d'appuyer sur « Accepter ».
const AiProposal = ({ title, text, onAccept, onReject }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.text}>{text}</Text>
      <View style={styles.row}>
        <Button title="Refuser" onPress={onReject} color="#6b7280" />
        <Button title="Accepter" onPress={onAccept} />
      </View>
    </View>
  );
};

export default AiProposal;

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#eef2ff',
    borderRadius: 8,
  },
  title: {
    fontWeight: 'bold',
  },
  text: {
    marginVertical: 8,
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
  },
});
