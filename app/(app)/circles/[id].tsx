import { View, Text } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import Screen from '../../../components/ui/Screen';

export default function CircleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Screen title="Circle Details">
      <View className="gap-3">
        <Text className="text-base text-neutral-600">
          You're viewing details for circle ID: <Text className="font-bold">{id}</Text>
        </Text>
        <Text className="text-sm text-neutral-500">
          This is where you'd see information about the university circle, members, events, and more.
        </Text>
      </View>
    </Screen>
  );
}
