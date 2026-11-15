import { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import UserContext from './UserContext';

export default function Timer() {
  const { secondsLeft } = useContext(UserContext);
  return (
    <View style={styles.stat}>
      <Text style={styles.label}>TIEMPO DE RUTA</Text>
      <View style={styles.valueRow}>
        <Text style={[styles.value, secondsLeft <= 5 && styles.urgent]}>{String(secondsLeft).padStart(2, '0')}</Text>
        <Text style={styles.unit}> seg</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stat: { flex: 1, minHeight: 66, borderTopWidth: 2, borderTopColor: '#446b62', backgroundColor: '#eee1c1', paddingHorizontal: 14, paddingVertical: 9 },
  label: { color: '#7d704f', fontSize: 9, fontWeight: '900', letterSpacing: 1.1 },
  valueRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 1 },
  value: { color: '#30473f', fontFamily: 'Georgia', fontSize: 26, fontWeight: '700' },
  urgent: { color: '#b64c38' },
  unit: { color: '#446b62', fontSize: 11, fontWeight: '800' },
});