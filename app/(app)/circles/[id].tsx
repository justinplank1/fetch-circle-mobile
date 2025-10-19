// mobileapp/app/(app)/circles/[id].tsx
import { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { useLocalSearchParams, Link } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import Screen from '../../../components/ui/Screen';
import Button from '../../../components/ui/Button';
import InlineAlert from '../../../components/ui/InlineAlert';
import { useAuth } from '../../../providers/AuthProvider';
import { useCircleMembership } from '../../../hooks/useCircleMembership';
import { useCircleMeta } from '../../../hooks/useCircleMeta';
import { useToast } from '../../../providers/ToastProvider';

// Helper: normalize invite code (trim, remove hyphens/spaces, uppercase)
function normalizeCode(s: string): string {
  return s.trim().replace(/[-\s]/g, '').toUpperCase();
}

export default function CircleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const circleId = String(id);

  const { user } = useAuth();
  const userId = user?.id;
  const userEmail = user?.email ?? '';
  const { show } = useToast();

  const [code, setCode] = useState('');
  const [touched, setTouched] = useState(false);

  const {
    data: meta,
    isLoading: metaLoading,
    error: metaError,
  } = useCircleMeta(circleId);

  const {
    isMember,
    loading: membershipLoading,
    error: membershipError,
    join,
    leave,
    joining,
    leaving,
  } = useCircleMembership(circleId, userId);

  // Compute domain from user email
  const userEmailDomain = userEmail.includes('@')
    ? userEmail.split('@')[1].toLowerCase()
    : '';

  // Eligibility booleans
  const inviteRequired = !!(meta?.invite_code && meta.invite_code.trim() !== '');
  const inviteMatches =
    !inviteRequired || normalizeCode(code) === normalizeCode(meta!.invite_code!);
  const domainOk =
    !meta?.allowed_domain || userEmailDomain === meta.allowed_domain.toLowerCase();
  const canJoin = !!userId && domainOk && inviteMatches && !joining && !leaving && !membershipLoading;

  // Error display rules
  const showInviteError = inviteRequired && touched && code.length > 0 && !inviteMatches;
  const showDomainError = !!meta?.allowed_domain && !domainOk;

  // Share invite code
  async function copyCode() {
    if (!meta?.invite_code) return;
    await Clipboard.setStringAsync(meta.invite_code);
    show('Invite code copied', 'success');
  }

  // Handle join with toast feedback
  async function handleJoin() {
    try {
      await join();
      show('Joined circle', 'success');
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Something went wrong';
      show(errorMsg, 'error', 2600);
    }
  }

  // Handle leave with toast feedback
  async function handleLeave() {
    try {
      await leave();
      show('Left circle', 'info');
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Something went wrong';
      show(errorMsg, 'error', 2600);
    }
  }

  return (
    <Screen title="Circle Details">
      <View className="gap-3">
        {metaLoading ? (
          <Text className="text-neutral-600">Loading circle…</Text>
        ) : metaError ? (
          <InlineAlert text={(metaError as Error).message} />
        ) : !meta ? (
          <View className="gap-2">
            <Text className="text-base text-neutral-600">Circle not found.</Text>
            <Text className="text-sm text-neutral-500">
              This circle may have been deleted or you may not have access to it.
            </Text>
          </View>
        ) : (
          <View className="gap-4">
            <View className="flex-row justify-between items-center">
              <Text className="text-2xl font-bold text-black flex-1">{meta.name}</Text>
              {meta.invite_code && (
                <Pressable
                  onPress={copyCode}
                  className="px-3 py-2 rounded-xl border border-neutral-300 bg-white active:bg-neutral-50"
                >
                  <Text className="text-sm font-medium text-black">Share code</Text>
                </Pressable>
              )}
            </View>

            {meta.description && (
              <Text className="text-base text-neutral-600">
                {meta.description}
              </Text>
            )}

            {membershipError && <InlineAlert text={membershipError.message} />}

            <View className="rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-4">
              <Text className="text-neutral-700">
                {isMember
                  ? 'You are a member of this circle.'
                  : 'You are not a member of this circle.'}
              </Text>
            </View>

            {!isMember && inviteRequired && (
              <View className="gap-2">
                <Text className="text-sm font-medium text-neutral-700">Invite Code</Text>
                <TextInput
                  className="border border-neutral-300 rounded-lg px-4 py-3 text-base"
                  placeholder="Enter invite code"
                  value={code}
                  onChangeText={(v) => {
                    if (!touched) setTouched(true);
                    setCode(v);
                  }}
                  onBlur={() => setTouched(true)}
                  autoCapitalize="characters"
                  autoCorrect={false}
                />
                {(!touched || code.length === 0) && (
                  <Text className="text-xs text-neutral-500">Enter invite code</Text>
                )}
              </View>
            )}

            {!isMember && showInviteError && <InlineAlert text="Invalid invite code." />}

            {!isMember && showDomainError && (
              <InlineAlert
                text={`This circle requires a ${meta.allowed_domain} email address.`}
              />
            )}

            {isMember ? (
              <>
                <Button
                  title={leaving ? 'Leaving…' : 'Leave'}
                  onPress={handleLeave}
                  variant="secondary"
                  disabled={leaving || membershipLoading}
                />
                <Link href={`/circles/${circleId}/leaderboard`} asChild>
                  <Button title="View Leaderboard" variant="primary" />
                </Link>
              </>
            ) : (
              <Button
                title={joining ? 'Joining…' : 'Join'}
                onPress={handleJoin}
                variant="primary"
                disabled={!canJoin}
              />
            )}

            {!userId && (
              <InlineAlert text="You must be signed in to join this circle." />
            )}
          </View>
        )}
      </View>
    </Screen>
  );
}
