import { Text } from 'react-native';
import { Link } from 'expo-router';
import { useEffect } from 'react';
import Screen from '../../components/ui/Screen';
import Button from '../../components/ui/Button';
import { supabase } from '../../utils/supabase';

export default function HomeScreen() {
  useEffect(() => {
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.warn('Supabase health check error:', error.message);
      } else {
        console.log('Supabase health check ok:', !!data?.session);
      }
    });
  }, []);

  return (
    <Screen title="Home">
      <Text className="text-base text-neutral-600">
        Welcome to your Fetch Circle home! Explore communities and connect with others.
      </Text>
      <Link href="/circles" asChild>
        <Button title="Browse Circles" variant="secondary" />
      </Link>
    </Screen>
  );
}
