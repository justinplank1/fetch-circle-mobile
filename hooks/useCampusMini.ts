// mobileapp/hooks/useCampusMini.ts
import { useQuery } from '@tanstack/react-query';
import { qk } from '../utils/queryKeys';

export type CampusEntry = {
  campus: string;
  total_points: number;
};

// Hard-coded campus data for MVP (seeded values)
const CAMPUS_DATA: Record<string, CampusEntry[]> = {
  'ucla.edu': [
    { campus: 'UCLA', total_points: 8450 },
    { campus: 'USC', total_points: 7820 },
    { campus: 'UC Berkeley', total_points: 6910 },
    { campus: 'University of Wisconsin–Madison', total_points: 6240 },
    { campus: 'Stanford', total_points: 5340 },
  ],
  'usc.edu': [
    { campus: 'USC', total_points: 7820 },
    { campus: 'UCLA', total_points: 8450 },
    { campus: 'UC Berkeley', total_points: 6910 },
    { campus: 'University of Wisconsin–Madison', total_points: 6240 },
    { campus: 'Stanford', total_points: 5340 },
  ],
  'berkeley.edu': [
    { campus: 'UC Berkeley', total_points: 6910 },
    { campus: 'UCLA', total_points: 8450 },
    { campus: 'USC', total_points: 7820 },
    { campus: 'University of Wisconsin–Madison', total_points: 6240 },
    { campus: 'Stanford', total_points: 5340 },
  ],
  'stanford.edu': [
    { campus: 'Stanford', total_points: 5340 },
    { campus: 'UCLA', total_points: 8450 },
    { campus: 'USC', total_points: 7820 },
    { campus: 'UC Berkeley', total_points: 6910 },
    { campus: 'University of Wisconsin–Madison', total_points: 6240 },
  ],
  'wisc.edu': [
    { campus: 'University of Wisconsin–Madison', total_points: 6240 },
    { campus: 'UCLA', total_points: 8450 },
    { campus: 'USC', total_points: 7820 },
    { campus: 'UC Berkeley', total_points: 6910 },
    { campus: 'Stanford', total_points: 5340 },
  ],
};

export function useCampusMini(domain?: string) {
  return useQuery({
    queryKey: qk.campusMini(domain ?? ''),
    enabled: !!domain,
    queryFn: async () => {
      console.log('[useCampusMini] Fetching campus data for domain:', domain);

      // Return campus data if domain matches, otherwise empty array
      const data = CAMPUS_DATA[domain!] ?? [];

      console.log('[useCampusMini] Fetched campuses:', data.length);
      return data;
    },
  });
}
