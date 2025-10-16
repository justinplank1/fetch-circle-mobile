import { Text } from 'react-native';
import Screen from '../../components/ui/Screen';

export default function OnboardingScreen() {
  return (
    <Screen title="Onboarding">
      <Text className="text-base text-neutral-600">
        Welcome! This is where you'll learn about Fetch Circle and how to join communities.
      </Text>
    </Screen>
  );
}
