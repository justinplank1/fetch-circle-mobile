// mobileapp/components/ui/Badge.tsx
import { Text, View } from 'react-native';

type BadgeProps = {
  text: string;
};

export default function Badge({ text }: BadgeProps) {
  return (
    <View className="bg-blue-100 px-2 py-1 rounded-full self-start">
      <Text className="text-xs font-medium text-blue-700">{text}</Text>
    </View>
  );
}
