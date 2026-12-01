import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Svg, Circle, Path } from 'react-native-svg';
import GameProvider from './src/GameProvider';
import GameContext from './src/UserContext';
import { useContext } from 'react';
import JugadorLog from './src/JugadorLog';
import Flag from './src/Flag';
import GuessForm from './src/GuessForm';
import CapitalForm from './src/CapitalForm';
import ScoreBoard from './src/ScoreBoard';
import Timer from './src/Timer';
import LeaderBoard from './src/LeaderBoard';
import PistaNombre from './src/PistaNombre';



export default function App() {
  return (
    <GameProvider/>
  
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
