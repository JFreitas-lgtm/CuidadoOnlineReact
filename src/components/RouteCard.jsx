import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme';

export function RouteCard({ title, description, icon, screen, params, completed }) {
  const navigation = useNavigation();
  return <Pressable accessibilityRole="button" onPress={() => navigation.navigate(screen, params)} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
    <View style={styles.icon}><Ionicons name={icon} size={24} color={colors.primary} /></View>
    <View style={styles.copy}><Text style={styles.title}>{title}</Text><Text style={styles.description}>{description}</Text></View>
    {completed ? <Ionicons name="checkmark-circle" size={21} color={colors.green} /> : <Ionicons name="chevron-forward" size={21} color={colors.muted} />}
  </Pressable>;
}

const styles = StyleSheet.create({ card: { flexDirection: 'row', alignItems: 'center', gap: 13, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface, marginBottom: 12 }, pressed: { opacity: 0.8 }, icon: { width: 48, height: 48, borderRadius: 14, backgroundColor: colors.pale, alignItems: 'center', justifyContent: 'center' }, copy: { flex: 1 }, title: { color: colors.ink, fontSize: 16, fontWeight: '800' }, description: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 4 } });
