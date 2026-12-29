/**
 * Future application flags. All remain false in the public static site.
 * Turning a flag on later must not require redesigning public pages.
 */
export const features = {
  auth: false,
  database: false,
  enrollment: false,
  onlineVideoCourses: false,
  progressTracking: false,
  quizzes: false,
  certificates: false,
  certificateVerification: false,
  adminDashboard: false,
  payments: false,
} as const;

export type FeatureFlag = keyof typeof features;

export function isFeatureEnabled(flag: FeatureFlag): boolean {
  return features[flag];
}
