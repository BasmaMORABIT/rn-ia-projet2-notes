import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteEditScreen from './src/screens/NoteEditScreen';

const Stack = createNativeStackNavigator();

// App.js ne contient que la navigation : chaque écran gère son propre state.
export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator>
        <Stack.Screen name="NotesList" component={NotesListScreen} options={{ title: 'Mes notes' }} />
        <Stack.Screen name="NoteDetail" component={NoteDetailScreen} options={{ title: 'Note' }} />
        <Stack.Screen name="NoteEdit" component={NoteEditScreen} options={{ title: 'Écrire une note' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
