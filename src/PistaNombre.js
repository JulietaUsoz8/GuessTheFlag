import { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import UserContext from './UserContext';

export default function PistaNombre() {
  const { FlagRandom, letrasReveladas } = useContext(UserContext);
  const nombre = FlagRandom?.name;

  if (!nombre) return null;

  let resultado = '';

  for (let i = 0; i < nombre.length; i++) {
    if (nombre[i] === ' ') {
      resultado += '  ';
    } else if (letrasReveladas.includes(i)) {
      resultado += nombre[i] + ' ';
    } else {
      resultado += '_ ';
    }
  }

  return (
    <View>
      <Text style={styles.text}>{resultado}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  text: { color: '#435a4e', textAlign: 'center', fontFamily: 'Georgia', fontSize: 16, fontWeight: '700', letterSpacing: 2, paddingVertical: 10 },
});