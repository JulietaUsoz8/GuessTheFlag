
import { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import UserContext from './UserContext';

export default function LeaderBoard() {
  const { jugadores } = useContext(UserContext);
  const ranking = [...jugadores].sort((a, b) => b.puntos - a.puntos).slice(0, 5);

  return (
    <View style={styles.board}>
      <View style={styles.headingRow}>
        <Text style={styles.title}>DIARIO DE EXPLORADORES</Text>
        <Text style={styles.caption}>MEJORES RUTAS</Text>
      </View>
      {ranking.length ? ranking.map((item, index) => (
        <View key={item.jugador} style={styles.playerRow}>
          <Text style={styles.rank}>{String(index + 1).padStart(2, '0')}</Text>
          <Text style={styles.name}>{item.jugador}</Text>
          <Text style={styles.score}>{item.puntos} pts</Text>
        </View>
      )) : (
        <Text style={styles.empty}>Aún no hay expediciones registradas.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  board: { marginTop: 18, borderTopWidth: 1, borderColor: '#a8956c', paddingTop: 12 },
  headingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 7 },
  title: { color: '#3e5b51', fontSize: 10, fontWeight: '900', letterSpacing: 1.1 },
  caption: { color: '#9b5b40', fontSize: 8, fontWeight: '800', letterSpacing: 0.8 },
  playerRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#bca984' },
  rank: { width: 34, color: '#ad503a', fontFamily: 'Georgia', fontSize: 16, fontWeight: '700' },
  name: { flex: 1, color: '#344a40', fontFamily: 'Georgia', fontSize: 14 },
  score: { color: '#526454', fontSize: 11, fontWeight: '800' },
  empty: { color: '#796f56', fontFamily: 'Georgia', fontSize: 13, paddingVertical: 8 },
});