// mobileapp/app/(app)/circles/index.tsx
import { View, Text, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import Screen from '../../../components/ui/Screen';
import InlineAlert from '../../../components/ui/InlineAlert';
import Skeleton from '../../../components/ui/Skeleton';
import { listCircles } from '../../../utils/queries/circles';
import { qk } from '../../../utils/queryKeys';

export default function CirclesScreen() {
  const { data: circles, isLoading, error } = useQuery({
    queryKey: qk.circlesList,
    queryFn: listCircles,
  });

  if (isLoading) {
    return (
      <Screen title="Circles">
        <View className="gap-3">
          <Skeleton className="h-20 mb-3" />
          <Skeleton className="h-20 mb-3" />
          <Skeleton className="h-20" />
        </View>
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen title="Circles">
        <InlineAlert text={(error as Error).message} />
      </Screen>
    );
  }

  if (!circles || circles.length === 0) {
    return (
      <Screen title="Circles">
        <View className="p-4 rounded-xl border border-neutral-200 bg-neutral-50">
          <Text className="text-neutral-600">
            No circles yet — create one or join with an invite code.
          </Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen title="Circles">
      <View className="gap-3">
        {circles.map((circle) => (
          <Link key={circle.id} href={`/circles/${circle.id}`} asChild>
            <Pressable className="p-4 rounded-xl border border-neutral-300 bg-white active:bg-neutral-50">
              <Text className="text-base font-semibold text-black">
                {circle.name}
              </Text>
              {circle.description && (
                <Text className="text-sm text-neutral-600 mt-1">
                  {circle.description}
                </Text>
              )}
              <Text className="text-xs text-neutral-500 mt-2">
                {circle.membersCount} {circle.membersCount === 1 ? 'member' : 'members'}
              </Text>
            </Pressable>
          </Link>
        ))}
      </View>
    </Screen>
  );
}
