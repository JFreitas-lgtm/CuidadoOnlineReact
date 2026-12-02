import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Linking from 'expo-linking';
import { Ajuda } from '@/pages/Ajuda';
import { Aprender } from '@/pages/Aprender';
import { Cadastro } from '@/pages/Cadastro';
import { Conta } from '@/pages/Conta';
import { Glossario } from '@/pages/Glossario';
import { Inicio } from '@/pages/Inicio';
import { Leitura } from '@/pages/Leitura';
import { Login } from '@/pages/Login';
import { Mais } from '@/pages/Mais';
import { Praticar } from '@/pages/Praticar';
import { Progresso } from '@/pages/Progresso';
import { Simulacao } from '@/pages/Simulacao';
import { Simulacoes } from '@/pages/Simulacoes';
import { colors } from '@/theme';

const Tabs = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const tabIcons = {
  Inicio: 'home',
  Aprender: 'book',
  Praticar: 'game-controller',
  Progresso: 'stats-chart',
  Mais: 'grid',
};

export const linking = {
  prefixes: [Linking.createURL('/')],
  config: {
    screens: {
      Login: '',
      Cadastro: 'cadastro',
      MainTabs: {
        screens: {
          Inicio: 'inicio',
          Aprender: 'aprender',
          Praticar: 'praticar',
          Progresso: 'progresso',
          Mais: 'mais',
        },
      },
      Leitura: 'leitura/:id',
      Simulacoes: 'simulacoes',
      Simulacao: 'simulacao/:id',
      Ajuda: 'ajuda',
      Glossario: 'glossario',
      Conta: 'conta',
    },
  },
};

export function TabRoutes() {
  return <Tabs.Navigator screenOptions={({ route }) => ({
    headerShown: false,
    tabBarActiveTintColor: colors.primary,
    tabBarInactiveTintColor: colors.muted,
    tabBarHideOnKeyboard: true,
    tabBarStyle: { height: 66, paddingTop: 7, paddingBottom: 7, backgroundColor: colors.surface, borderTopColor: colors.line },
    tabBarLabelStyle: { fontSize: 10, fontWeight: '700' },
    tabBarIcon: ({ color, focused, size }) => <Ionicons name={focused ? tabIcons[route.name] : `${tabIcons[route.name]}-outline`} size={size ?? 22} color={color} />,
  })}>
    <Tabs.Screen name="Inicio" component={Inicio} options={{ title: 'Início' }} />
    <Tabs.Screen name="Aprender" component={Aprender} />
    <Tabs.Screen name="Praticar" component={Praticar} />
    <Tabs.Screen name="Progresso" component={Progresso} />
    <Tabs.Screen name="Mais" component={Mais} />
  </Tabs.Navigator>;
}

export function Routes() {
  return <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false, animation: 'slide_from_right', contentStyle: { backgroundColor: colors.background } }}>
    <Stack.Screen name="Login" component={Login} />
    <Stack.Screen name="Cadastro" component={Cadastro} />
    <Stack.Screen name="MainTabs" component={TabRoutes} options={{ animation: 'fade' }} />
    <Stack.Screen name="Leitura" component={Leitura} />
    <Stack.Screen name="Simulacoes" component={Simulacoes} />
    <Stack.Screen name="Simulacao" component={Simulacao} />
    <Stack.Screen name="Ajuda" component={Ajuda} />
    <Stack.Screen name="Glossario" component={Glossario} />
    <Stack.Screen name="Conta" component={Conta} />
  </Stack.Navigator>;
}
