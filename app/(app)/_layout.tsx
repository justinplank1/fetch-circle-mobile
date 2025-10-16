import { Stack, Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '../../providers/AuthProvider';

export default function ProtectedLayout() {
  const { session, loading } = useAuth();

  console.log('[ProtectedLayout] Guard check:', {
    loading,
    hasSession: !!session,
    userId: session?.user?.id,
  });

  if (loading) {
    console.log('[ProtectedLayout] Still loading, showing spinner');
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!session) {
    console.log('[ProtectedLayout] No session found, redirecting to /sign-in');
    return <Redirect href="/sign-in" />;
  }

  console.log('[ProtectedLayout] Session valid, rendering protected routes');
  return <Stack screenOptions={{ headerShown: false }} />;
}
