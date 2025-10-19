// mobileapp/hooks/useMyCircles.ts
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../utils/supabase';
import { qk } from '../utils/queryKeys';

export type MyCircle = {
  id: string;
  name: string;
  description: string | null;
  goal: number;
  total_points: number;
};

export function useMyCircles(userId?: string) {
  return useQuery({
    queryKey: qk.myCircles(userId ?? ''),
    enabled: !!userId,
    queryFn: async () => {
      console.log('[useMyCircles] Fetching circles for user:', userId);

      const { data, error } = await supabase
        .from('circle_members')
        .select('circle_id, circles(id, name, description, goal, total_points)')
        .eq('user_id', userId!);

      if (error) {
        console.error('[useMyCircles] Error:', error.message);
        throw new Error(error.message);
      }

      if (!data) return [];

      const circles: MyCircle[] = data
        .filter((row) => row.circles)
        .map((row) => {
          const circle = row.circles as unknown as {
            id: string;
            name: string;
            description: string | null;
            goal: number;
            total_points: number;
          };
          return {
            id: circle.id,
            name: circle.name,
            description: circle.description,
            goal: circle.goal,
            total_points: circle.total_points,
          };
        });

      console.log('[useMyCircles] Fetched circles:', circles.length);
      return circles;
    },
  });
}
