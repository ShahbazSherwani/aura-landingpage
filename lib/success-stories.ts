export interface SuccessStory {
  id: string; campaignId: string | null; campaignSlug: string; campaignTitle: string;
  borrowerName: string; businessName: string; country: string; countryCode: string; businessCategory: string; industry: string;
  currency: string; fundingTarget: number; fundedAmount: number; fundingStatus: "funded" | "pending";
  description: string; expansionObjectives: readonly string[];
  borrowerImage: string | null; videoUrl: string | null; videoThumbnail: string | null;
  englishSubtitles: string | null; bengaliSubtitles: string | null;
  englishTestimonial: readonly string[]; bengaliTestimonial: readonly string[];
  publicationStatus?: "draft" | "published";
  verificationStatus: "demo" | "pending" | "verified";
  borrowerConsentStatus: "demo" | "pending" | "approved";
  testimonialApprovalStatus: "demo" | "pending" | "approved";
  mediaApprovalStatus: "demo" | "pending" | "approved"; isDemo: boolean;
}
export type StoryEnvironment = Readonly<Record<string, string | undefined>>;
export function demoStoriesAllowed(env: StoryEnvironment, hostname=""): boolean {
  if (["www.auroraxp.io","auroraxp.io","app.auroraxp.io"].includes(hostname.toLowerCase())) return false;
  if (env.DEMO_SUCCESS_STORIES_ENABLED !== "true" || env.VERCEL_ENV === "production") return false;
  if (env.NODE_ENV === "development" && !env.VERCEL_ENV) return ["localhost","127.0.0.1","[::1]"].includes(hostname);
  // The hosting layer must enforce Deployment Protection BEFORE serving the preview.
  // This is an operator assertion, never authentication supplied in a URL.
  return env.VERCEL_ENV === "preview" && env.DEMO_SUCCESS_STORIES_ACCESS_PROTECTED === "true";
}
export function fundingPercentage(story: Pick<SuccessStory, "fundingTarget" | "fundedAmount">): number {
  if (!Number.isFinite(story.fundingTarget) || !Number.isFinite(story.fundedAmount) || story.fundingTarget <= 0) return 0;
  return Math.max(0, Math.min(100, story.fundedAmount / story.fundingTarget * 100));
}
export function formatStoryAmount(amount: number, currency: string): string {
  return currency + " " + new Intl.NumberFormat("en-US", {maximumFractionDigits: 0}).format(amount);
}
export function safeStoryMediaUrl(value: string | null): string | undefined {
  if (!value) return undefined;
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return value;
  try { return new URL(value).protocol === "https:" ? value : undefined; } catch { return undefined; }
}
export function visibleSuccessStories(stories: readonly SuccessStory[], env: StoryEnvironment, hostname=""): SuccessStory[] {
  return stories.filter(story => {
    if (story.fundingStatus !== "funded" || story.fundingTarget <= 0 || story.fundedAmount < story.fundingTarget || fundingPercentage(story) !== 100) return false;
    if (story.isDemo) return story.publicationStatus === "published" || demoStoriesAllowed(env, hostname);
    const hasMedia = Boolean(story.videoUrl || story.videoThumbnail || story.borrowerImage);
    return story.verificationStatus === "verified" && story.borrowerConsentStatus === "approved" &&
      story.testimonialApprovalStatus === "approved" && story.englishTestimonial.length > 0 &&
      (!hasMedia || story.mediaApprovalStatus === "approved");
  });
}
