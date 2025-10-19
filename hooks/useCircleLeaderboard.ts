// mobileapp/hooks/useCircleLeaderboard.ts
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../utils/supabase';
import { qk } from '../utils/queryKeys';

export type LeaderboardEntry = {
  userId: string;
  label: string;
  points: number;
};

export function useCircleLeaderboard(circleId?: string) {
  return useQuery({
    queryKey: qk.circleLeaderboard(circleId ?? ''),
    enabled: !!circleId,
    queryFn: async () => {
      console.log('[useCircleLeaderboard] Fetching leaderboard for circle:', circleId);

      const { data, error } = await supabase
        .from('v_circle_leaderboard')
        .select('user_id, display_label, points')
        .eq('circle_id', circleId!)
        .order('points', { ascending: false });

      if (error) {
        console.error('[useCircleLeaderboard] Error:', error.message);
        throw new Error(error.message);
      }

      if (!data) return [];

      const entries: LeaderboardEntry[] = data.map((row) => ({
        userId: row.user_id,
        label: row.display_label,
        points: row.points,
      }));

      console.log('[useCircleLeaderboard] Fetched entries:', entries.length);
      return entries;
    },
  });
}
