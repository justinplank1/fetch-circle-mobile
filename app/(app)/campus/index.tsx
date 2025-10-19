// mobileapp/app/(app)/campus/index.tsx
import { View, Text } from 'react-native';
import Screen from '../../../components/ui/Screen';
import InlineAlert from '../../../components/ui/InlineAlert';
import Skeleton from '../../../components/ui/Skeleton';
import { useAuth } from '../../../providers/AuthProvider';
import { useCampusMini } from '../../../hooks/useCampusMini';

export default function CampusScreen() {
  const { user } = useAuth();
  const userEmail = user?.email ?? '';

  // Compute domain from user email
  const userDomain = userEmail.includes('@') ? userEmail.split('@')[1] : '';

  const {
    data: campuses,
    isLoading,
    error,
  } = useCampusMini(userDomain);

  // Check if user has a valid .edu domain
  const hasEduDomain = userDomain.endsWith('.edu');

  // Check if domain maps to any campus data
  const hasAccess = hasEduDomain && campuses && campuses.length > 0;

  return (
    <Screen title="Campus Leaderboard">
      <View className="gap-4">
        {!hasEduDomain || (!hasAccess && !isLoading) ? (
          <View className="gap-3">
            <InlineAlert text="Verify your .edu email to unlock campus view." />
            <View className="p-4 rounded-xl bg-neutral-50 border border-neutral-200">
              <Text className="text-sm text-neutral-600">
                Campus leaderboard is available to students with verified .edu email addresses.
              </Text>
            </View>
          </View>
        ) : (
          <View className="gap-4">
            <Text className="text-xl font-bold text-black">Campus Standings</Text>

            {isLoading ? (
              <View className="gap-2">
                <Skeleton className="h-16 mb-2" />
                <Skeleton className="h-16 mb-2" />
                <Skeleton className="h-16" />
              </View>
            ) : error ? (
              <InlineAlert text={(error as Error).message} />
            ) : !campuses || campuses.length === 0 ? (
              <View className="p-4 rounded-xl border border-neutral-200 bg-neutral-50">
                <Text className="text-neutral-600">
                  No campus standings available for your domain yet.
                </Text>
              </View>
            ) : (
              <View className="gap-2">
                {campuses.map((campus, index) => (
                  <View
                    key={campus.campus}
                    className="p-4 rounded-xl border border-neutral-200 bg-white flex-row items-center justify-between"
                  >
                    <View className="flex-row items-center gap-3">
                      <View className="w-8 h-8 rounded-full bg-purple-100 items-center justify-center">
                        <Text className="text-sm font-bold text-purple-700">
                          {index + 1}
                        </Text>
                      </View>
                      <Text className="text-base font-medium text-black">
                        {campus.campus}
                      </Text>
                    </View>
                    <Text className="text-sm font-semibold text-purple-600">
                      {campus.total_points.toLocaleString()} pts
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {campuses && campuses.length > 0 && (
              <View className="p-4 rounded-xl bg-blue-50 border border-blue-200">
                <Text className="text-xs text-blue-900">
                  Rankings based on total points across all circles at your campus.
                </Text>
              </View>
            )}
          </View>
        )}
      </View>
    </Screen>
  );
}
