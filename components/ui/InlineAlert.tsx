import { Text, View } from 'react-native';

export default function InlineAlert({ text }: { text: string }) {
  if (!text) return null;
  return (
    <View className="rounded-xl border border-red-300 bg-red-50 px-4 py-3">
      <Text className="text-red-700">{text}</Text>
    </View>
  );
}
