import { useContext } from 'react';
import UserContext from './UserContext';
import { useForm, Controller } from 'react-hook-form';
import { StyleSheet, Text, View, TextInput, Pressable } from 'react-native';

export default function GuessForm() {
  const datos = useContext(UserContext);
  const { control, handleSubmit, reset } = useForm({ defaultValues: { respuesta: '' } });

  const enviarRespuesta = (data) => {
    datos.guess(data.respuesta);
    reset({ respuesta: '' });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.prompt}>¿A qué país pertenece esta bandera?</Text>
      <Controller
        control={control}
        name="respuesta"
        rules={{ required: 'Escribí el nombre de un país' }}
        render={({ field, fieldState }) => (
          <View style={styles.inputArea}>
            <TextInput style={styles.input}
              placeholder="Nombre del país"
              placeholderTextColor="#8b846f"
              value={field.value ?? ''}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              onSubmitEditing={handleSubmit(enviarRespuesta)}
              returnKeyType="send"
              autoCapitalize="words"
            />
            {fieldState.error && (
              <Text style={styles.error}>{fieldState.error.message}</Text>
            )}
          </View>
        )}
      />
      <View style={styles.actions}>
        <Pressable onPress={datos.generarPista} style={styles.secondaryButton} accessibilityRole="button">
          <Text style={styles.secondaryText}>⌕  PEDIR PISTA · −2S</Text>
        </Pressable>
        <Pressable onPress={handleSubmit(enviarRespuesta)} style={styles.primaryButton} accessibilityRole="button">
          <Text style={styles.primaryText}>COMPROBAR  →</Text>
        </Pressable>
      </View>
      <Pressable onPress={datos.nextCountry} style={styles.passButton} accessibilityRole="button">
        <Text style={styles.passText}>PASAR A OTRO PAÍS</Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { width: '100%' },
  prompt: { color: '#40574d', textAlign: 'center', fontFamily: 'Georgia', fontSize: 16, marginBottom: 10 },
  inputArea: { width: '100%' },
  input: { backgroundColor: '#f6eed9', borderColor: '#b7a57f', borderWidth: 1, minHeight: 48, paddingHorizontal: 13, color: '#263d39', fontFamily: 'Georgia', fontSize: 16 },
  error: { color: '#a23e31', fontSize: 11, marginTop: 5 },
  actions: { flexDirection: 'row', gap: 9, marginTop: 10 },
  secondaryButton: { flex: 1, minHeight: 44, backgroundColor: '#426157', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  secondaryText: { color: '#f1e4c4', fontSize: 9, fontWeight: '900', letterSpacing: 0.4 },
  primaryButton: { flex: 1, minHeight: 44, backgroundColor: '#b64c38', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  primaryText: { color: '#fff0d4', fontSize: 10, fontWeight: '900', letterSpacing: 0.7 },
  passButton: { alignSelf: 'center', padding: 12, marginTop: 3 },
  passText: { color: '#68715c', fontSize: 9, fontWeight: '800', letterSpacing: 1 },
});