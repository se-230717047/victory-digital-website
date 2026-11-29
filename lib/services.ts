export const SERVICES = ["course-creators", "meta-ads", "ai-systems", "local-seo", "other"] as const;

export type Service = (typeof SERVICES)[number];
