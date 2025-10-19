import { supabase } from '../supabase';

export type CircleRow = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
};

export type CircleListItem = CircleRow & {
  membersCount: number;
};

/**
 * Fetch all circles with member counts in a single query.
 * Uses Supabase's relation count feature.
 */
export async function listCircles(): Promise<CircleListItem[]> {
  console.log('[listCircles] Fetching circles with member counts');

  const { data, error } = await supabase
    .from('circles')
    .select('id, slug, name, description, circle_members(count)');

  if (error) {
    console.error('[listCircles] Error:', error.message);
    throw new Error(error.message);
  }

  if (!data) {
    console.log('[listCircles] No data returned');
    return [];
  }

  // Map the response to include membersCount
  const circles: CircleListItem[] = data.map((circle) => {
    // Supabase returns circle_members as an array with a single object containing count
    const membersCount =
      Array.isArray(circle.circle_members) && circle.circle_members.length > 0
        ? (circle.circle_members[0] as unknown as { count: number }).count ?? 0
        : 0;

    return {
      id: circle.id,
      slug: circle.slug,
      name: circle.name,
      description: circle.description,
      membersCount,
    };
  });

  console.log('[listCircles] Fetched circles:', circles.length);
  return circles;
}

/**
 * Fetch a single circle by ID.
 * Returns null if not found.
 */
export async function getCircleById(id: string): Promise<CircleRow | null> {
  console.log('[getCircleById] Fetching circle:', id);

  const { data, error } = await supabase
    .from('circles')
    .select('id, slug, name, description')
    .eq('id', id)
    .single();

  if (error) {
    // Not found is not an error - return null
    if (error.code === 'PGRST116') {
      console.log('[getCircleById] Circle not found:', id);
      return null;
    }
    console.error('[getCircleById] Error:', error.message);
    throw new Error(error.message);
  }

  if (!data) {
    console.log('[getCircleById] No data returned for:', id);
    return null;
  }

  console.log('[getCircleById] Found circle:', data.name);
  return {
    id: data.id,
    slug: data.slug,
    name: data.name,
    description: data.description,
  };
}
