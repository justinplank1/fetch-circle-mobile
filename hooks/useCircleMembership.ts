// mobileapp/hooks/useCircleMembership.ts
import { useMemo } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../utils/supabase';
import { qk } from '../utils/queryKeys';

type MembershipRow = { user_id: string };

export function useCircleMembership(circleId: string, userId?: string) {
  const qc = useQueryClient();

  // Fetch: is the current user a member?
  const membershipQ = useQuery({
    queryKey: qk.circleMembership(circleId),
    enabled: !!userId && !!circleId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('circle_members')
        .select('user_id')
        .eq('circle_id', circleId)
        .eq('user_id', userId!)
        .maybeSingle<MembershipRow>();

      if (error) throw error;
      return !!data;
    },
  });

  // Optimistic updater helper
  function setOptimistic(isMember: boolean) {
    qc.setQueryData(qk.circleMembership(circleId), isMember);
  }

  // Invalidate list (to refresh counts) + membership
  async function revalidate() {
    await Promise.all([
      qc.invalidateQueries({ queryKey: qk.circlesList }),
      qc.invalidateQueries({ queryKey: qk.circleMembership(circleId) }),
    ]);
  }

  const joinM = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from('circle_members').insert({
        circle_id: circleId,
        user_id: userId!,
      });
      if (error) throw error;
    },
    onMutate: async () => {
      setOptimistic(true);
    },
    onError: () => {
      // revert optimistic flip
      setOptimistic(false);
    },
    onSettled: () => {
      void revalidate();
    },
  });

  const leaveM = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from('circle_members')
        .delete()
        .eq('circle_id', circleId)
        .eq('user_id', userId!);
      if (error) throw error;
    },
    onMutate: async () => {
      setOptimistic(false);
    },
    onError: () => {
      // revert optimistic flip
      setOptimistic(true);
    },
    onSettled: () => {
      void revalidate();
    },
  });

  const isMember = membershipQ.data === true;

  return useMemo(
    () => ({
      isMember,
      loading: membershipQ.isLoading,
      error: membershipQ.error as Error | null,
      join: () => joinM.mutateAsync(),
      leave: () => leaveM.mutateAsync(),
      joining: joinM.isPending,
      leaving: leaveM.isPending,
    }),
    [isMember, membershipQ.isLoading, membershipQ.error, joinM, leaveM]
  );
}
