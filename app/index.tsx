import { Redirect } from 'expo-router';
import { useAuth } from '../providers/AuthProvider';

export default function Index() {
  const { session, loading } = useAuth();

  console.log('[Index] Entry route check:', {
    loading,
    hasSession: !!session,
    userId: session?.user?.id,
  });

  if (loading) {
    console.log('[Index] Still loading, returning null');
    return null;
  }

  const destination = session ? '/home' : '/sign-in';
  console.log('[Index] Redirecting to:', destination);

  return <Redirect href={destination} />;
}
