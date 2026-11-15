
import { useContext } from 'react';
import UserContext from './UserContext';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SvgUri } from 'react-native-svg';

export default function Flag() {
  const { FlagRandom } = useContext(UserContext);
  if (!FlagRandom?.flag) return <Text style={styles.loading}>Buscando una bandera…</Text>;

  return (
    <View style={styles.frame}>
      <View style={styles.innerFrame}>
        {FlagRandom.flag.toLowerCase().includes('.svg') ? (
          <SvgUri uri={FlagRandom.flag} width="100%" height="100%" />
        ) : (
          <Image source={{ uri: FlagRandom.flag }} style={styles.image} resizeMode="contain" />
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
  caption: { color: '#857653', fontSize: 8, fontWeight: '800', letterSpacing: 1.1, marginTop: 8 },
  loading: { color: '#425c52', textAlign: 'center', padding: 24, fontFamily: 'Georgia' },
});