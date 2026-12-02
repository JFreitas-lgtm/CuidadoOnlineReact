import { StyleSheet, Text, View } from 'react-native';
import { AppHeader } from '@/components/AppHeader';
import { BottomNav } from '@/components/BottomNav';
import { RouteCard } from '@/components/RouteCard';
import { Screen } from '@/components/Screen';
import { useApp } from '@/context/AppContext';
import { simulations } from '@/data/content';
import { colors } from '@/theme';

export default function SimulationsScreen() {
  const { completedSimulations } = useApp();
  return <View style={styles.page}><Screen><AppHeader title="Simulações" back /><Text style={styles.kicker}>APRENDER NA PRÁTICA</Text><Text style={styles.title}>Simulações sem risco</Text><Text style={styles.description}>Nada será enviado ou pago. Escolha uma situação para observar.</Text>{simulations.map(item => <RouteCard key={item.id} title={item.title} description={item.description} icon={item.icon} route={`/simulacao/${item.id}`} completed={completedSimulations.includes(item.id)} />)}</Screen><BottomNav /></View>;
}

const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: colors.background }, kicker: { color: colors.primary, fontSize: 11, letterSpacing: 1.7, fontWeight: '900' }, title: { color: colors.ink, fontSize: 30, fontWeight: '900', marginTop: 8 }, description: { color: colors.muted, fontSize: 16, lineHeight: 24, marginTop: 8, marginBottom: 22 } });
