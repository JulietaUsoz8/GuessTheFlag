
import { useContext, useEffect, useState } from 'react';
import GameContext from './UserContext';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function Flag() {
  const { FlagRandom } = useContext(GameContext);
  const [useFallback, setUseFallback] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    setUseFallback(false);
    setLoadFailed(false);
  }, [FlagRandom?.flag]);

  if (!FlagRandom?.flag) return <Text style={styles.loading}>Buscando una bandera…</Text>;

  const fallbackUri = FlagRandom.iso2
    ? `https://flagcdn.com/w320/${FlagRandom.iso2.toLowerCase()}.png`
    : null;
  const uri = useFallback && fallbackUri ? fallbackUri : FlagRandom.flag;

  const handleImageError = () => {
    if (!useFallback && fallbackUri && fallbackUri !== FlagRandom.flag) {
      setUseFallback(true);
      return;
    }
    setLoadFailed(true);
  };

  return (
    <View style={styles.frame}>
      <View style={styles.innerFrame}>
        {loadFailed ? (
          <Text style={styles.imageError}>No se pudo cargar esta bandera</Text>
        ) : (
          <Image
            source={{ uri }}
            style={styles.image}
            resizeMode="contain"
            onError={handleImageError}
          />
        )}
      </View>
      <Text style={styles.caption}>MUESTRA CARTOGRÁFICA · {FlagRandom.iso2 || 'XX'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { alignSelf: 'center', width: '100%', maxWidth: 360, alignItems: 'center', marginBottom: 12 },
  innerFrame: { width: '100%', height: 174, borderWidth: 5, borderColor: '#f5ecd4', backgroundColor: '#fffdf5', padding: 7, shadowColor: '#44382b', shadowOpacity: 0.15, shadowRadius: 5, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  image: { width: '100%', height: '100%' },
  imageError: { color: '#7d513e', fontFamily: 'Georgia', fontSize: 13, textAlign: 'center', textAlignVertical: 'center', flex: 1 },
  caption: { color: '#857653', fontSize: 8, fontWeight: '800', letterSpacing: 0, marginTop: 8 },
  loading: { color: '#425c52', textAlign: 'center', padding: 24, fontFamily: 'Georgia' },
});