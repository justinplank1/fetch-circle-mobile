// mobileapp/app/(app)/circles/[id]/leaderboard.tsx
import { View, Text } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Screen from '../../../../components/ui/Screen';
import Button from '../../../../components/ui/Button';
import InlineAlert from '../../../../components/ui/InlineAlert';
import Skeleton from '../../../../components/ui/Skeleton';
import { useCircleLeaderboard } from '../../../../hooks/useCircleLeaderboard';

// Helper: Calculate time until next Sunday 11:59pm local
function getWeekCountdown(): { label: string } {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 = Sunday, 6 = Saturday
  const daysUntilSunday = dayOfWeek === 0 ? 7 : 7 - dayOfWeek;

  const nextSunday = new Date(now);
  nextSunday.setDate(now.getDate() + daysUntilSunday);
  nextSunday.setHours(23, 59, 59, 999);

  const msRemaining = nextSunday.getTime() - now.getTime();
  const days = Math.floor(msRemaining / (1000 * 60 * 60 * 24));
  const hours = Math.floor((msRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  if (days > 0) {
    return { label: `Resets in ${days}d ${hours}h` };
  }
  return { label: `Resets in ${hours}h` };
}

export default function CircleLeaderboardScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const circleId = String(id);

  const {
    data: leaderboard,
    isLoading,
    error,
  } = useCircleLeaderboard(circleId);

  const countdown = getWeekCountdown();

  return (
    <Screen title="Leaderboard">
      <View className="gap-4">
        <View className="gap-1">
          <Text className="text-2xl font-bold text-black">This Week</Text>
          <Text className="text-sm text-neutral-500">{countdown.label}</Text>
        </View>

        {isLoading ? (
          <View className="gap-2">
            <Skeleton className="h-16 mb-2" />
            <Skeleton className="h-16 mb-2" />
            <Skeleton className="h-16" />
          </View>
        ) : error ? (
          <InlineAlert text={(error as Error).message} />
        ) : !leaderboard || leaderboard.length === 0 ? (
          <View className="p-4 rounded-xl border border-neutral-200 bg-neutral-50">
            <Text className="text-neutral-600 mb-2">No members yet.</Text>
            <Text className="text-sm text-neutral-500">
              Share your invite code to get friends in.
            </Text>
          </View>
        ) : (
          <View className="gap-2">
            {leaderboard.map((entry, index) => (
              <View
                key={entry.userId}
                className="p-4 rounded-xl border border-neutral-200 bg-white flex-row items-center justify-between"
              >
                <View className="flex-row items-center gap-3">
                  <View className="w-8 h-8 rounded-full bg-neutral-100 items-center justify-center">
                    <Text className="text-sm font-bold text-neutral-700">
                      {index + 1}
                    </Text>
                  </View>
                  <Text className="text-base font-medium text-black">
                    {entry.label}
                  </Text>
                </View>
                <Text className="text-sm font-semibold text-blue-600">
                  {entry.points} pts
                </Text>
              </View>
            ))}
          </View>
        )}

        <Button
          title="Back"
          variant="secondary"
          onPress={() => router.back()}
        />
      </View>
    </Screen>
  );
}
