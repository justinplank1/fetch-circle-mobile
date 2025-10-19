// mobileapp/app/_layout.tsx
import { Stack } from 'expo-router';
import '../global.css';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootProvider from '../providers/RootProvider';
import ToastProvider from '../providers/ToastProvider';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <RootProvider>
          <ToastProvider>
            <Stack screenOptions={{ headerShown: false }} />
          </ToastProvider>
        </RootProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
