import { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import UserContext from './UserContext';

export default function ScoreBoard() {
  const { puntos } = useContext(UserContext);
  return (
    <View style={styles.stat}>
      <Text style={styles.label}>BOTÍN ACUMULADO</Text>
      <View style={styles.valueRow}>
        <Text style={styles.value}>{puntos}</Text>
        <Text style={styles.unit}> pts</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stat: { flex: 1, minHeight: 66, borderTopWidth: 2, borderTopColor: '#b64c38', backgroundColor: '#eee1c1', paddingHorizontal: 14, paddingVertical: 9 },
  label: { color: '#7d704f', fontSize: 9, fontWeight: '900', letterSpacing: 1.1 },
  valueRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 1 },
  value: { color: '#30473f', fontFamily: 'Georgia', fontSize: 26, fontWeight: '700' },
  unit: { color: '#a4513b', fontSize: 11, fontWeight: '800' },
});