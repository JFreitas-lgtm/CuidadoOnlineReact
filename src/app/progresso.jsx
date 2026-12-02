import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { AppButton } from '@/components/AppButton';
import { AppHeader } from '@/components/AppHeader';
import { BottomNav } from '@/components/BottomNav';
import { Screen } from '@/components/Screen';
import { useApp } from '@/context/AppContext';
import { lessons, simulations } from '@/data/content';
import { colors } from '@/theme';

function Metric({ icon, value, label }) { return <View style={styles.metric}><Ionicons name={icon} size={23} color={colors.primary} /><Text style={styles.value}>{value}</Text><Text style={styles.label}>{label}</Text></View>; }

export default function ProgressScreen() {
  const { completedLessons, completedSimulations, quizScore, quizAttempts } = useApp();
  const total = lessons.length + simulations.length + quizAttempts;
  return <View style={styles.page}><Screen><AppHeader /><Text style={styles.kicker}>ÁREA PESSOAL</Text><Text style={styles.title}>Meu progresso</Text><Text style={styles.description}>{total ? 'Continue avançando no seu ritmo.' : 'Comece uma atividade para acompanhar sua jornada.'}</Text>
    <View style={styles.grid}><Metric icon="book" value={`${completedLessons.length}/${lessons.length}`} label="aulas concluídas" /><Metric icon="shield-checkmark" value={`${completedSimulations.length}/${simulations.length}`} label="simulações" /><Metric icon="trophy" value={quizScore} label={`acertos em ${quizAttempts} respostas`} /></View>
    <View style={styles.panel}><Text style={styles.panelTitle}>Próximo passo</Text><Text style={styles.panelText}>{completedLessons.length < lessons.length ? 'Conclua mais uma leitura rápida.' : completedSimulations.length < simulations.length ? 'Explore uma simulação sem risco.' : 'Pratique novamente para reforçar o aprendizado.'}</Text><AppButton title={completedLessons.length < lessons.length ? 'Continuar aprendendo' : 'Abrir simulações'} variant="secondary" onPress={() => router.push(completedLessons.length < lessons.length ? '/aprender' : '/simulacoes')} style={styles.button} /></View>
  </Screen><BottomNav /></View>;
}

const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: colors.background }, kicker: { color: colors.primary, fontSize: 11, letterSpacing: 1.7, fontWeight: '900' }, title: { color: colors.ink, fontSize: 30, fontWeight: '900', marginTop: 8 }, description: { color: colors.muted, fontSize: 16, marginTop: 8, marginBottom: 22 }, grid: { flexDirection: 'row', gap: 10 }, metric: { flex: 1, minHeight: 142, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: 16, padding: 11 }, value: { color: colors.ink, fontSize: 22, fontWeight: '900', marginTop: 10 }, label: { color: colors.muted, fontSize: 11, lineHeight: 16, textAlign: 'center', marginTop: 4 }, panel: { backgroundColor: colors.pale, borderRadius: 16, padding: 20, marginTop: 18 }, panelTitle: { color: colors.ink, fontSize: 19, fontWeight: '900' }, panelText: { color: colors.body, lineHeight: 22, marginTop: 8 }, button: { marginTop: 16 } });
