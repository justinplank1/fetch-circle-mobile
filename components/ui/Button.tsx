import { Pressable, Text } from 'react-native';

interface ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
}: ButtonProps) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`
        rounded-xl py-3 px-4 items-center justify-center
        ${isPrimary ? 'bg-black' : 'bg-transparent border border-black'}
        ${disabled ? 'opacity-50' : 'opacity-100'}
      `}
    >
      <Text
        className={`
          font-semibold text-base
          ${isPrimary ? 'text-white' : 'text-black'}
        `}
      >
        {title}
      </Text>
    </Pressable>
  );
}
