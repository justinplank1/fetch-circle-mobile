// mobileapp/components/ui/Skeleton.tsx
import { View } from 'react-native';

type Props = { className?: string };

export default function Skeleton({ className = '' }: Props) {
  // Simple gray block; rely on NativeWind for styling
  return <View className={`rounded-md bg-neutral-200 ${className}`} />;
}
