import { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAuth } from '../../providers/AuthProvider';
import Screen from '../../components/ui/Screen';
import Button from '../../components/ui/Button';
import InlineAlert from '../../components/ui/InlineAlert';

export default function Verify() {
  const router = useRouter();
  const { email: qEmail } = useLocalSearchParams<{ email?: string }>();

  // Normalize email from query params
  const normalizedEmail = String(qEmail ?? '').trim().toLowerCase();

  const [email] = useState(normalizedEmail);
  const [token, setToken] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { verifyEmailOtp } = useAuth();

  console.log('[Verify] Component mounted with email:', email);

  async function verify() {
    const normalizedToken = token.trim();

    console.log('[Verify] Verifying OTP:', {
      email,
      token: normalizedToken,
      tokenLength: normalizedToken.length,
    });

    setSubmitting(true);
    setError(null);

    const res = await verifyEmailOtp({ email, token: normalizedToken });

    setSubmitting(false);

    if (res.error) {
      console.error('[Verify] OTP verification failed:', res.error);
      setError(res.error);
    } else {
      console.log('[Verify] OTP verification success! Redirecting to /home');
      router.replace('/home');
    }
  }

  return (
    <Screen title="Enter code">
      <View className="gap-4">
        <Text className="text-neutral-600">We sent a 6-digit code to:</Text>
        <Text className="font-semibold">{email}</Text>
        <TextInput
          value={token}
          onChangeText={setToken}
          placeholder="123456"
          keyboardType="number-pad"
          maxLength={6}
          autoFocus
          className="border border-neutral-300 rounded-xl px-4 py-3 tracking-widest text-center text-lg"
        />
        <InlineAlert text={error ?? ''} />
        <Button
          title={submitting ? 'Verifying…' : 'Verify'}
          onPress={verify}
          disabled={!email || token.length < 6 || submitting}
        />
      </View>
    </Screen>
  );
}
