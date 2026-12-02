import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '@/components/AppButton';
import { AppHeader } from '@/components/AppHeader';
import { Screen } from '@/components/Screen';
import { useApp } from '@/context/AppContext';
import { simulations } from '@/data/content';
import { colors } from '@/theme';

export function Simulacao() {
  const navigation = useNavigation(); const { params } = useRoute();
  const { id } = params ?? {};
  const simulation = simulations.find(item => item.id === id);
  const [seen, setSeen] = useState([]);
  const { completeSimulation } = useApp();
  if (!simulation) return <Screen><AppHeader title="Simulação" back /><Text style={styles.title}>Simulação não encontrada</Text><AppButton title="Voltar" onPress={() => navigation.navigate('Simulacoes')} style={styles.finish} /></Screen>;
  const done = seen.length === simulation.items.length;
  function toggle(index) { setSeen(current => current.includes(index) ? current : [...current, index]); }
  function finish() { completeSimulation(simulation.id); navigation.navigate('MainTabs', { screen: 'Progresso' }); }
  return <Screen><AppHeader title="Simulação" back /><Text style={styles.kicker}>DADOS TOTALMENTE FICTÍCIOS</Text><Text style={styles.title}>{simulation.title}</Text><Text style={styles.description}>{simulation.description}</Text><Text style={styles.instruction}>Toque em cada sinal para entender:</Text>{simulation.items.map((item, index) => {
    const open = seen.includes(index);
    return <Pressable key={item.label} accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={() => toggle(index)} style={[styles.item, open && styles.itemOpen]}><View style={styles.itemTitle}><Ionicons name={open ? 'checkmark-circle' : 'search'} size={21} color={open ? colors.green : colors.primary} /><Text style={styles.itemLabel}>{item.label}</Text></View>{open && <Text style={styles.explanation}>{item.explanation}</Text>}</Pressable>;
  })}<Text style={styles.status}>{seen.length} de {simulation.items.length} sinais explorados</Text><AppButton title="Concluir simulação" disabled={!done} onPress={finish} style={styles.finish} /></Screen>;
}

const styles = StyleSheet.create({ kicker: { color: colors.primary, fontSize: 11, letterSpacing: 1.4, fontWeight: '900' }, title: { color: colors.ink, fontSize: 29, fontWeight: '900', marginTop: 8 }, description: { color: colors.muted, fontSize: 16, lineHeight: 24, marginTop: 9 }, instruction: { color: colors.ink, fontWeight: '800', marginTop: 25, marginBottom: 12 }, item: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: 14, padding: 16, marginBottom: 11 }, itemOpen: { borderColor: '#8ED4B8', backgroundColor: colors.greenPale }, itemTitle: { flexDirection: 'row', alignItems: 'center', gap: 10 }, itemLabel: { flex: 1, color: colors.ink, fontWeight: '800' }, explanation: { color: colors.body, lineHeight: 22, marginTop: 11, paddingLeft: 31 }, status: { color: colors.muted, textAlign: 'center', marginTop: 6 }, finish: { marginTop: 17, marginBottom: 12 } });
