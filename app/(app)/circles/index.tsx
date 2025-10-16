import { View, Text, Pressable } from 'react-native';
import { Link } from 'expo-router';
import Screen from '../../../components/ui/Screen';

const UNIVERSITIES = [
  { id: '1', name: 'Stanford University' },
  { id: '2', name: 'MIT' },
  { id: '3', name: 'UC Berkeley' },
  { id: '4', name: 'Harvard University' },
];

export default function CirclesScreen() {
  return (
    <Screen title="Circles">
      <View className="gap-3">
        {UNIVERSITIES.map((university) => (
          <Link
            key={university.id}
            href={`/circles/${university.id}`}
            asChild
          >
            <Pressable className="p-4 rounded-xl border border-neutral-300 bg-white active:bg-neutral-50">
              <Text className="text-base font-semibold text-black">
                {university.name}
              </Text>
              <Text className="text-sm text-neutral-500 mt-1">
                Tap to view circle details
              </Text>
            </Pressable>
          </Link>
        ))}
      </View>
    </Screen>
  );
}
