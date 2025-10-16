import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ScreenProps {
  title?: string;
  children: React.ReactNode;
}

export default function Screen({ title, children }: ScreenProps) {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        <View className="p-5 gap-4">
          {title && (
            <Text className="text-2xl font-bold text-black">{title}</Text>
          )}
          {children}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
