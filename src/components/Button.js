import { TouchableOpacity, Text, StyleSheet } from 'react-native';

// Bouton réutilisé dans toute l'app. color permet de changer sa couleur.
const Button = ({ title, onPress, disabled, color = '#4f46e5' }) => {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color }, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  button: {
    flex: 1, // dans une ligne, les boutons se partagent la largeur
    padding: 12,
    margin: 4,
    borderRadius: 8,
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.4,
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
  },
});
