import type { DestinationPageContent } from "@/data/destinationPages";
import {
  sriLankaPage as baseSriLankaPage,
  sriLankaDepartures,
  getSriLankaLiveDepartures,
  getSriLankaLowestLivePrice,
  sriLankaLowestLivePriceLabel,
  SRI_LANKA_PRICING_TIERS,
  sriLankaCopy,
  sriLankaHeroSectionData,
  sriLankaMoments,
  sriLankaMomentsSectionData,
  sriLankaDays,
  sriLankaItineraryData,
  sriLankaIncluded,
  sriLankaNotIncluded,
  sriLankaPricingNotes,
  sriLankaIncludedSectionData,
  sriLankaDatesSectionData,
  sriLankaTestimonialYoutubeId,
  sriLankaWordsSectionData,
  sriLankaFaqs,
  sriLankaFaqsSectionData,
  sriLankaCtaSectionData,
} from "@/data/sriLanka";

export {
  sriLankaDepartures,
  getSriLankaLiveDepartures,
  getSriLankaLowestLivePrice,
  sriLankaLowestLivePriceLabel,
  SRI_LANKA_PRICING_TIERS,
  sriLankaCopy,
  sriLankaHeroSectionData,
  sriLankaMoments,
  sriLankaMomentsSectionData,
  sriLankaDays,
  sriLankaItineraryData,
  sriLankaIncluded,
  sriLankaNotIncluded,
  sriLankaPricingNotes,
  sriLankaIncludedSectionData,
  sriLankaDatesSectionData,
  sriLankaTestimonialYoutubeId,
  sriLankaWordsSectionData,
  sriLankaFaqs,
  sriLankaFaqsSectionData,
  sriLankaCtaSectionData,
};

/* -------------------------------------------------------------------------- */
/* Consolidated Sri Lanka Landing Page Object                                 */
/* -------------------------------------------------------------------------- */

export const sriLankaLpPage: DestinationPageContent = {
  ...baseSriLankaPage,
  slug: "sri-lanka",
};

export const sriLankaPage = sriLankaLpPage;

