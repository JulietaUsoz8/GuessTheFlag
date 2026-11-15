import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import GameContext from './UserContext';

const FLAGS_URL = 'https://countriesnow.space/api/v0.1/countries/flag/images';
const CAPITALS_URL = 'https://countriesnow.space/api/v0.1/countries/capital';

const normalize = (value = '') => value.trim().toLocaleLowerCase();

const getCapital = (country, capitals) => capitals.find((item) =>
  country.iso3 && item.iso3
    ? country.iso3 === item.iso3
    : normalize(country.name) === normalize(item.name)
);

const makeCapitalOptions = (country, capitals) => {
  const correct = getCapital(country, capitals);
  if (!correct?.capital) return [];

  const alternatives = capitals
    .filter((item) => item.capital && item.iso3 !== correct.iso3)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map((item) => item.capital);

  return [...alternatives, correct.capital].sort(() => Math.random() - 0.5);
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

    Promise.all([fetch(FLAGS_URL), fetch(CAPITALS_URL)])
      .then(async ([flagsResponse, capitalsResponse]) => {
        if (!flagsResponse.ok || !capitalsResponse.ok) {
          throw new Error('No se pudieron cargar los datos del juego.');
        }
        const [flagsJson, capitalsJson] = await Promise.all([
          flagsResponse.json(),
          capitalsResponse.json(),
        ]);
        if (flagsJson.error || capitalsJson.error) {
          throw new Error('La API no pudo devolver los países.');
        }

        if (!active) return;
        const flags = flagsJson.data.filter((country) => country.name && country.flag);
        const capitalData = capitalsJson.data.filter((country) => country.name);
        setPaises(flags);
        setCapitales(capitalData);
        setFlagRandom(flags[Math.floor(Math.random() * flags.length)] ?? null);
        setCargando(false);
      })
      .catch((error) => {
        if (!active) return;
        setErrorCarga(error.message || 'No se pudieron cargar los países.');
        setCargando(false);
      });

    AsyncStorage.getItem('jugadores')
      .then((saved) => {
        if (active && saved) setJugadores(JSON.parse(saved));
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
    if (!isRunning || modoJuego !== 'capitales' || !FlagRandom?.iso3) return undefined;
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
      ? candidates.filter((country) => country.iso3 !== FlagRandom?.iso3)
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

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}