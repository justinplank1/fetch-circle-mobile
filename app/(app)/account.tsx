import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { View, Text, TextInput } from 'react-native';
import Screen from '../../components/ui/Screen';
import Button from '../../components/ui/Button';
import { supabase } from '../../utils/supabase';
import { useAuth } from '../../providers/AuthProvider';
import { useState } from 'react';

export default function Account() {
  const { user, signOut } = useAuth();
  const qc = useQueryClient();
  const uid = user?.id ?? '';

  const profileQ = useQuery({
    queryKey: ['profile', uid],
    enabled: !!uid,
    queryFn: async () => {
      const { data, error } = await supabase.from('profiles').select('*').eq('id', uid).single();
      if (error) throw error;
      return data as { id: string; email: string; display_name: string | null };
    },
  });

  const [name, setName] = useState('');

  const updateM = useMutation({
    mutationFn: async (display_name: string) => {
      const { error } = await supabase.from('profiles').update({ display_name }).eq('id', uid);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['profile', uid] }),
  });

  return (
    <Screen title="Account">
      {profileQ.isLoading ? (
        <Text>Loading…</Text>
      ) : profileQ.isError ? (
        <Text className="text-red-500">{String((profileQ.error as Error)?.message ?? profileQ.error)}</Text>
      ) : (
        <View className="gap-4">
          <Text className="text-neutral-600">Email</Text>
          <Text className="font-semibold">{profileQ.data.email}</Text>

          <Text className="text-neutral-600 mt-2">Display name</Text>
          <TextInput
            defaultValue={profileQ.data.display_name ?? ''}
            onChangeText={setName}
            placeholder="Your name"
            className="border border-neutral-300 rounded-xl px-4 py-3"
          />

          <Button
            title={updateM.isPending ? 'Saving…' : 'Save'}
            onPress={() => updateM.mutate(name)}
            variant="primary"
          />

          <Button title="Sign out" variant="secondary" onPress={signOut} />
        </View>
      )}
    </Screen>
  );
}
