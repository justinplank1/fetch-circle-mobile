import { View, Text } from 'react-native';
import Screen from '../../components/ui/Screen';

/**
 * Test page to verify NativeWind styling is working
 *
 * Expected visual results:
 * - Red box with white text "RED BOX"
 * - Blue box with white text "BLUE BOX"
 * - Green outlined box with green text "GREEN BORDER"
 * - Large bold "Styling Works!" text
 * - Small gray text below
 */
export default function TestStylesScreen() {
  return (
    <Screen title="Style Test">
      <View className="gap-4">
        {/* Test 1: Solid backgrounds */}
        <View className="bg-red-500 p-4 rounded-lg">
          <Text className="text-white font-bold text-center">RED BOX</Text>
        </View>

        <View className="bg-blue-500 p-4 rounded-lg">
          <Text className="text-white font-bold text-center">BLUE BOX</Text>
        </View>

        {/* Test 2: Borders */}
        <View className="border-2 border-green-500 p-4 rounded-lg">
          <Text className="text-green-500 font-bold text-center">GREEN BORDER</Text>
        </View>

        {/* Test 3: Typography */}
        <Text className="text-3xl font-bold text-black">Styling Works!</Text>
        <Text className="text-sm text-gray-500">If you see colored boxes, NativeWind is working correctly.</Text>

        {/* Test 4: Your actual button styles */}
        <View className="rounded-xl py-3 px-4 items-center justify-center bg-black">
          <Text className="font-semibold text-base text-white">Primary Button Style</Text>
        </View>

        <View className="rounded-xl py-3 px-4 items-center justify-center bg-transparent border border-black">
          <Text className="font-semibold text-base text-black">Secondary Button Style</Text>
        </View>
      </View>
    </Screen>
  );
}
