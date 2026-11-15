import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Svg, Circle, Path } from 'react-native-svg';
import GameProvider from './src/GameProvider';
import UserContext from './src/UserContext';
import { useContext } from 'react';
import JugadorLog from './src/JugadorLog';
import Flag from './src/Flag';
import GuessForm from './src/GuessForm';
import CapitalForm from './src/CapitalForm';
import ScoreBoard from './src/ScoreBoard';
import Timer from './src/Timer';
import LeaderBoard from './src/LeaderBoard';
import PistaNombre from './src/PistaNombre';

function AdventureScreen() {
  const { enviado, modoJuego, jugador, cargando, errorCarga, returnToMenu } = useContext(UserContext);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.page}>
          <View style={styles.topline}>
            <Text style={styles.edition}>ATLAS DE RUTAS · VOL. 01</Text>
            <Text style={styles.statusMark}>● EN EXPEDICIÓN</Text>
          </View>

          <View style={styles.hero}>
            <View style={styles.heroCopy}>
              <Text style={styles.eyebrow}>CUADERNO DEL EXPLORADOR</Text>
              <Text style={styles.title}>La ruta{ '\n' }de las banderas</Text>
              <Text style={styles.subtitle}>
                {enviado ? `Explorador/a: ${jugador}` : 'Un viaje por países, mapas y capitales.'}
              </Text>
            </View>
            <Svg width={108} height={108} viewBox="0 0 108 108" style={styles.compass}>
              <Circle cx="54" cy="54" r="47" fill="none" stroke="#446b62" strokeWidth="1.5" />
              <Circle cx="54" cy="54" r="34" fill="none" stroke="#a87645" strokeWidth="1" />
              <Path d="M54 12 61 48 94 54 61 60 54 96 47 60 14 54 47 48Z" fill="#b84b38" />
              <Circle cx="54" cy="54" r="5" fill="#f0e2bd" />
              <Path d="M54 4v9M54 95v9M4 54h9M95 54h9" stroke="#344d47" strokeWidth="2" />
            </Svg>
          </View>

          <View style={styles.routeMap}>
            <Svg width="100%" height="100%" viewBox="0 0 700 100" preserveAspectRatio="none">
              <Path d="M-10 69 C 80 7, 130 102, 213 49 S 350 17, 418 63 S 560 101, 710 27" fill="none" stroke="#b4834f" strokeWidth="2" strokeDasharray="5 8" />
              <Circle cx="100" cy="48" r="7" fill="#b84b38" />
              <Circle cx="350" cy="35" r="6" fill="#446b62" />
              <Circle cx="600" cy="67" r="7" fill="#b84b38" />
            </Svg>
            <View style={styles.mapLabels}>
              <Text style={styles.mapLabel}>SALIDA</Text>
              <Text style={styles.mapLabel}>NUEVO DESTINO</Text>
              <Text style={styles.mapLabel}>TESORO</Text>
            </View>
          </View>

          {!enviado ? (
            <JugadorLog />
          ) : (
            <>
              <View style={styles.statsRow}>
                <ScoreBoard />
                <Timer />
              </View>
              <View style={styles.gamePanel}>
                <View style={styles.panelHeading}>
                  <Text style={styles.panelKicker}>{modoJuego === 'banderas' ? 'PUNTO DE CONTROL' : 'DESAFÍO DE CAPITAL'}</Text>
                  <Text style={styles.panelCount}>RONDA ACTIVA</Text>
                </View>
                {cargando ? (
                  <Text style={styles.feedback}>Preparando el atlas…</Text>
                ) : errorCarga ? (
                  <Text style={styles.feedback}>{errorCarga}</Text>
                ) : (
                  <>
                    <Flag />
                    {modoJuego === 'banderas' ? <PistaNombre /> : null}
                    {modoJuego === 'banderas' ? <GuessForm /> : <CapitalForm />}
                  </>
                )}
              </View>
              <View style={styles.footerRow}>
                <Pressable onPress={returnToMenu} style={styles.backButton} accessibilityRole="button">
                  <Text style={styles.backButtonText}>←  VOLVER AL CAMPAMENTO</Text>
                </Pressable>
                <Text style={styles.playerTag}>JUGADOR · {jugador.toLocaleUpperCase()}</Text>
              </View>
              <LeaderBoard />
            </>
          )}
          <Text style={styles.footerNote}>MAPAS, MARES Y FRONTERAS · EDICIÓN DE CAMPO</Text>
        </View>
      </ScrollView>
    </View>
  );
}

export default function App() {
  return (
    <GameProvider>
      <AdventureScreen />
    </GameProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#d8c69d' },
  scrollContent: { flexGrow: 1, alignItems: 'center' },
  page: { width: '100%', maxWidth: 820, paddingHorizontal: 24, paddingTop: 24, paddingBottom: 30 },
  topline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderColor: '#a69068', paddingBottom: 10 },
  edition: { color: '#49655c', fontSize: 11, fontWeight: '800', letterSpacing: 1.4 },
  statusMark: { color: '#a34d38', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  hero: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 22, paddingBottom: 14 },
  heroCopy: { flex: 1 },
  eyebrow: { color: '#a24e38', fontSize: 10, fontWeight: '800', letterSpacing: 1.5 },
  title: { color: '#263d39', fontFamily: 'Georgia', fontSize: 36, lineHeight: 39, fontWeight: '700', marginTop: 7 },
  subtitle: { color: '#586455', fontFamily: 'Georgia', fontSize: 14, marginTop: 9 },
  compass: { marginLeft: 8 },
  routeMap: { height: 100, borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#b5a27c', marginBottom: 18, overflow: 'hidden' },
  mapLabels: { position: 'absolute', top: 72, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 8 },
  mapLabel: { color: '#62705e', fontSize: 8, fontWeight: '800', letterSpacing: 1.2 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, marginBottom: 14 },
  gamePanel: { backgroundColor: '#eee1c1', borderWidth: 1, borderColor: '#b49d72', padding: 18, shadowColor: '#44382b', shadowOpacity: 0.12, shadowRadius: 9, shadowOffset: { width: 0, height: 5 }, elevation: 3 },
  panelHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderColor: '#c4b38f', paddingBottom: 11, marginBottom: 14 },
  panelKicker: { color: '#3e5b51', fontSize: 11, fontWeight: '900', letterSpacing: 1.2 },
  panelCount: { color: '#9b5b40', fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  feedback: { color: '#3d5148', textAlign: 'center', paddingVertical: 28, fontFamily: 'Georgia', fontSize: 17 },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, flexWrap: 'wrap', gap: 12 },
  backButton: { backgroundColor: '#37584f', paddingHorizontal: 15, paddingVertical: 12 },
  backButtonText: { color: '#f1e5c7', fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
  playerTag: { color: '#576251', fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
  footerNote: { color: '#88795b', textAlign: 'center', fontSize: 8, fontWeight: '800', letterSpacing: 1.6, marginTop: 24 },
});
