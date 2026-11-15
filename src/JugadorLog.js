
import { Text, View, Pressable, TextInput, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useContext } from 'react';
import GameContext from './UserContext';

export default function JugadorLog() {
  const { modoJuego, setModoJuego, startGame, cargando, errorCarga, retryLoad } = useContext(GameContext);
  const { control, handleSubmit } = useForm({
    defaultValues: { nombre: '' }
  });

  const entrar = (data) => startGame(data.nombre);

  return (
    <View style={styles.contenedor}>
      <Text style={styles.heading}>ELIGE TU MISIÓN</Text>
      <Text style={styles.description}>Anotá tu nombre y seleccioná una ruta para comenzar.</Text>
      <Controller
        control={control}
        name="nombre"
        rules={{
          required: 'Ingresá tu nombre',
          validate: (value) => value.trim().length >= 2 || 'Usá al menos 2 caracteres'
        }}
        render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
          <View style={styles.entradaContenedor}>
            <Text style={styles.label}>NOMBRE DEL EXPLORADOR</Text>
            <View style={[styles.inputFrame, error && styles.inputError]}>
              <TextInput
                style={styles.input}
                placeholder="Tu nombre"
                placeholderTextColor="#8b846f"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                returnKeyType="go"
                onSubmitEditing={handleSubmit(entrar)}
              />
            </View>
            {error && <Text style={styles.error}>{error.message}</Text>}
          </View>
        )}
      />
      <View style={styles.modes}>
        <Pressable
          onPress={() => setModoJuego('banderas')}
          style={[styles.modeButton, modoJuego === 'banderas' && styles.modeSelected]}
          accessibilityRole="button"
          accessibilityState={{ selected: modoJuego === 'banderas' }}
        >
          <Text style={[styles.modeTitle, modoJuego === 'banderas' && styles.modeTitleSelected]}>01 · BANDERAS</Text>
          <Text style={[styles.modeDetail, modoJuego === 'banderas' && styles.modeDetailSelected]}>Descubre el país</Text>
        </Pressable>
        <Pressable
          onPress={() => setModoJuego('capitales')}
          style={[styles.modeButton, modoJuego === 'capitales' && styles.modeSelected]}
          accessibilityRole="button"
          accessibilityState={{ selected: modoJuego === 'capitales' }}
        >
          <Text style={[styles.modeTitle, modoJuego === 'capitales' && styles.modeTitleSelected]}>02 · CAPITALES</Text>
          <Text style={[styles.modeDetail, modoJuego === 'capitales' && styles.modeDetailSelected]}>Ubica la ciudad</Text>
        </Pressable>
      </View>
      {errorCarga ? (
        <View style={styles.loadError}>
          <Text style={styles.error}>{errorCarga}</Text>
          <Pressable onPress={retryLoad} style={styles.retryButton} accessibilityRole="button">
            <Text style={styles.retryText}>REINTENTAR CARGA</Text>
          </Pressable>
        </View>
      ) : null}
      <Pressable
        style={[styles.startButton, (cargando || Boolean(errorCarga)) && styles.startDisabled]}
        onPress={handleSubmit(entrar)}
        disabled={cargando || Boolean(errorCarga)}
        accessibilityRole="button"
      >
        <Text style={styles.startText}>{cargando ? 'CARGANDO EL ATLAS…' : 'INICIAR EXPEDICIÓN  →'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: '#eee1c1',
    borderWidth: 1,
    borderColor: '#b49d72',
    padding: 20,
  },
  heading: { color: '#37584f', fontFamily: 'Georgia', fontSize: 20, fontWeight: '700' },
  description: { color: '#71694f', fontFamily: 'Georgia', fontSize: 13, marginTop: 5, marginBottom: 18 },
  entradaContenedor: {
    width: '100%',
  },
  label: { color: '#746c53', fontSize: 9, fontWeight: '900', letterSpacing: 0, marginBottom: 7 },
  inputFrame: { borderWidth: 1, borderColor: '#b9a77f', backgroundColor: '#f5ebd2', minHeight: 48, justifyContent: 'center', paddingHorizontal: 13 },
  inputError: { borderColor: '#aa4636' },
  input: { color: '#283e38', fontFamily: 'Georgia', fontSize: 16, paddingVertical: 11 },
  modes: { flexDirection: 'row', gap: 9, marginTop: 18 },
  modeButton: { flex: 1, minHeight: 72, borderWidth: 1, borderColor: '#b9a77f', padding: 11, justifyContent: 'center', backgroundColor: '#e5d6b3' },
  modeSelected: { backgroundColor: '#3e5e53', borderColor: '#3e5e53' },
  modeTitle: { color: '#435b4e', fontSize: 10, fontWeight: '900', letterSpacing: 0 },
  modeTitleSelected: { color: '#f0e2bd' },
  modeDetail: { color: '#746c53', fontFamily: 'Georgia', fontSize: 12, marginTop: 5 },
  modeDetailSelected: { color: '#d8c99f' },
  startButton: { backgroundColor: '#b64c38', minHeight: 48, alignItems: 'center', justifyContent: 'center', marginTop: 14, paddingHorizontal: 12 },
  startDisabled: { opacity: 0.65 },
  startText: { color: '#fff0d4', fontSize: 11, fontWeight: '900', letterSpacing: 0 },
  error: { color: '#a23e31', fontSize: 12, marginTop: 8 },
  loadError: { width: '100%', alignItems: 'center' },
  retryButton: { paddingVertical: 9, paddingHorizontal: 12 },
  retryText: { color: '#426157', fontSize: 10, fontWeight: '900', letterSpacing: 0 },
});
