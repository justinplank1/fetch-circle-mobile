import { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../providers/AuthProvider';
import Screen from '../../components/ui/Screen';
import Button from '../../components/ui/Button';
import InlineAlert from '../../components/ui/InlineAlert';

export default function SignIn() {
  const { signInWithEmail } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    const normalizedEmail = email.trim().toLowerCase();
    console.log('[SignIn] Submitting email:', normalizedEmail);

    setSubmitting(true);
    setError(null);

    const { error: authError } = await signInWithEmail(normalizedEmail);

    setSubmitting(false);

    if (authError) {
      console.error('[SignIn] Error sending OTP:', authError);
      setError(authError);
    } else {
      console.log('[SignIn] OTP sent successfully, navigating to /verify with email:', normalizedEmail);
      router.push({ pathname: '/verify', params: { email: normalizedEmail } });
    }
  }

  return (
    <Screen title="Sign in">
      <View className="gap-4">
        <Text className="text-neutral-600">Enter your email. We'll send a 6-digit code.</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          placeholder="you@university.edu"
          className="border border-neutral-300 rounded-xl px-4 py-3"
        />
        <InlineAlert text={error ?? ''} />
        <Button
          title={submitting ? 'Sending…' : 'Send code'}
          onPress={submit}
          disabled={!email || submitting}
        />
      </View>
    </Screen>
  );
}
