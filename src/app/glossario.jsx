import { StyleSheet, Text, View } from 'react-native';
import { AppHeader } from '@/components/AppHeader';
import { Screen } from '@/components/Screen';
import { glossary } from '@/data/content';
import { colors } from '@/theme';

export default function GlossaryScreen() {
  return <Screen><AppHeader title="Glossário" back /><Text style={styles.kicker}>CONSULTA RÁPIDA</Text><Text style={styles.title}>Glossário digital</Text><Text style={styles.description}>Entenda palavras comuns de segurança na internet.</Text>{glossary.map(item => <View key={item.term} style={styles.card}><Text style={styles.term}>{item.term}</Text><Text style={styles.definition}>{item.definition}</Text></View>)}</Screen>;
}

const styles = StyleSheet.create({ kicker: { color: colors.primary, fontSize: 11, letterSpacing: 1.5, fontWeight: '900' }, title: { color: colors.ink, fontSize: 30, fontWeight: '900', marginTop: 8 }, description: { color: colors.muted, fontSize: 16, marginTop: 8, marginBottom: 22 }, card: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: 14, padding: 18, marginBottom: 12 }, term: { color: colors.ink, fontSize: 17, fontWeight: '900' }, definition: { color: colors.body, lineHeight: 23, marginTop: 7 } });
