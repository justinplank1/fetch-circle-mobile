// mobileapp/components/ui/Toast.tsx
import { View, Text } from 'react-native';

export type ToastKind = 'success' | 'error' | 'info';

export function Toast({ message, kind }: { message: string; kind: ToastKind }) {
  const base = 'px-4 py-2 rounded-xl shadow';
  const color =
    kind === 'success'
      ? 'bg-green-600'
      : kind === 'error'
      ? 'bg-red-600'
      : 'bg-black';
  return (
    <View className={`absolute bottom-6 self-center ${base} ${color}`}>
      <Text className="text-white font-medium">{message}</Text>
    </View>
  );
}
