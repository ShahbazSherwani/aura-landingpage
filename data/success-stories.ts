import type {SuccessStory} from "../lib/success-stories";

// Curated presentation data only. No API, platform totals, or financial records.
export const successStories: readonly SuccessStory[] = [{
  id: "demo-spices-retail", campaignId: null, campaignSlug: "demo-spices-retail-expansion",
  campaignTitle: "Spices Retail Business Expansion", borrowerName: "Rakib", businessName: "Spices Retail Business",
  country: "Bangladesh", countryCode: "BD", industry: "Retail & Consumer Goods",
  businessCategory: "Spices Retail and Distribution", currency: "AP",
  fundingTarget: 500000, fundedAmount: 500000, fundingStatus: "funded",
  description: "Supporting a spices retail entrepreneur from Bangladesh with business expansion, increased inventory, diversified product offerings and access to more customers.",
  expansionObjectives: ["Increase spices inventory", "Introduce new products", "Expand retail operations", "Strengthen supplier relationships", "Reach more customers", "Support sustainable business growth"],
  borrowerImage: null, videoUrl: null, videoThumbnail: null, englishSubtitles: null, bengaliSubtitles: null,
  englishTestimonial: [
    "Assalamu Alaikum!",
    "I sincerely thank Aurora Platform for supporting my spices retail business with 500,000 Aurora Points. This assistance will help me improve my inventory, expand my products, and serve more customers.",
    "I am truly grateful for this opportunity. Thank you, Aurora Platform, for supporting small entrepreneurs like me!",
    "— Rakib"
  ],
  bengaliTestimonial: [
    "আসসালামু আলাইকুম!",
    "আমার মসলার ব্যবসায় ৫০০,০০০ অরোরা পয়েন্ট দিয়ে সহায়তা করার জন্য অরোরা প্ল্যাটফর্মকে আন্তরিক ধন্যবাদ। এই সহায়তা আমার ব্যবসার পণ্যের মজুদ বাড়াতে, নতুন পণ্য যুক্ত করতে এবং আরও বেশি গ্রাহকের কাছে পৌঁছাতে সাহায্য করবে।",
    "এই সুযোগের জন্য আমি সত্যিই কৃতজ্ঞ। আমার মতো ক্ষুদ্র উদ্যোক্তাদের পাশে থাকার জন্য অরোরা প্ল্যাটফর্মকে অসংখ্য ধন্যবাদ!",
    "— রাকিব"
  ],
  publicationStatus: "published",
  verificationStatus: "demo", borrowerConsentStatus: "demo",
  testimonialApprovalStatus: "demo", mediaApprovalStatus: "demo", isDemo: true
}];
