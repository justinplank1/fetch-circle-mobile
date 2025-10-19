// mobileapp/utils/queryKeys.ts
export const qk = {
  circlesList: ['circles:list'] as const,
  circleMembership: (circleId: string) => ['circle:me', circleId] as const,
  myCircles: (userId: string) => ['circles:mine', userId] as const,
  circleLeaderboard: (circleId: string) => ['circle:leaderboard', circleId] as const,
  circleMeta: (circleId: string) => ['circle:meta', circleId] as const,
  primaryCircle: (userId: string) => ['circle:primary', userId] as const,
  campusMini: (domain: string) => ['campus:mini', domain] as const,
};
