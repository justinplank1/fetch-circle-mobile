// mobileapp/components/ui/ProgressBar.tsx
import { View } from 'react-native';

type Props = {
  value: number; // current points
  max: number;   // goal
  className?: string;
};

export default function ProgressBar({ value, max, className = '' }: Props) {
  const pct = Math.max(0, Math.min(1, max > 0 ? value / max : 0));
  const widthPercent = pct * 100;
  const color =
    pct < 0.3 ? 'bg-neutral-300'
    : pct < 0.7 ? 'bg-yellow-400'
    : 'bg-green-500';

  return (
    <View className={`w-full h-3 rounded-full bg-neutral-200 overflow-hidden ${className}`}>
      <View className={`h-full ${color}`} style={{ width: `${widthPercent}%` }} />
    </View>
  );
}
