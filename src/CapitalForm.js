import { useContext } from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import UserContext from './UserContext';

export default function CapitalForm() {
  const {
    capitales4,
    guess,
    FlagRandom,
    generarPista,
    nextCountry,
  } = useContext(UserContext);

  return (
    <View style={styles.container}>
      <Text style={styles.prompt}>¿Cuál es la capital del país de esta bandera?</Text>
      <View style={styles.options}>
        {capitales4.map((capital) => (
          <Pressable
            key={capital}
            onPress={() => guess(capital)}
            style={styles.option}
            accessibilityRole="button"
          >
            <Text style={styles.optionText}>{capital}</Text>
          </Pressable>
        ))}
      </View>
      {!capitales4.length && FlagRandom ? <Text style={styles.loading}>Preparando opciones…</Text> : null}
      <View style={styles.actions}>
        <Pressable onPress={generarPista} style={styles.hintButton} accessibilityRole="button">
          <Text style={styles.hintText}>⌕  ELIMINAR OPCIÓN · −2S</Text>
        </Pressable>
        <Pressable onPress={nextCountry} style={styles.passButton} accessibilityRole="button">
          <Text style={styles.passText}>PASAR</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%' },
  prompt: { color: '#40574d', textAlign: 'center', fontFamily: 'Georgia', fontSize: 16, marginBottom: 12 },
  options: { gap: 8 },
  option: { minHeight: 44, borderWidth: 1, borderColor: '#a8956c', backgroundColor: '#e5d6b3', justifyContent: 'center', paddingHorizontal: 14 },
  optionText: { color: '#30463f', fontFamily: 'Georgia', fontSize: 15 },
  loading: { color: '#69715c', textAlign: 'center', padding: 14, fontFamily: 'Georgia' },
  actions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  hintButton: { backgroundColor: '#426157', minHeight: 42, justifyContent: 'center', paddingHorizontal: 12 },
  hintText: { color: '#f1e4c4', fontSize: 9, fontWeight: '900', letterSpacing: 0.4 },
  passButton: { padding: 12 },
  passText: { color: '#68715c', fontSize: 9, fontWeight: '800', letterSpacing: 1 },
});