import Image, { type StaticImageData } from "next/image";
import type { ExperienceHeroSectionData } from "@/components/puri/PuriHero";
import type { ItineraryDayItem } from "@/components/puri/PuriItinerary";
import type { IncludedExcludedItem } from "@/components/puri/PuriIncluded";
import type { PuriDatesProps } from "@/components/puri/PuriDates";
import type { PuriWordsProps } from "@/components/puri/PuriWords";
import type { PuriFaqsProps } from "@/components/puri/PuriFaqs";
import type { ExperienceCtaSectionData } from "@/components/puri/PuriCta";
import type { DestinationPageContent, PricingTier } from "@/data/destinationPages";
import type { Faq } from "@/data/faqs";
import { puriGalleryImages } from "@/data/gallery";
import {
  type Departure,
  type PuriMomentCard,
  departureToExperienceDateFields,
  formatDepartureRange,
  formatInr,
} from "@/data/puri";

// Moment Images (placeholder local assets — replace with Sri Lanka assets when exported)
import moments1 from "@/public/sri-lanka/moments-1.webp";
import moments2 from "@/public/sri-lanka/moments-2.webp";
import moments3 from "@/public/sri-lanka/moments-3.webp";
import moments4 from "@/public/sri-lanka/moments-4.webp";
import moments5 from "@/public/sri-lanka/moments-5.webp";
import moments6 from "@/public/sri-lanka/moments-6.webp";

// Itinerary Images (placeholder local assets — replace with Sri Lanka assets when exported)
import itinerary1Big from "@/public/sri-lanka/itinerary-1.webp";
import itinerary1Small from "@/public/sri-lanka/itinerary-1.webp";
import itinerary2Big from "@/public/sri-lanka/itinerary-2.webp";
import itinerary2Small from "@/public/sri-lanka/itinerary-2.webp";
import itinerary3Big from "@/public/sri-lanka/itinerary-3.webp";
import itinerary3Small from "@/public/sri-lanka/itinerary-3.webp";
import itinerary4Big from "@/public/sri-lanka/itinerary-4.webp";
import itinerary4Small from "@/public/sri-lanka/itinerary-4.webp";
import itinerary5Big from "@/public/sri-lanka/itinerary-5.webp";
import itinerary5Small from "@/public/sri-lanka/itinerary-5.webp";
import itinerary6Big from "@/public/sri-lanka/itinerary-6.webp";
import itinerary6Small from "@/public/sri-lanka/itinerary-6.webp";

// Service & Included Icons
import carIcon from "@/public/destinations/car.svg";
import flightIcon from "@/public/destinations/flight.svg";
import foodIcon from "@/public/destinations/food.svg";
import profileIcon from "@/public/destinations/profile.svg";
import ticketsIcon from "@/public/destinations/tickets.svg";
import templeIcon from "@/public/destinations/temple.svg";
import included2 from "@/public/destinations/seaside-view.svg";

// Dates Background Image
import sriLankaDateBgImg from "@/public/experience/puriDatedBg.webp";

/* -------------------------------------------------------------------------- */
/* Departures & Pricing (dates & fares from Figma — update placeholders)      */
/* -------------------------------------------------------------------------- */

export const sriLankaDepartures: Departure[] = [
  {
    id: "sl-slot-1",
    dates: {
      start: { day: "08", month: "Oct", year: "26" },
      end: { day: "11", month: "Nov", year: "26" },
    },
    price: 30000,
    seatsAvailable: "10–15 travellers",
    status: "live",
    origin: "Delhi/NCR",
    duration: "5N/6D",
    note: "BOOK EARLY",
  },
  {
    id: "sl-slot-2",
    dates: {
      start: { day: "08", month: "Oct", year: "26" },
      end: { day: "11", month: "Nov", year: "26" },
    },
    price: 30000,
    seatsAvailable: "10–15 travellers",
    status: "live",
    origin: "Delhi/NCR",
    duration: "5N/6D",
    note: "BOOK EARLY",
  },
  {
    id: "sl-slot-3",
    dates: {
      start: { day: "08", month: "Oct", year: "26" },
      end: { day: "11", month: "Nov", year: "26" },
    },
    price: 30000,
    seatsAvailable: "10–15 travellers",
    status: "live",
    origin: "Delhi/NCR",
    duration: "5N/6D",
    note: "BOOK EARLY",
  },
  {
    id: "sl-slot-4",
    dates: {
      start: { day: "08", month: "Oct", year: "26" },
      end: { day: "11", month: "Nov", year: "26" },
    },
    price: 30000,
    seatsAvailable: "10–15 travellers",
    status: "live",
    origin: "Delhi/NCR",
    duration: "5N/6D",
    note: "GOOD WEATHER",
  },
  {
    id: "sl-slot-5",
    dates: {
      start: { day: "08", month: "Oct", year: "26" },
      end: { day: "11", month: "Nov", year: "26" },
    },
    price: 30000,
    seatsAvailable: "10–15 travellers",
    status: "live",
    origin: "Delhi/NCR",
    duration: "5N/6D",
    note: "GOOD WEATHER",
  },
  {
    id: "sl-slot-6",
    dates: {
      start: { day: "08", month: "Oct", year: "26" },
      end: { day: "11", month: "Nov", year: "26" },
    },
    price: 30000,
    seatsAvailable: "10–15 travellers",
    status: "live",
    origin: "Delhi/NCR",
    duration: "5N/6D",
    note: "GOOD WEATHER",
  },
];

export function getSriLankaLiveDepartures() {
  return sriLankaDepartures.filter((d) => d.status === "live" && d.price != null);
}

export function getSriLankaLowestLivePrice() {
  const prices = getSriLankaLiveDepartures().map((d) => d.price as number);
  return Math.min(...prices);
}

export const sriLankaLowestLivePriceLabel = formatInr(getSriLankaLowestLivePrice());

// Note: Figma screenshot shows ₹35,000 / ₹57,500 (same as Puri placeholder); subtitle updated from Bhubaneswar → Colombo
export const SRI_LANKA_PRICING_TIERS: PricingTier[] = [
  {
    id: "without-flight",
    title: "Without Flights",
    subtitle: "Colombo airport pickup to drop-off",
    price: 30000,
    priceLabel: "₹30,000",
    note: "• Colombo airport pickup to drop-off",
  },
  {
    id: "with-flight",
    title: "With Flights",
    subtitle: "Door-to-door. Fares based on Delhi/NCR",
    price: 50000,
    priceLabel: "₹50,000",
    note: "• Door-to-door. Fares based on Delhi/NCR",
  },
];

/* -------------------------------------------------------------------------- */
/* Hero Section Data                                                          */
/* -------------------------------------------------------------------------- */

export const sriLankaCopy = {
  heroEyebrow: "2N Kandy | 1N Nuwara Eliya | 2N Bentota",
  heroTitle: "Sri Lanka · 5N/6D",
  heroTagline: "Thoughtfully designed for travel after 50.",
  heroBody:
    "A country blessed with a blend of natural beauty and ancient cultural heritage, Sri Lanka offers a rich cultural mix shaped by diverse traditions, predominantly Buddhist. At its heart lie lush landscapes of scenic beauty, while the southern coast opens up to beautiful, sprawling beaches, perfect for leisurely excursions and a rejuvenating escape.",
  heroCaption: "Sri Lanka — 2N Kandy | 1N Nuwara Eliya | 2N Bentota",
  category: "International",
  seoDescription:
    "A 5N/6D journey to Sri Lanka (2N Kandy, 1N Nuwara Eliya, 2N Bentota) for 50+ travellers. 4-star+ stays, sea-facing resort in Bentota, and door-to-door care.",
} as const;

export const sriLankaHeroSectionData: ExperienceHeroSectionData = {
  heading: "Sri Lanka",
  summaryTitle: "Sri Lanka",
  duration: "6 days · 5 nights",
  groupSize: "10–15 travellers",
  tagline: "Thoughtfully designed for travel after 50.",
  body: "A country blessed with a blend of natural beauty and ancient cultural heritage, Sri Lanka offers a rich cultural mix shaped by diverse traditions, predominantly Buddhist. At its heart lie lush landscapes of scenic beauty, while the southern coast opens up to beautiful, sprawling beaches, perfect for leisurely excursions and a rejuvenating escape.",
  // Placeholder local images — replace with Sri Lanka hero images when exported
  images: [
    {
      src: "/sri-lanka/banner-1.webp",
      alt: "Sri Lanka beach coastline",
    },
    {
      src: "/sri-lanka/banner-2.webp",
      alt: "Galle Lighthouse at sunset",
    },
    {
      src: "/sri-lanka/banner-3.webp",
      alt: "Elephants at Pinnawala Elephant Orphanage",
    },
    {
      src: "/sri-lanka/banner-4.webp",
      alt: "Madu Ganga river safari boat",
    },
  ],
  facts: [
    {
      icon: "/destinations/gold-sun.svg",
      label: "6 days · 5 nights",
    },
    {
      icon: "/destinations/gold-hero-people.svg",
      label: "Group Size: 10–15 travellers",
    },
    {
      icon: "/destinations/gold-hero-heart.svg",
      label: "Thoughtfully designed for travel after 50.",
    },
  ],
  highlights: [
    {
      icon: "/destinations/flight.svg",
      title: "Return flights",
      detail: "Origin ↔ Colombo",
    },
    {
      icon: "/destinations/seaside-view.svg",
      title: "4-star & above stay",
      detail: "Sea-facing in Bentota",
    },
    {
      icon: "/destinations/food.svg",
      title: "All 3 meals",
      detail: "Breakfast · Lunch · Dinner",
    },
    {
      icon: "/destinations/tickets.svg",
      title: "Entry tickets & Local guides",
      detail: "Sightseeings where applicable",
    },
    {
      icon: "/destinations/car.svg",
      title: "Door-to-door AC transfers",
      detail: "Home ↔ Airport ↔ Every stop",
    },
    {
      icon: "/destinations/profile.svg",
      title: "Dedicated Sairr host",
      detail: "Taking care of the details, throughout the journey",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Moments Section Data                                                       */
/* -------------------------------------------------------------------------- */

export const sriLankaMoments = [
  {
    id: "kandyan-dance",
    title: "Kandyan Cultural Dance.",
    line: "A comprehensive showcase of Sri Lankan culture full of immersive visuals, music and dance.",
    alt: "Kandyan cultural dance performance",
  },
  {
    id: "pinnawala",
    title: "Pinnawala Elephant Orphanage.",
    line: "Fun and frolic with friendly, captive Elephants and their calves.",
    alt: "Elephants at Pinnawala Elephant Orphanage",
  },
  {
    id: "hanuman-footprint",
    title: "Lord Hanuman's Footprint.",
    line: "Where Lord Hanuman is said to have landed while searching for Sita Maa.",
    alt: "Lord Hanuman's footprint near Seetha Amman Kovil",
  },
  {
    id: "water-sports",
    title: "Water Sports.",
    line: "Go for Kayaking and Scuba Diving at the beaches of Bentota.",
    alt: "Scuba diving and water sports in Bentota",
  },
  {
    id: "madu-ganga",
    title: "Madu Ganga River Safari.",
    line: "An exclusive river safari with water monitor lizards and other aquatic wild-life.",
    alt: "Madu Ganga River Safari",
  },
  {
    id: "galle-fort",
    title: "Galle Fort and Lighthouse.",
    line: "Rustic ancient buildings frozen in time from before the 15th Century.",
    alt: "Galle Fort and Lighthouse",
  },
] as const;

const momentImages: Record<(typeof sriLankaMoments)[number]["id"], StaticImageData> = {
  "kandyan-dance": moments1,
  pinnawala: moments2,
  "hanuman-footprint": moments3,
  "water-sports": moments4,
  "madu-ganga": moments5,
  "galle-fort": moments6,
};

export const sriLankaMomentsSectionData = {
  heading: "Moments that make Sri Lanka",
  cards: sriLankaMoments.map((moment) => ({
    id: moment.id,
    title: moment.title,
    line: moment.line,
    alt: moment.alt,
    image: momentImages[moment.id],
  })) satisfies PuriMomentCard[],
};

/* -------------------------------------------------------------------------- */
/* Itinerary Section Data                                                     */
/* -------------------------------------------------------------------------- */

export const sriLankaDays = [
  {
    day: 1,
    place: "Colombo to Kandy: The Heartland of Sri Lanka",
    desc: "",
    para1:
      "Arrive at Colombo Airport and take a drive through the Sri Lankan countryside to reach Kandy. Check in at a premium hotel, enjoy lunch and take some time to rest. (3–3.5 hrs)\nBegin sightseeing in Kandy.",
    activities1: [
      {
        loc: "Temple of Sacred Tooth Relic",
        desc: "Also called Sri Dalada Maligawa, this Buddhist temple is part of the Sacred City of Kandy, a UNESCO World Heritage site. (1.5–2 hrs)",
      },
      {
        loc: "Kandyan Dance Show",
        desc: "An evening cultural performance showcasing Sri Lanka's traditional dance, music and performing arts from the central areas around Kandy. (1 hr)",
      },
    ],
    para2:
      "Use any extra time available to explore the local scene.\nDinner and an overnight stay in Kandy hotel.",
    activities2: [],
    summary: "",
  },
  {
    day: 2,
    place: "Kandy's Natural Wonders & Gentle Giants",
    desc: "",
    para1:
      "Begin the day with an early breakfast followed by a visit to one of the city's most beautiful green spaces.",
    activities1: [
      {
        loc: "Kandy Botanical Gardens (2.5–3 hrs)",
        desc: "Sri Lanka's largest botanical garden, spanning 147 acres along a loop of the Mahaweli Ganga. Enjoy a calm escape from the busy Kandyan streets.",
      },
    ],
    para2:
      "Return to the hotel for lunch and get ready for an encounter with Sri Lanka's gentle giants.",
    activities2: [
      {
        loc: "Pinnawala Elephant Orphanage (2–3 hrs)",
        desc: "A facility that cares for orphaned and injured elephants. Join a guided tour, watch elephants splash in the river and baby elephants being bottle-fed. Interact with them, feed them fruits, walk alongside and bathe with them.",
      },
      {
        loc: "Kandy Lake (45–60 min)",
        desc: "Take a stroll along the beautiful Kandy Lake.",
      },
    ],
    summary: "Head to the hotel for Dinner and an overnight stay in Kandy.",
  },
  {
    day: 3,
    place: "Through Waterfalls, Tea Estates & the Ramayana Trail",
    desc: "",
    para1: (
      <>
        Leave Kandy behind and head towards Nuwara Eliya, a hill-station
        situated at roughly 6,000 feet, surrounded by tea estates.{" "}
        <strong>
          <em>(2.5–3 hrs)</em>
        </strong>
        {"\n\n"}
        <strong>Along the way:</strong>
      </>
    ),
    activities1: [
      {
        loc: "Ramboda Waterfall (30–45 min)",
        desc: "A 109-metre-tall waterfall along the Panna Oya River, a natural sightseeing spot along the route.",
      },
    ],
    para2: "Stop for Lunch and refreshments.",
    activities2: [
      {
        loc: "Bluefield Tea Factory (45–60 min)",
        desc: "An old Ceylon tea estate. Roam around the plantation and enjoy tea-tastings.",
      },
    ],
    para3:
      "Arrive at the hotel, check-in and take a short rest before heading out to the next location.",
    activities3: [
      {
        loc: "Seetha Amman Kovil (45–60 min)",
        desc: "This temple is linked to Ashoka Vatika, where Lord Hanuman gave Sita Maa Lord Rama's ring. The footprint supposed to be where Lord Hanuman landed is nearby.",
      },
    ],
    summary:
      "Return to the hotel. Explore the streets and markets of Nuwara Eliya.\nEnjoy dinner, before turning in for the night.",
  },
  {
    day: 4,
    place: "Beach Time & Water Sports",
    desc: "",
    para1:
      "Move to the southern coastline of Sri Lanka. Today is the longest day of travel, taking us along a beautiful road to Bentota, a famous beach-resort city. (5.5–6 hrs)",
    activities1: [],
    para2: "",
    activities2: [],
    summary:
      "The rest of the day is set aside for rest and light activities.\nHop into optional Water Sports like Kayaking/Scuba Diving or take walks along the beach.\nHave dinner and call it a day.",
  },
  {
    day: 5,
    place: "Mangroves, Turtles & the Historic Shores of Galle",
    desc: "",
    para1: "Explore the region's waterways and historic coastal heritage.",
    activities1: [
      {
        loc: "Madu Ganga Safari (2–2.5 hrs)",
        desc: "A riverboat safari that takes you through the Mangrove forests of Madu Ganga River. Look out for water monitor lizards, crocodiles and other aquatic wildlife.",
      },
    ],
    para2: "Return for lunch and a short rest, before heading to:",
    activities2: [
      {
        loc: "Victor Hasselblad Sea Turtle Conservation and Research Center (45–60 min)",
        desc: "A sea turtle hatchery, rehabilitation facility, and research project in Kosgoda.",
      },
    ],
    para3:
      "Leave for a drive to Galle, a famous city in Sri Lanka and another popular beach destination.",
    activities3: [
      {
        loc: "Galle Fort/Lighthouse (2.5–3 hrs)",
        desc: "A fusion of Portuguese, Dutch, British and Sri Lankan cultures, Galle is a historic trading port on the Indian Ocean.",
      },
      {
        loc: "Local Markets and Shopping",
        desc: "Browse through the local markets and discover boutiques offering a variety of local products and souvenirs.",
      },
    ],
    summary: "Return to Bentota and rest for the night after dinner.",
  },
  {
    day: 6,
    place: "Until We Meet Again: Departure from Sri Lanka",
    desc: "",
    para1: "",
    activities1: [],
    para2: "",
    activities2: [],
    summary:
      "As the journey comes to an end, it's time to head back to Colombo.\nLeave early for the airport, accompanied by a Sairr Host. Recount stories and leave with a gallery full of memorable photos.\n\nTill the next time. Hopefully soon.",
  },
] as const;

const itineraryImagesByDay: Record<
  number,
  { image: StaticImageData; smallImage: StaticImageData }
> = {
  1: { image: itinerary1Big, smallImage: itinerary1Small },
  2: { image: itinerary2Big, smallImage: itinerary2Small },
  3: { image: itinerary3Big, smallImage: itinerary3Small },
  4: { image: itinerary4Big, smallImage: itinerary4Small },
  5: { image: itinerary5Big, smallImage: itinerary5Small },
  6: { image: itinerary6Big, smallImage: itinerary6Small },
};

const serviceIcons = {
  car: carIcon,
  flight: flightIcon,
  host: profileIcon,
  transfers: carIcon,
  tickets: ticketsIcon,
  temple: templeIcon,
  meals: foodIcon,
} as const;

type IncludedRow = readonly [keyof typeof serviceIcons, string, string];

const includedByDay: Record<number, readonly IncludedRow[]> = {
  1: [
    ["car", "Home pickup", ""],
    ["flight", "Flight", ""],
    ["host", "Dedicated host", ""],
    ["transfers", "Transfers", ""],
    ["tickets", "Entry tickets", ""],
    ["host", "Local guide", ""],
    ["meals", "", "Lunch and Dinner"],
  ],
  2: [
    ["host", "Dedicated host", ""],
    ["transfers", "Transfers", ""],
    ["tickets", "Entry tickets", ""],
    ["meals", "", "Breakfast · Lunch · Dinner"],
  ],
  3: [
    ["host", "Dedicated host", ""],
    ["transfers", "Transfers", ""],
    ["tickets", "Guide & entry tickets", ""],
    ["meals", "", "Breakfast · Lunch · Dinner"],
  ],
  4: [
    ["host", "Dedicated host", ""],
    ["transfers", "Transfers", ""],
    ["meals", "", "Breakfast · Lunch · Dinner"],
  ],
  5: [
    ["host", "Dedicated host", ""],
    ["transfers", "Transfers", ""],
    ["tickets", "Guide & entry tickets", ""],
    ["meals", "", "Breakfast · Lunch · Dinner"],
  ],
  6: [
    ["host", "Dedicated host", ""],
    ["meals", "", "Breakfast"],
    ["transfers", "Transfers", ""],
    ["flight", "Flight", ""],
  ],
};

function ServiceIcon({ src }: { src: StaticImageData }) {
  const isProfile = src === profileIcon;
  return (
    <Image
      src={src}
      alt=""
      width={22}
      height={22}
      className={
        isProfile ? "size-[14px] object-contain" : "size-[22px] object-contain"
      }
      aria-hidden
    />
  );
}

export const sriLankaItineraryData: ItineraryDayItem[] = sriLankaDays.map((day) => {
  const media = itineraryImagesByDay[day.day];
  const includedRows = includedByDay[day.day];

  return {
    day: day.day,
    location: day.place,
    desc: day.desc,
    para1: day.para1,
    para2: day.para2,
    para3: "para3" in day ? day.para3 : undefined,
    summary: day.summary,
    activities1: day.activities1,
    activities2: day.activities2,
    activities3: "activities3" in day ? day.activities3 : undefined,
    image: media.image,
    smallImage: media.smallImage,
    included: includedRows.map(([iconKey, title, details]) => ({
      icon: <ServiceIcon src={serviceIcons[iconKey]} />,
      title,
      details,
    })),
  };
});

/* -------------------------------------------------------------------------- */
/* What's Included Section Data                                               */
/* -------------------------------------------------------------------------- */

export const sriLankaIncluded = [
  {
    id: "flights",
    icon: "plane" as const,
    text: "Return flights from your origin city to Colombo (for flight inclusive bookings only)",
  },
  {
    id: "stay",
    icon: "building" as const,
    text: "5 nights in 4-star & above hotels or resorts (2N in Kandy, 1N in Nuwara Eliya, 2N in Bentota), including a sea-facing beach-resort stay in Bentota",
  },
  {
    id: "meals",
    icon: "plate" as const,
    text: "Breakfast, lunch and dinner throughout the journey, at hotels or curated restaurants",
  },
  {
    id: "transfers",
    icon: "car" as const,
    text: "Door-to-door transfers in private AC vehicles, including home ↔ airport transfers",
  },
  {
    id: "ticket",
    icon: "ticket" as const,
    text: "Entry tickets for all the sightseeing wherever required",
  },
  {
    id: "guides",
    icon: "person" as const,
    text: "Local guide at key sites like Sacred Tooth Relic temple, Seetha Amman Kovil temple & Galle Fort",
  },
  {
    id: "coordinator",
    icon: "person" as const,
    text: "A dedicated Sairr host throughout the journey, with round-the-clock support whenever you need it",
  },
] as const;

export const sriLankaNotIncluded =
  `Personal shopping and tips · Room service / in-room dining · Temple offerings and donations · Alcohol and mini-bar · Water Sports, Madu Ganga Safari and other optional activities (Feeding Elephants, etc) · Any activities or services not mentioned in "What's Included"`;

export const sriLankaPricingNotes = [
  "Price per person, based on double occupancy",
  "Price based on flight fares from Delhi/NCR",
  "Prices for other origin cities may vary with flight fares",
  "Prices across dates may vary by season",
  "Early booking recommended for better pricing",
  "Reserve your spot @ ₹0, pay only once your departure is confirmed",
] as const;

const includedIcons = [
  flightIcon,
  included2,
  foodIcon,
  carIcon,
  ticketsIcon,
  profileIcon,
  profileIcon,
];

function itemIcon(src: StaticImageData, index: number) {
  const isSmall = index === 0 || index === 5 || index === 6;
  return (
    <Image
      src={src}
      alt=""
      width={40}
      height={40}
      className={isSmall ? "size-5 object-contain" : "size-10 object-contain"}
      aria-hidden
    />
  );
}

export const sriLankaIncludedSectionData = {
  heading: "",
  para: "",
  included: sriLankaIncluded.map(
    (item, index): IncludedExcludedItem => ({
      icon: itemIcon(includedIcons[index], index),
      text: item.text,
    }),
  ),
  excluded: sriLankaNotIncluded.split(" · ").map(
    (text): IncludedExcludedItem => ({
      text: text.trim(),
    }),
  ),
};

/* -------------------------------------------------------------------------- */
/* Dates Section Data                                                         */
/* -------------------------------------------------------------------------- */

const liveCards = getSriLankaLiveDepartures().map((departure) => {
  const { dateRange, year } = departureToExperienceDateFields(departure.dates);

  return {
    id: departure.id,
    dateRange,
    year,
    bookingDates: departure.dates,
    duration: departure.duration,
    travellers: departure.seatsAvailable,
    price: departure.price != null ? formatInr(departure.price) : undefined,
    note: departure.note,
    selected: false,
  };
});

const upcomingDeparture = sriLankaDepartures.find((d) => d.status === "upcoming");

export const sriLankaDatesSectionData: PuriDatesProps = {
  id: "dates",
  heading: "Choose Your Dates",
  cardsData: liveCards,
  upcomingBar: upcomingDeparture
    ? { label: formatDepartureRange(upcomingDeparture.dates) }
    : undefined,
  pricingNotes: [...sriLankaPricingNotes],
  backgroundImage: sriLankaDateBgImg,
};

/* -------------------------------------------------------------------------- */
/* Words & Testimonials Data                                                  */
/* -------------------------------------------------------------------------- */

export const sriLankaTestimonialYoutubeId =
  "https://youtu.be/tB0D96AZFdw?si=U1EPNnOs6QgkGJLj";

export const sriLankaWordsSectionData: PuriWordsProps = {
  heading: "Sri Lanka with Sairr, in their words",
  para: "",
  videoUrl: sriLankaTestimonialYoutubeId,
  videoTitle: "Sri Lanka traveller film",
  thumbnail: "/destinations/purivideothumbnail.webp",
};

/* -------------------------------------------------------------------------- */
/* FAQs Section Data                                                          */
/* -------------------------------------------------------------------------- */

export const sriLankaFaqs: Faq[] = [
  {
    question: "What's included in the trip?",
    answer:
      "Return flights from your origin city (if you choose flights inclusive bookings), 4-star & above stays at all overnight locations along with sea-facing accommodation in Bentota, local guides and entry tickets at Temples and for all sightseeing, all meals at hotels or carefully curated restaurants, and door-to-door transfers in private AC vehicles.\nNot included: personal shopping, temple offerings, room service, liquor, the mini-bar, water activities & madu ganga safari",
  },
  {
    question: "What's the pace of the trip like?",
    answer:
      "Unhurried, by design. This is a trip built for the way you travel after 50, not a race through a checklist. We keep it to a comfortable pace with rest built into every day, so there's always time to enjoy where you are, not just get through it.",
  },
  {
    question: "What's the sightseeing experience like?",
    answer:
      "We don't believe sightseeing should mean arriving, taking a photo, and moving on. From the Temple of the Sacred Tooth Relic and Seetha Amman Kovil to Galle Fort and the Bluefield Tea Factory, key stops are guided with local experts sharing the stories, history and significance behind each place.",
  },
  {
    question: "What kind of stay can I expect in Sri Lanka?",
    answer:
      "All our stays in Kandy, Nuwara Eliya and Bentota are at 4-star & above properties, vetted by our on-ground team for food, service, room quality, location and overall experience. In Bentota, you stay at a sea-facing beach resort so you can enjoy the ocean even when you're back at the hotel.",
  },
  {
    question: "Is the Sri Lanka trip only for travellers over 50?",
    answer:
      "Sri Lanka group trips are designed for travellers over 50: people at a similar stage of life, moving at a similar pace. We also run private trips where a family or a group of friends, across ages, can travel together with the same standard of planning and care.",
  },
  {
    question: "What's the group size for the Sri Lanka trip?",
    answer:
      "Our scheduled Sri Lanka trips for travellers over 50 typically have 10–15 people. We keep our groups small enough to feel personal, without becoming a large tour group.\nFor private Sri Lanka trips, we typically recommend 10 or more travellers to deliver the same standard of experience and service. Smaller groups are welcome too — just get in touch and we'll work out what's best for you.",
  },
  {
    question: "Does Sairr only offer group Sri Lanka trips?",
    answer:
      "No. Our group Sri Lanka trips run on scheduled dates and durations for travellers over 50, with itineraries designed around what works best for them.\nWe also do private Sri Lanka trips, where a family or a group of friends, across ages, can travel together on dates and for as long as suits them.",
  },
  {
    question: "Can I travel solo to Sri Lanka with Sairr?",
    answer:
      "Yes. You join as an individual, alongside others at a similar stage of life, all discovering a new place together. A Sairr host is with the group the whole way, coordinating the trip, so you're never really on your own.",
  },
  {
    question: "Can I customize the Sri Lanka trip?",
    answer:
      "Yes, if you're travelling privately with friends or family. We can tailor the trip around your dates, interests and preferred duration, while keeping the same standard of planning and care.\nOur group trips to Sri Lanka aren't individually tailored; they're thoughtfully designed around the right pace and experiences for travellers over 50.",
  },
  {
    question: "What happens after I submit the form?",
    answer:
      "One of our travel experts will personally reach out to you, to confirm availability, answer your questions, and help you plan the next steps.",
  },
  {
    question: "What is the payment & cancellation policy?",
    answer: (
      <div className="space-y-3 text-sm leading-relaxed sm:text-[0.95rem] sm:leading-[1.7]">
        <h4 className="font-heading text-sm font-semibold text-charcoal sm:text-base">
          Payment Policy
        </h4>
        <p>
          Secure your spot at no cost and pay only once the trip is confirmed.
          Once your departure meets the minimum group size and is confirmed to
          run, we collect a 50% advance to secure your flights, stay, transport
          and other arrangements. We&apos;ll keep you updated on your
          departure&apos;s status until then.
        </p>
        <p>
          The remaining 50% is due 21 days before departure. If you book within
          21 days of departure, full payment is required upfront.
        </p>
        <p>
          Please note: If the balance payment is not received by the due date,
          the booking will be treated as a cancellation as of that date, and the
          cancellation charges applicable at that time will apply.
        </p>
        <h4 className="font-heading text-sm font-semibold text-charcoal sm:text-base border-t border-charcoal/10 pt-3">
          Cancellation Policy
        </h4>
        <ul className="list-disc space-y-1.5 pl-5 marker:text-charcoal/60">
          <li>
            30 days or more before departure: Full refund, minus any applicable
            flight cancellation charges.
          </li>
          <li>
            15–29 days before departure: 50% of the trip cost is retained as a
            cancellation fee.
          </li>
          <li>
            8–14 days before departure: 75% of the trip cost is retained as a
            cancellation fee.
          </li>
          <li>7 days or less before departure: The trip cost is non-refundable.</li>
        </ul>
      </div>
    ),
  },
];

export const sriLankaFaqsSectionData: PuriFaqsProps = {
  heading: "FAQs – Frequently asked questions",
  faqData: sriLankaFaqs,
};

/* -------------------------------------------------------------------------- */
/* CTA Section Data                                                           */
/* -------------------------------------------------------------------------- */

export const sriLankaCtaSectionData: ExperienceCtaSectionData = {
  heading: "Ready for a few good days in Sri Lanka?",
  para: "Pick your dates, and we'll take it from there.",
  primaryCtaLabel: "I'm Interested",
  whatsappLabel: "WhatsApp us",
  whatsappMessage: "Hi Sairr — I'm interested in the Sri Lanka journey.",
};

/* -------------------------------------------------------------------------- */
/* Consolidated Sri Lanka Page Object                                         */
/* -------------------------------------------------------------------------- */

export const sriLankaPage: DestinationPageContent = {
  slug: "sri-lanka",
  title: `${sriLankaCopy.heroTitle} — ${sriLankaCopy.heroTagline}`,
  description: sriLankaCopy.seoDescription,
  jsonLdName: "Sri Lanka",
  offerPrice: "35000",
  stickyPriceLabel: "₹35,000",
  pricingTiers: SRI_LANKA_PRICING_TIERS,
  notifyDestination: "Sri Lanka",
  hero: sriLankaHeroSectionData,
  moments: sriLankaMomentsSectionData,
  itineraryHeading: "Itinerary",
  itinerary: sriLankaItineraryData,
  included: sriLankaIncludedSectionData,
  dates: sriLankaDatesSectionData,
  words: sriLankaWordsSectionData,
  faqs: sriLankaFaqsSectionData,
  gallery: {
    heading: "A few frames from the journey",
    para: "",
    images: puriGalleryImages,
  },
  cta: sriLankaCtaSectionData,
};
