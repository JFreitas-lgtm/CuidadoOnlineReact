import { StyleSheet, Text, View } from 'react-native';
import { AppHeader } from '@/components/AppHeader';
import { BottomNav } from '@/components/BottomNav';
import { RouteCard } from '@/components/RouteCard';
import { Screen } from '@/components/Screen';
import { colors } from '@/theme';

const routes = [
  { title: 'Simulações', description: 'Treine decisões em situações fictícias.', icon: 'shield-checkmark', route: '/simulacoes' },
  { title: 'Ajuda', description: 'Veja o que fazer depois de um golpe.', icon: 'help-buoy', route: '/ajuda' },
  { title: 'Glossário', description: 'Consulte termos de segurança digital.', icon: 'library', route: '/glossario' },
  { title: 'Minha conta', description: 'Confira seu perfil e as opções locais.', icon: 'person-circle', route: '/conta' },
];

export default function MoreScreen() {
  return <View style={styles.page}><Screen><AppHeader /><Text style={styles.kicker}>EXPLORE O APLICATIVO</Text><Text style={styles.title}>Mais opções</Text><Text style={styles.description}>Acesse todas as áreas do CuidadOnline.</Text>{routes.map(item => <RouteCard key={item.route} {...item} />)}</Screen><BottomNav /></View>;
}

const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: colors.background }, kicker: { color: colors.primary, fontSize: 11, letterSpacing: 1.7, fontWeight: '900' }, title: { color: colors.ink, fontSize: 30, fontWeight: '900', marginTop: 8 }, description: { color: colors.muted, fontSize: 16, marginTop: 8, marginBottom: 22 } });
