export type Lang = "bn" | "en";

const en = {
  tagline: "Bangladesh Public Safety & Community Alert Network",
  emergency: "Emergency help: call 999",
  disclaimer: "This platform does not replace police, fire service, ambulance or other official emergency response. In immediate danger, call 999.",
  alerts: "Verified public alerts",
  noAlerts: "Alert data is not connected yet. An empty list does not mean any area is safe.",
  missing: "Missing-person notices",
  noMissing: "No notices are connected yet. A notice appears only after consent, identity and case checks.",
  levels: "What the alert levels mean",
  red: "Red: urgent, verified risk.",
  yellow: "Yellow: caution. The situation may still be developing.",
  green: "Green: no verified alert listed. This does not guarantee safety.",
  map: "District map and search",
  mapNote: "Arrives in Phase 2, using sourced data for all 64 districts.",
  report: "Report a concern",
  reportNote: "Secure private reporting is not open yet. Do not send sensitive information through this prototype.",
};

const bn: typeof en = {
  tagline: "বাংলাদেশ জননিরাপত্তা ও কমিউনিটি সতর্কতা নেটওয়ার্ক",
  emergency: "জরুরি সহায়তা: ৯৯৯ নম্বরে কল করুন",
  disclaimer: "এই প্ল্যাটফর্ম পুলিশ, ফায়ার সার্ভিস, অ্যাম্বুলেন্স বা অন্য কোনো সরকারি জরুরি সেবার বিকল্প নয়। তাৎক্ষণিক বিপদে ৯৯৯ নম্বরে কল করুন।",
  alerts: "যাচাইকৃত জনসতর্কতা",
  noAlerts: "সতর্কতার তথ্য এখনো যুক্ত হয়নি। তালিকা খালি থাকার অর্থ কোনো এলাকা নিরাপদ, তা নয়।",
  missing: "নিখোঁজ ব্যক্তির বিজ্ঞপ্তি",
  noMissing: "এখনো কোনো বিজ্ঞপ্তি যুক্ত হয়নি। সম্মতি, পরিচয় ও কেস যাচাইয়ের পরই বিজ্ঞপ্তি প্রকাশ হবে।",
  levels: "সতর্কতার স্তরগুলোর অর্থ",
  red: "লাল: জরুরি, যাচাইকৃত ঝুঁকি।",
  yellow: "হলুদ: সাবধান থাকুন। পরিস্থিতি এখনো পরিবর্তনশীল হতে পারে।",
  green: "সবুজ: কোনো যাচাইকৃত সতর্কতা তালিকায় নেই। এটি নিরাপত্তার নিশ্চয়তা নয়।",
  map: "জেলা মানচিত্র ও অনুসন্ধান",
  mapNote: "দ্বিতীয় ধাপে ৬৪ জেলার সূত্রভিত্তিক তথ্যসহ যুক্ত হবে।",
  report: "উদ্বেগের বিষয় জানান",
  reportNote: "নিরাপদ গোপন রিপোর্টিং এখনো চালু হয়নি। এই প্রোটোটাইপে কোনো সংবেদনশীল তথ্য পাঠাবেন না।",
};

export const dict = { en, bn };
