// mobileapp/hooks/useCircleMeta.ts
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../utils/supabase';
import { qk } from '../utils/queryKeys';

export type CircleMeta = {
  id: string;
  name: string;
  description: string | null;
  goal: number;
  total_points: number;
  allowed_domain: string | null;
  invite_code: string | null;
};

export function useCircleMeta(circleId?: string) {
  return useQuery({
    queryKey: qk.circleMeta(circleId ?? ''),
    enabled: !!circleId,
    queryFn: async () => {
      console.log('[useCircleMeta] Fetching meta for circle:', circleId);

      const { data, error } = await supabase
        .from('circles')
        .select('id, name, description, goal, total_points, allowed_domain, invite_code')
        .eq('id', circleId!)
        .single();

      if (error) {
        console.error('[useCircleMeta] Error:', error.message);
        throw new Error(error.message);
      }

      if (!data) {
        throw new Error('Circle not found');
      }

      const meta: CircleMeta = {
        id: data.id,
        name: data.name,
        description: data.description,
        goal: data.goal ?? 1000,
        total_points: data.total_points ?? 0,
        allowed_domain: data.allowed_domain,
        invite_code: data.invite_code,
      };

      console.log('[useCircleMeta] Fetched meta:', meta.name);
      return meta;
    },
  });
}
