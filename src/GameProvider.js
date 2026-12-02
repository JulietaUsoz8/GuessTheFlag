import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import GameContext from './UserContext';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Svg, Circle, Path } from 'react-native-svg';
import { useContext } from 'react';
import JugadorLog from './JugadorLog';
import Flag from './Flag';
import GuessForm from './GuessForm';
import CapitalForm from './CapitalForm';
import ScoreBoard from './ScoreBoard';
import Timer from './Timer';
import LeaderBoard from './LeaderBoard';
import PistaNombre from './PistaNombre';

const FLAGS_URL = 'https://countriesnow.space/api/v0.1/countries/flag/images';
const CAPITALS_URL = 'https://countriesnow.space/api/v0.1/countries/capital';



const normalize = (value = '') => value.trim().toLocaleLowerCase();

const getCapital = (country, capitals) =>
  capitals.find((item) =>
    normalize(country.name) === normalize(item.name)
  );

const makeCapitalOptions = (country, capitals) => {
  const correct = getCapital(country, capitals);
  if (!correct?.capital) return [];

  const alternatives = capitals
    .filter((item) =>
      item.capital && normalize(item.name) !== normalize(country.name)
    )
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map((item) => item.capital);

  return [...alternatives, correct.capital]
    .sort(() => Math.random() - 0.5);
};

export default function GameProvider({ children }) {
  const [modoJuego, setModoJuego] = useState('banderas');
  const [paises, setPaises] = useState([]);
  const [capitales, setCapitales] = useState([]);
  const [FlagRandom, setFlagRandom] = useState(null);
  const [capitales4, setCapitales4] = useState([]);
  const [puntos, setPuntos] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(15);
  const [jugador, setJugador] = useState('');
  const [jugadores, setJugadores] = useState([]);
  const [letrasReveladas, setLetrasReveladas] = useState([]);
  const [enviado, setEnviado] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState('');
  const [intentosCarga, setIntentosCarga] = useState(0);

  
useEffect(() => {
  let active = true;

  const cargarDatos = async () => {
    try {
      const flagsResponse = await fetch(FLAGS_URL);

      if (!flagsResponse.ok) {
        throw new Error('No se pudieron cargar las banderas.');
      }

      const flagsJson = await flagsResponse.json();

      const capitalsResponse = await fetch(CAPITALS_URL);

      if (!capitalsResponse.ok) {
        throw new Error('No se pudieron cargar las capitales.');
      }

      const capitalsJson = await capitalsResponse.json();

      if (flagsJson.error || capitalsJson.error) {
        throw new Error('La API no pudo devolver los países.');
      }

      if (!active) return;

      const flags = flagsJson.data.filter(
        (country) => country.name && country.flag
      );

      const capitalData = capitalsJson.data.filter(
        (country) => country.name
      );

      setPaises(flags);
      setCapitales(capitalData);
      setFlagRandom(
        flags[Math.floor(Math.random() * flags.length)] ?? null
      );

      setCargando(false);

    } catch (error) {
      if (!active) return;

      setErrorCarga(error.message || 'No se pudieron cargar los países.');
      setCargando(false);
    }
  };

  cargarDatos();

  AsyncStorage.getItem('jugadores')
    .then((saved) => {
      if (active && saved) {
        setJugadores(JSON.parse(saved));
      }
    })
    .catch(() => {});

  return () => {
    active = false;
  };

}, [intentosCarga]);

  useEffect(() => {
    if (!isRunning) return undefined;
    const interval = setInterval(() => {
      setSecondsLeft((current) => Math.max(0, current - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  useEffect(() => {
    if (!isRunning || modoJuego !== 'capitales' || !normalize(FlagRandom?.name)) return undefined;
    const correct = getCapital(FlagRandom, capitales)?.capital;
    let elapsed = 0;
    const interval = setInterval(() => {
      elapsed += 1;
      if (elapsed % 5 === 0) {
        setCapitales4((current) => {
          const incorrect = current.filter((option) => option !== correct);
          if (incorrect.length === 0) return current;
          const eliminated = incorrect[Math.floor(Math.random() * incorrect.length)];
          return current.filter((option) => option !== eliminated);
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [FlagRandom, capitales, isRunning, modoJuego]);

  useEffect(() => {
    if (!isRunning || secondsLeft !== 0) return;
    setPuntos((current) => current - 1);
    nextCountry();
  }, [secondsLeft, isRunning]);

  useEffect(() => {
    if (enviado && jugador.trim()) savePlayerScore(puntos, jugador);
  }, [puntos, enviado, jugador]);

  const savePlayerScore = async (score, playerName) => {
    if (!playerName.trim()) return;
    try {
      const saved = await AsyncStorage.getItem('jugadores');
      const currentPlayers = saved ? JSON.parse(saved) : [];
      const existing = currentPlayers.find(
        (item) => normalize(item.jugador) === normalize(playerName)
      );
      const updated = existing
        ? currentPlayers.map((item) => item === existing
          ? { ...item, jugador: playerName.trim(), puntos: Math.max(item.puntos, score) }
          : item)
        : [...currentPlayers, { jugador: playerName.trim(), puntos: score }];
      await AsyncStorage.setItem('jugadores', JSON.stringify(updated));
      setJugadores(updated);
    } catch (error) {
      console.error('No se pudo guardar el ranking:', error);
    }
  };


  const nextCountry = () => {
    const candidates = modoJuego === 'capitales'
      ? paises.filter((country) => getCapital(country, capitales)?.capital)
      : paises;
    if (!candidates.length) return;
    const choices = candidates.length > 1
      ? candidates.filter((country) => normalize(country.name) !== normalize(FlagRandom?.name))
      : candidates;
    const next = choices[Math.floor(Math.random() * choices.length)];
    setFlagRandom(next);
    setCapitales4(makeCapitalOptions(next, capitales));
    setLetrasReveladas([]);
    setSecondsLeft(15);
  };

  const startGame = (name) => {
    const trimmedName = name.trim();
    if (!trimmedName || cargando || !paises.length) return;
    setJugador(trimmedName);
    setPuntos(0);
    setSecondsLeft(15);
    if (!FlagRandom || (modoJuego === 'capitales' && !getCapital(FlagRandom, capitales)?.capital)) {
      nextCountry();
    } else {
      setCapitales4(makeCapitalOptions(FlagRandom, capitales));
    }
    setEnviado(true);
    setIsRunning(true);
  };

  const guess = (answer) => {
    if (!FlagRandom || typeof answer !== 'string') return false;
    const correctAnswer = modoJuego === 'capitales'
      ? getCapital(FlagRandom, capitales)?.capital
      : FlagRandom.name;
    if (normalize(answer) !== normalize(correctAnswer)) {
      setPuntos((current) => current - 1);
      return false;
    }
    setPuntos((current) => current + 10 + Math.max(0, secondsLeft));
    nextCountry();
    return true;
  };

  const generarPista = () => {
    if (secondsLeft <= 0) return;
    setSecondsLeft((current) => Math.max(0, current - 2));
    if (modoJuego === 'capitales') {
      const correct = getCapital(FlagRandom, capitales)?.capital;
      setCapitales4((current) => {
        const incorrect = current.filter((option) => option !== correct);
        if (!incorrect.length) return current;
        const eliminated = incorrect[Math.floor(Math.random() * incorrect.length)];
        return current.filter((option) => option !== eliminated);
      });
      return;
    }

    const available = [...FlagRandom.name]
      .map((letter, index) => ({ letter, index }))
      .filter(({ letter, index }) => letter !== ' ' && !letrasReveladas.includes(index));
    if (!available.length) return;
    const hint = available[Math.floor(Math.random() * available.length)];
    setLetrasReveladas((current) => [...current, hint.index]);
  };

  const returnToMenu = async () => {
    await savePlayerScore(puntos, jugador);
    setIsRunning(false);
    setEnviado(false);
  };

  const retryLoad = () => {
    setErrorCarga('');
    setCargando(true);
    setIntentosCarga((current) => current + 1);
  };

  const value = {
    modoJuego,
    setModoJuego,
    paises,
    capitales,
    FlagRandom,
    puntos,
    secondsLeft,
    capitales4,
    jugadores,
    jugador,
    letrasReveladas,
    enviado,
    isRunning,
    cargando,
    errorCarga,
    retryLoad,
    startGame,
    guess,
    nextCountry,
    generarPista,
    returnToMenu,
  };


return (
  <GameContext.Provider value={value}>
    <AdventureScreen />
  </GameContext.Provider>
);
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#d8c69d' },
  scrollContent: { flexGrow: 1, alignItems: 'center' },
  page: { width: '100%', maxWidth: 820, paddingHorizontal: 24, paddingTop: 24, paddingBottom: 30 },
  topline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderColor: '#a69068', paddingBottom: 10 },
  edition: { color: '#49655c', fontSize: 11, fontWeight: '800', letterSpacing: 0 },
  statusMark: { color: '#a34d38', fontSize: 10, fontWeight: '800', letterSpacing: 0 },
  hero: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 22, paddingBottom: 14 },
  heroCopy: { flex: 1 },
  eyebrow: { color: '#a24e38', fontSize: 10, fontWeight: '800', letterSpacing: 0 },
  title: { color: '#263d39', fontFamily: 'Georgia', fontSize: 36, lineHeight: 39, fontWeight: '700', marginTop: 7 },
  subtitle: { color: '#586455', fontFamily: 'Georgia', fontSize: 14, marginTop: 9 },
  compass: { marginLeft: 8 },
  routeMap: { height: 100, borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#b5a27c', marginBottom: 18, overflow: 'hidden' },
  mapLabels: { position: 'absolute', top: 72, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 8 },
  mapLabel: { color: '#62705e', fontSize: 8, fontWeight: '800', letterSpacing: 0 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, marginBottom: 14 },
  gamePanel: { backgroundColor: '#eee1c1', borderWidth: 1, borderColor: '#b49d72', padding: 18, shadowColor: '#44382b', shadowOpacity: 0.12, shadowRadius: 9, shadowOffset: { width: 0, height: 5 }, elevation: 3 },
  panelHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderColor: '#c4b38f', paddingBottom: 11, marginBottom: 14 },
  panelKicker: { color: '#3e5b51', fontSize: 11, fontWeight: '900', letterSpacing: 0 },
  panelCount: { color: '#9b5b40', fontSize: 9, fontWeight: '800', letterSpacing: 0 },
  feedback: { color: '#3d5148', textAlign: 'center', paddingVertical: 28, fontFamily: 'Georgia', fontSize: 17 },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, flexWrap: 'wrap', gap: 12 },
  backButton: { backgroundColor: '#37584f', paddingHorizontal: 15, paddingVertical: 12 },
  backButtonText: { color: '#f1e5c7', fontSize: 10, fontWeight: '800', letterSpacing: 0 },
  playerTag: { color: '#576251', fontSize: 10, fontWeight: '800', letterSpacing: 0 },
  footerNote: { color: '#88795b', textAlign: 'center', fontSize: 8, fontWeight: '800', letterSpacing: 0, marginTop: 24 },
});

function AdventureScreen() {
  const { enviado, modoJuego, jugador, cargando, errorCarga, returnToMenu } = useContext(GameContext);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
<ScrollView
  contentContainerStyle={styles.scrollContent}
  keyboardShouldPersistTaps="handled"
  keyboardDismissMode="on-drag"
>        <View style={styles.page}>
          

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
