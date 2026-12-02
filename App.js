import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from '@/context/AppContext';
import { linking, Routes } from '@/routes';
import { colors } from '@/theme';

export default function App() {
  return <SafeAreaProvider>
    <AppProvider>
      <StatusBar style="dark" backgroundColor={colors.background} />
      <NavigationContainer linking={linking}>
        <Routes />
      </NavigationContainer>
    </AppProvider>
  </SafeAreaProvider>;
}
