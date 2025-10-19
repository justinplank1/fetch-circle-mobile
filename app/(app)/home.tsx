// mobileapp/app/(app)/home.tsx
import { View, Text, Pressable } from 'react-native';
import { Link } from 'expo-router';
import Screen from '../../components/ui/Screen';
import Button from '../../components/ui/Button';
import InlineAlert from '../../components/ui/InlineAlert';
import ProgressBar from '../../components/ui/ProgressBar';
import { useAuth } from '../../providers/AuthProvider';
import { useMyCircles } from '../../hooks/useMyCircles';

// Helper: Generate AI roast based on user points
function getAIRoast(points: number): string {
  if (points === 0) {
    return "You glanced at receipts more than you scanned them.";
  }
  if (points < 50) {
    return "You glanced at receipts more than you scanned them.";
  }
  if (points < 200) {
    return "You're warming up—keep those scans coming.";
  }
  return "Boba boss. Your circle felt that one.";
}

export default function HomeScreen() {
  const { user } = useAuth();
  const userId = user?.id;
  const userEmail = user?.email ?? '';

  const {
    data: myCircles,
    isLoading,
    error,
  } = useMyCircles(userId);

  // Calculate total user points across all circles
  const totalUserPoints = myCircles?.reduce((sum, c) => sum + 0, 0) ?? 0; // TODO: Add user points to circles query
  const roast = getAIRoast(totalUserPoints);

  // Primary circle for group goal (first circle)
  const primaryCircle = myCircles?.[0];

  // Check if user has .edu email
  const isEdu = /\.edu$/i.test(userEmail);

  return (
    <Screen title="Home">
      <View className="gap-6">
        {/* Header with Campus Chip */}
        <View className="flex-row items-center justify-between">
          <Text className="text-2xl font-bold text-black">Home</Text>
          {isEdu && (
            <Link href="/campus" asChild>
              <Pressable className="px-3 py-1 rounded-full border border-neutral-300 bg-white active:bg-neutral-50">
                <Text className="text-sm font-medium text-black">Go to Campus</Text>
              </Pressable>
            </Link>
          )}
        </View>

        {/* My Circles Section */}
        <View className="gap-3">
          <Text className="text-xl font-bold text-black">My Circles</Text>

          {isLoading ? (
            <Text className="text-neutral-600">Loading your circles…</Text>
          ) : error ? (
            <InlineAlert text={(error as Error).message} />
          ) : !myCircles || myCircles.length === 0 ? (
            <View className="gap-3">
              <Text className="text-neutral-600">
                You haven't joined any circles yet.
              </Text>
              <Link href="/circles" asChild>
                <Button title="Browse Circles" variant="primary" />
              </Link>
            </View>
          ) : (
            <View className="gap-3">
              {myCircles.slice(0, 3).map((circle) => (
                <Link key={circle.id} href={`/circles/${circle.id}`} asChild>
                  <Pressable className="p-4 rounded-xl border border-neutral-300 bg-white active:bg-neutral-50">
                    <View className="gap-2">
                      <Text className="text-base font-semibold text-black">
                        {circle.name}
                      </Text>
                      <ProgressBar value={circle.total_points} max={circle.goal} />
                      <Text className="text-xs text-neutral-500">
                        {circle.total_points} / {circle.goal} points
                      </Text>
                    </View>
                  </Pressable>
                </Link>
              ))}
              {myCircles.length > 3 && (
                <Text className="text-sm text-neutral-500">
                  + {myCircles.length - 3} more circle{myCircles.length - 3 !== 1 ? 's' : ''}
                </Text>
              )}
            </View>
          )}
        </View>

        {/* Group Goal Section */}
        {primaryCircle && (
          <View className="gap-3">
            <Text className="text-xl font-bold text-black">Group Goal</Text>
            <View className="p-5 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200">
              <View className="gap-3">
                <Text className="text-lg font-semibold text-black">
                  {primaryCircle.name}
                </Text>
                <ProgressBar value={primaryCircle.total_points} max={primaryCircle.goal} />
                <Text className="text-sm font-medium text-neutral-700">
                  {primaryCircle.total_points} / {primaryCircle.goal} points
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* AI Roast Section */}
        <View className="gap-3">
          <Text className="text-xl font-bold text-black">AI Roast</Text>
          <View className="p-4 rounded-xl bg-orange-50 border border-orange-200">
            <Text className="text-sm text-orange-900 italic">"{roast}"</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View className="gap-3">
          <Link href="/circles" asChild>
            <Button title="Browse All Circles" variant="secondary" />
          </Link>
        </View>
      </View>
    </Screen>
  );
}
