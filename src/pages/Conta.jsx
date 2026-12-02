import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';
import { AppButton } from '@/components/AppButton';
import { AppHeader } from '@/components/AppHeader';
import { Screen } from '@/components/Screen';
import { useApp } from '@/context/AppContext';
import { colors } from '@/theme';

export function Conta() {
  const navigation = useNavigation();
  const { userName, setUserName, resetProgress } = useApp();
  function leave() { setUserName('Visitante'); navigation.reset({ index: 0, routes: [{ name: 'Login' }] }); }
  return <Screen><AppHeader title="Minha conta" back /><Text style={styles.kicker}>CONFIGURAÇÕES</Text><Text style={styles.title}>Minha conta</Text><View style={styles.profile}><View style={styles.avatar}><Text style={styles.initial}>{userName.charAt(0).toUpperCase()}</Text></View><View><Text style={styles.name}>{userName}</Text><Text style={styles.local}>Dados mantidos somente neste uso do app</Text></View></View><View style={styles.notice}><Ionicons name="cloud-offline-outline" size={24} color={colors.primary} /><Text style={styles.noticeText}>Esta versão não usa backend. Login e progresso são demonstrativos e reiniciam ao fechar o aplicativo.</Text></View><AppButton title="Limpar meu progresso" variant="secondary" onPress={resetProgress} style={styles.button} /><AppButton title="Sair" variant="ghost" onPress={leave} style={styles.button} /></Screen>;
}

const styles = StyleSheet.create({ kicker: { color: colors.primary, fontSize: 11, letterSpacing: 1.5, fontWeight: '900' }, title: { color: colors.ink, fontSize: 30, fontWeight: '900', marginTop: 8 }, profile: { flexDirection: 'row', alignItems: 'center', gap: 15, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: 16, padding: 18, marginTop: 22 }, avatar: { width: 54, height: 54, borderRadius: 27, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }, initial: { color: '#FFFFFF', fontSize: 23, fontWeight: '900' }, name: { color: colors.ink, fontSize: 19, fontWeight: '900' }, local: { color: colors.muted, fontSize: 12, marginTop: 4, maxWidth: 220 }, notice: { flexDirection: 'row', gap: 12, backgroundColor: colors.pale, borderRadius: 14, padding: 17, marginTop: 18 }, noticeText: { flex: 1, color: colors.body, lineHeight: 22 }, button: { marginTop: 14 } });
