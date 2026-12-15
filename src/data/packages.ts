import type { PackageCategory, TravelPackage, TravelStyle, DurationBand } from "@/types/travel";
import { img } from "./images";

/**
 * SAMPLE PACKAGES — editable examples, not confirmed commercial offers.
 * No prices are shown anywhere on the site; every package leads to a quote.
 * Inclusions and exclusions are typical starting points and must be
 * confirmed by the Khejri Journeys team for each quotation.
 */

export const categoryLabels: Record<PackageCategory, string> = {
  "rajasthan-tours": "Rajasthan Tours",
  "golden-triangle-tours": "Golden Triangle Tours",
  "heritage-and-culture": "Heritage and Culture",
  "luxury-journeys": "Luxury Journeys",
  "wildlife-and-nature": "Wildlife and Nature",
  "spiritual-journeys": "Spiritual Journeys",
  "customised-tours": "Customised Tours",
};

export const styleLabels: Record<TravelStyle, string> = {
  private: "Private",
  luxury: "Luxury",
  cultural: "Cultural",
  family: "Family",
  "slow-travel": "Slow travel",
  adventure: "Adventure",
};

export const durationBands: Record<DurationBand, { label: string; min: number; max: number }> = {
  short: { label: "Up to 7 days", min: 0, max: 7 },
  medium: { label: "8–10 days", min: 8, max: 10 },
  long: { label: "11+ days", min: 11, max: 99 },
};

const standardInclusions = [
  "Accommodation in hand-picked hotels or heritage stays",
  "Daily breakfast",
  "Private air-conditioned car with an experienced driver throughout",
  "Airport or station arrival and departure transfers",
  "English-speaking local guides for sightseeing",
  "Trip support on WhatsApp throughout your journey",
];

const standardExclusions = [
  "International flights and Indian visa fees",
  "Monument entrance fees, unless agreed in your quotation",
  "Lunches, dinners and drinks not mentioned in the itinerary",
  "Travel insurance (strongly recommended)",
  "Tips, porterage and personal expenses",
];

const standardCustomisation = [
  "Add or remove nights in any city",
  "Upgrade to palace or boutique heritage hotels",
  "Add experiences such as cooking classes, village visits or photography walks",
  "Adjust the pace for families, older travellers or slow travel",
  "Combine with Kerala, Varanasi or other regions",
];

const commonFaqs = [
  {
    question: "Can this itinerary be customised?",
    answer:
      "Yes. Every journey is planned privately for you, so the route, pace, hotels and experiences can all be adjusted.",
  },
  {
    question: "Why is there no price shown?",
    answer:
      "Costs depend on your dates, hotel style, group size and the experiences you choose. Share a few details and we will send a personalised quotation.",
  },
  {
    question: "Is this a group tour?",
    answer: "No. Our journeys are private — just you and your travelling companions, with your own car and driver.",
  },
];

function travelInfo(days: number, nights: number, start: string, end: string) {
  return [
    { label: "Duration", value: `${days} days / ${nights} nights` },
    { label: "Starts", value: start },
    { label: "Ends", value: end },
    { label: "Travel style", value: "Private, with car and driver" },
    { label: "Best season", value: "October to March (other months on request)" },
    { label: "Pricing", value: "On request — personalised quotation" },
  ];
}

export const packages: TravelPackage[] = [
  {
    slug: "royal-rajasthan-journey",
    name: "Royal Rajasthan Journey",
    tagline: "Pink, blue and white — three royal cities.",
    days: 8,
    nights: 7,
    destinationSlugs: ["jaipur", "jodhpur", "udaipur"],
    route: ["Jaipur", "Jodhpur", "Udaipur"],
    categories: ["rajasthan-tours", "heritage-and-culture"],
    primaryCategory: "rajasthan-tours",
    styles: ["private", "cultural", "family"],
    summary: "Forts, palaces and bazaars across Rajasthan's three great royal cities, at a comfortable pace.",
    overview: [
      "A classic first journey through Rajasthan. Begin in Jaipur, our home city, continue west to the blue lanes of Jodhpur and finish beside the lakes of Udaipur.",
      "Days are balanced between guided sightseeing and free time, with scenic drives through the Rajasthan countryside between cities.",
    ],
    highlights: [
      "Amber Fort and Jaipur's old-city bazaars",
      "Mehrangarh Fort and a Blue City walk in Jodhpur",
      "A sunset boat ride on Lake Pichola",
      "A stop at the Ranakpur Jain temples en route to Udaipur",
    ],
    itinerary: [
      { day: 1, title: "Arrive in Jaipur", location: "Jaipur", description: "Private transfer to your hotel. Time to rest, then an optional evening walk to see the old city lit up.", overnight: "Jaipur" },
      { day: 2, title: "Forts and palaces", location: "Jaipur", description: "Morning at Amber Fort, then the City Palace, Jantar Mantar and the façade of Hawa Mahal.", highlights: ["Amber Fort", "City Palace"], overnight: "Jaipur" },
      { day: 3, title: "Jaipur's craft quarters", location: "Jaipur", description: "Visit block-printing and gem-cutting workshops, then explore the bazaars at your own pace.", overnight: "Jaipur" },
      { day: 4, title: "Drive to Jodhpur", location: "Jaipur → Jodhpur", description: "Travel west through rural Rajasthan. Evening at leisure beneath the fort.", overnight: "Jodhpur" },
      { day: 5, title: "Mehrangarh and the Blue City", location: "Jodhpur", description: "Explore Mehrangarh Fort and Jaswant Thada, then walk the blue lanes and stepwells of the old city.", overnight: "Jodhpur" },
      { day: 6, title: "Via Ranakpur to Udaipur", location: "Jodhpur → Udaipur", description: "Drive through the Aravalli hills, stopping at the marble temples of Ranakpur.", overnight: "Udaipur" },
      { day: 7, title: "Udaipur's lakes and palaces", location: "Udaipur", description: "Visit the City Palace, stroll the old city and take a private boat on Lake Pichola at sunset.", overnight: "Udaipur" },
      { day: 8, title: "Depart Udaipur", location: "Udaipur", description: "Transfer to the airport for your onward journey." },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
    travelInfo: travelInfo(8, 7, "Jaipur", "Udaipur"),
    customisation: standardCustomisation,
    faqs: commonFaqs,
    heroImage: img("pkg-royal-rajasthan"),
    gallery: [img("pkg-royal-rajasthan-1"), img("pkg-royal-rajasthan-2"), img("pkg-royal-rajasthan-3")],
    featured: true,
    isSample: true,
  },
  {
    slug: "golden-triangle-escape",
    name: "Golden Triangle Escape",
    tagline: "Delhi, Agra and Jaipur in one graceful loop.",
    days: 6,
    nights: 5,
    destinationSlugs: ["delhi", "agra", "jaipur"],
    route: ["Delhi", "Agra", "Jaipur"],
    categories: ["golden-triangle-tours", "heritage-and-culture"],
    primaryCategory: "golden-triangle-tours",
    styles: ["private", "cultural", "family"],
    summary: "India's best-known route — Mughal monuments, the Taj Mahal at sunrise and the Pink City.",
    overview: [
      "The ideal introduction to India for first-time visitors. In under a week you will see the Taj Mahal, the monuments of Delhi and the forts and bazaars of Jaipur.",
      "We time each visit to avoid the busiest hours, so the classic sights still feel personal.",
    ],
    highlights: ["Old Delhi walk with a local guide", "Taj Mahal at sunrise", "Fatehpur Sikri en route to Jaipur", "Amber Fort and the City Palace"],
    itinerary: [
      { day: 1, title: "Arrive in Delhi", location: "Delhi", description: "Private transfer from the airport. Rest after your flight.", overnight: "Delhi" },
      { day: 2, title: "Old and New Delhi", location: "Delhi", description: "Morning walk through Old Delhi's lanes and markets; afternoon at Humayun's Tomb and Qutub Minar.", overnight: "Delhi" },
      { day: 3, title: "Drive to Agra", location: "Delhi → Agra", description: "Expressway drive to Agra. Afternoon at Agra Fort; sunset view of the Taj from Mehtab Bagh.", overnight: "Agra" },
      { day: 4, title: "Taj Mahal at sunrise", location: "Agra → Jaipur", description: "Visit the Taj Mahal at opening, then drive to Jaipur via Fatehpur Sikri.", overnight: "Jaipur" },
      { day: 5, title: "Jaipur", location: "Jaipur", description: "Amber Fort in the morning, then the City Palace and the bazaars.", overnight: "Jaipur" },
      { day: 6, title: "Depart", location: "Jaipur", description: "Transfer to Jaipur airport, or drive back to Delhi for your flight home." },
    ],
    inclusions: standardInclusions,
    exclusions: standardExclusions,
    travelInfo: travelInfo(6, 5, "Delhi", "Jaipur or Delhi"),
    customisation: standardCustomisation,
    faqs: commonFaqs,
    heroImage: img("pkg-golden-triangle"),
    gallery: [img("pkg-golden-triangle-1"), img("pkg-golden-triangle-2"), img("pkg-golden-triangle-3")],
    featured: true,
    isSample: true,
  },
  {
    slug: "rajasthan-desert-trails",
    name: "Rajasthan Desert Trails",
    tagline: "Into the golden Thar.",
    days: 7,
    nights: 6,
    destinationSlugs: ["jaipur", "jodhpur", "jaisalmer"],
    route: ["Jaipur", "Jodhpur", "Jaisalmer"],
    categories: ["rajasthan-tours", "heritage-and-culture"],
    primaryCategory: "rajasthan-tours",
    styles: ["private", "adventure", "cultural"],
    summary: "From the Pink City to the golden fort of Jaisalmer, with a night beneath desert skies.",
    overview: [
      "This journey heads west from Jaipur into the Thar desert, ending at Jaisalmer's sandstone fort.",
      "A night at a desert camp — with dunes at sunset and a sky full of stars — is the highlight for many travellers.",
    ],
    highlights: ["Jaipur's forts and bazaars", "Mehrangarh Fort, Jodhpur", "Jaisalmer's living fort", "Sunset dunes and a desert camp"],
    itinerary: [
      { day: 1, title: "Arrive in Jaipur", location: "Jaipur", description: "Private transfer and a gentle first evening.", overnight: "Jaipur" },
      { day: 2, title: "Jaipur sightseeing", location: "Jaipur", description: "Amber Fort, City Palace and an old-city walk.", overnight: "Jaipur" },
      { day: 3, title: "Drive to Jodhpur", location: "Jaipur → Jodhpur", description: "Across rural Rajasthan to the Blue City.", overnight: "Jodhpur" },
      { day: 4, title: "Jodhpur", location: "Jodhpur", description: "Mehrangarh Fort and the blue lanes of the old city.", overnight: "Jodhpur" },
      { day: 5, title: "Onward to Jaisalmer", location: "Jodhpur → Jaisalmer", description: "Drive deeper into the desert. Evening at Gadisar Lake.", overnight: "Jaisalmer" },
      { day: 6, title: "Fort and dunes", location: "Jaisalmer", description: "Morning in the fort and havelis; afternoon to the dunes for sunset and a night at a desert camp.", overnight: "Desert camp" },
      { day: 7, title: "Depart", location: "Jaisalmer", description: "Return to Jaisalmer for your onward train, flight or drive." },
    ],
    inclusions: [...standardInclusions, "One night at a desert camp with dinner"],
    exclusions: standardExclusions,
    travelInfo: travelInfo(7, 6, "Jaipur", "Jaisalmer"),
    customisation: standardCustomisation,
    faqs: commonFaqs,
    heroImage: img("pkg-desert-trails"),
    gallery: [img("pkg-desert-trails-1"), img("pkg-desert-trails-2"), img("pkg-desert-trails-3")],
    featured: true,
    isSample: true,
  },
  {
    slug: "grand-rajasthan-tour",
    name: "The Grand Rajasthan Tour",
    tagline: "Rajasthan, end to end.",
    days: 12,
    nights: 11,
    destinationSlugs: ["jaipur", "pushkar", "jodhpur", "jaisalmer", "udaipur"],
    route: ["Jaipur", "Pushkar", "Jodhpur", "Jaisalmer", "Udaipur"],
    categories: ["rajasthan-tours", "heritage-and-culture"],
    primaryCategory: "rajasthan-tours",
    styles: ["private", "cultural", "slow-travel"],
    summary: "Five cities, a desert night and a lakeside finale — Rajasthan in depth.",
    overview: [
      "For travellers with time to explore. This journey links Rajasthan's royal cities with the holy town of Pushkar and the desert around Jaisalmer.",
      "Longer stays mean fewer early starts and more room for unplanned discoveries.",
    ],
    highlights: ["Pushkar's lake and ghats", "Jaisalmer's fort and desert camp", "Mehrangarh Fort", "Udaipur's lakes and palaces"],
    itinerary: [
      { day: 1, title: "Arrive in Jaipur", location: "Jaipur", description: "Private transfer and time to settle in.", overnight: "Jaipur" },
      { day: 2, title: "Jaipur's forts", location: "Jaipur", description: "Amber and Nahargarh forts, City Palace.", overnight: "Jaipur" },
      { day: 3, title: "Jaipur at your pace", location: "Jaipur", description: "Craft workshops and bazaars, or a cooking session with a local family.", overnight: "Jaipur" },
      { day: 4, title: "To Pushkar", location: "Jaipur → Pushkar", description: "Drive to Pushkar; evening prayers at the lake.", overnight: "Pushkar" },
      { day: 5, title: "To Jodhpur", location: "Pushkar → Jodhpur", description: "Morning at the ghats, then on to the Blue City.", overnight: "Jodhpur" },
      { day: 6, title: "Jodhpur", location: "Jodhpur", description: "Mehrangarh Fort and an old-city walk.", overnight: "Jodhpur" },
      { day: 7, title: "To Jaisalmer", location: "Jodhpur → Jaisalmer", description: "Drive across the desert to the Golden City.", overnight: "Jaisalmer" },
      { day: 8, title: "Jaisalmer Fort", location: "Jaisalmer", description: "Fort, Jain temples and the carved havelis.", overnight: "Jaisalmer" },
      { day: 9, title: "Desert night", location: "Thar desert", description: "Dunes at sunset and a night at a desert camp.", overnight: "Desert camp" },
      { day: 10, title: "Long drive to Udaipur", location: "Jaisalmer → Udaipur", description: "A full travel day, broken into comfortable stages — or fly, if schedules allow.", overnight: "Udaipur" },
      { day: 11, title: "Udaipur", location: "Udaipur", description: "City Palace and a sunset boat on Lake Pichola.", overnight: "Udaipur" },
      { day: 12, title: "Depart", location: "Udaipur", description: "Transfer to the airport." },
    ],
    inclusions: [...standardInclusions, "One night at a desert camp with dinner"],
    exclusions: standardExclusions,
    travelInfo: travelInfo(12, 11, "Jaipur", "Udaipur"),
    customisation: standardCustomisation,
    faqs: commonFaqs,
    heroImage: img("pkg-grand-rajasthan"),
    gallery: [img("pkg-grand-rajasthan-1"), img("pkg-grand-rajasthan-2"), img("pkg-grand-rajasthan-3")],
    featured: true,
    isSample: true,
  },
  {
    slug: "wildlife-and-royal-heritage",
    name: "Wildlife and Royal Heritage",
    tagline: "Tiger country and the Taj.",
    days: 7,
    nights: 6,
    destinationSlugs: ["jaipur", "ranthambore", "agra"],
    route: ["Jaipur", "Ranthambore", "Agra"],
    categories: ["wildlife-and-nature", "heritage-and-culture"],
    primaryCategory: "wildlife-and-nature",
    styles: ["private", "adventure", "family"],
    summary: "Jeep safaris in Ranthambore between the palaces of Jaipur and the monuments of Agra.",
    overview: [
      "Combine India's royal heritage with its wild side. Ranthambore's forests, lakes and fort ruins are home to tigers, leopards, deer and many birds.",
      "Wildlife sightings depend on nature and can never be guaranteed — but the safaris are memorable regardless.",
    ],
    highlights: ["Amber Fort and Jaipur", "Three jeep safaris in Ranthambore", "Ranthambore Fort", "Taj Mahal at sunrise"],
    itinerary: [
      { day: 1, title: "Arrive in Jaipur", location: "Jaipur", description: "Private transfer to your hotel.", overnight: "Jaipur" },
      { day: 2, title: "Jaipur", location: "Jaipur", description: "Amber Fort, City Palace and the bazaars.", overnight: "Jaipur" },
      { day: 3, title: "To Ranthambore", location: "Jaipur → Ranthambore", description: "Drive to Sawai Madhopur; afternoon safari.", overnight: "Ranthambore" },
      { day: 4, title: "Safari day", location: "Ranthambore", description: "Morning and afternoon safaris, with rest at your lodge in between.", overnight: "Ranthambore" },
      { day: 5, title: "Fort and onward", location: "Ranthambore → Agra", description: "Optional visit to Ranthambore Fort, then travel to Agra.", overnight: "Agra" },
      { day: 6, title: "Agra", location: "Agra", description: "Taj Mahal at sunrise and Agra Fort.", overnight: "Agra" },
      { day: 7, title: "Depart", location: "Agra → Delhi", description: "Drive to Delhi for your flight." },
    ],
    inclusions: [...standardInclusions, "Shared or private jeep safaris as per quotation (permits subject to availability)"],
    exclusions: standardExclusions,
    travelInfo: travelInfo(7, 6, "Jaipur", "Delhi"),
    customisation: standardCustomisation,
    faqs: [
      ...commonFaqs,
      {
        question: "Will we see a tiger?",
        answer:
          "Sightings are never guaranteed in the wild. Booking several safaris improves your chances, and the park is beautiful with or without a tiger.",
      },
    ],
    heroImage: img("pkg-wildlife-heritage"),
    gallery: [img("pkg-wildlife-heritage-1"), img("pkg-wildlife-heritage-2"), img("pkg-wildlife-heritage-3")],
    featured: true,
    isSample: true,
  },
  {
    slug: "luxury-rajasthan-retreat",
    name: "Luxury Rajasthan Retreat",
    tagline: "Palace stays, slow mornings.",
    days: 9,
    nights: 8,
    destinationSlugs: ["jaipur", "udaipur", "jodhpur"],
    route: ["Jaipur", "Udaipur", "Jodhpur"],
    categories: ["luxury-journeys", "rajasthan-tours"],
    primaryCategory: "luxury-journeys",
    styles: ["luxury", "private", "slow-travel"],
    summary: "Rajasthan's royal cities at an unhurried pace, staying in palace and boutique heritage hotels.",
    overview: [
      "Designed for travellers who value space and comfort. Longer stays, private guides, and time set aside simply to enjoy beautiful hotels.",
      "Hotels are chosen with you during planning, based on your style and budget.",
    ],
    highlights: ["Palace and heritage hotel stays", "Private dinners and curated experiences", "Lake Pichola by private boat", "Mehrangarh Fort at a quiet hour"],
    itinerary: [
      { day: 1, title: "Arrive in Jaipur", location: "Jaipur", description: "Private transfer to a heritage hotel.", overnight: "Jaipur" },
      { day: 2, title: "Royal Jaipur", location: "Jaipur", description: "Private guided visit to Amber Fort and the City Palace.", overnight: "Jaipur" },
      { day: 3, title: "Jaipur at leisure", location: "Jaipur", description: "Spa, shopping with a guide or a private craft session.", overnight: "Jaipur" },
      { day: 4, title: "Fly or drive to Udaipur", location: "Jaipur → Udaipur", description: "Arrive in Udaipur and settle in by the lake.", overnight: "Udaipur" },
      { day: 5, title: "Udaipur", location: "Udaipur", description: "City Palace and a private boat at sunset.", overnight: "Udaipur" },
      { day: 6, title: "Udaipur at leisure", location: "Udaipur", description: "A slow day — countryside drive, cooking class or simply the hotel terrace.", overnight: "Udaipur" },
      { day: 7, title: "To Jodhpur", location: "Udaipur → Jodhpur", description: "Via Ranakpur's marble temples.", overnight: "Jodhpur" },
      { day: 8, title: "Jodhpur", location: "Jodhpur", description: "Mehrangarh Fort and an evening on the rooftops.", overnight: "Jodhpur" },
      { day: 9, title: "Depart", location: "Jodhpur", description: "Transfer to the airport." },
    ],
    inclusions: [...standardInclusions.slice(0, 1), "Palace or boutique heritage hotels selected with you", ...standardInclusions.slice(1)],
    exclusions: standardExclusions,
    travelInfo: travelInfo(9, 8, "Jaipur", "Jodhpur"),
    customisation: standardCustomisation,
    faqs: commonFaqs,
    heroImage: img("pkg-luxury-retreat"),
    gallery: [img("pkg-luxury-retreat-1"), img("pkg-luxury-retreat-2"), img("pkg-luxury-retreat-3")],
    featured: true,
    isSample: true,
  },
  {
    slug: "spiritual-india-journey",
    name: "Spiritual India Journey",
    tagline: "Monuments, ritual and the river.",
    days: 8,
    nights: 7,
    destinationSlugs: ["delhi", "agra", "varanasi"],
    route: ["Delhi", "Agra", "Varanasi"],
    categories: ["spiritual-journeys", "heritage-and-culture"],
    primaryCategory: "spiritual-journeys",
    styles: ["private", "cultural", "slow-travel"],
    summary: "From Delhi and Agra to the ghats of Varanasi — a reflective journey into India's spiritual life.",
    overview: [
      "This journey pairs the great monuments of north India with the timeless rituals of Varanasi on the Ganges.",
      "Visits are guided thoughtfully, with respect for local customs and places of worship.",
    ],
    highlights: ["Delhi's mosques, temples and tombs", "The Taj Mahal", "Sunrise boat on the Ganges", "Evening aarti and Sarnath"],
    itinerary: [
      { day: 1, title: "Arrive in Delhi", location: "Delhi", description: "Private transfer and rest.", overnight: "Delhi" },
      { day: 2, title: "Delhi", location: "Delhi", description: "Jama Masjid, Gurudwara Bangla Sahib and Humayun's Tomb.", overnight: "Delhi" },
      { day: 3, title: "To Agra", location: "Delhi → Agra", description: "Expressway to Agra; Agra Fort in the afternoon.", overnight: "Agra" },
      { day: 4, title: "Taj Mahal", location: "Agra → Delhi", description: "Sunrise at the Taj, then return to Delhi.", overnight: "Delhi" },
      { day: 5, title: "Fly to Varanasi", location: "Delhi → Varanasi", description: "Arrive and attend the evening aarti on the ghats.", overnight: "Varanasi" },
      { day: 6, title: "The river at dawn", location: "Varanasi", description: "Sunrise boat ride and an old-city walk.", overnight: "Varanasi" },
      { day: 7, title: "Sarnath", location: "Varanasi", description: "Half-day at Sarnath, then time at leisure.", overnight: "Varanasi" },
      { day: 8, title: "Depart", location: "Varanasi", description: "Transfer to the airport." },
    ],
    inclusions: standardInclusions,
    exclusions: [...standardExclusions.slice(0, 1), "Domestic flight Delhi–Varanasi, unless included in your quotation", ...standardExclusions.slice(1)],
    travelInfo: travelInfo(8, 7, "Delhi", "Varanasi"),
    customisation: standardCustomisation,
    faqs: commonFaqs,
    heroImage: img("pkg-spiritual-india"),
    gallery: [img("pkg-spiritual-india-1"), img("pkg-spiritual-india-2"), img("pkg-spiritual-india-3")],
    isSample: true,
  },
  {
    slug: "southern-india-discovery",
    name: "Southern India Discovery",
    tagline: "Spice port, tea hills, backwaters.",
    days: 10,
    nights: 9,
    destinationSlugs: ["kerala"],
    route: ["Kochi", "Munnar", "Thekkady", "Alleppey"],
    categories: ["wildlife-and-nature", "customised-tours"],
    primaryCategory: "wildlife-and-nature",
    styles: ["private", "slow-travel", "family"],
    summary: "Kerala's historic port, misty tea estates, spice gardens and a night on the backwaters.",
    overview: [
      "A green, gentle journey through Kerala — ideal on its own or combined with a Rajasthan itinerary.",
      "Expect slower travel days on winding hill roads, rewarded by cool air and wide views.",
    ],
    highlights: ["Fort Kochi and its fishing nets", "Tea estates around Munnar", "Spice gardens and Periyar in Thekkady", "A houseboat night near Alleppey"],
    itinerary: [
      { day: 1, title: "Arrive in Kochi", location: "Kochi", description: "Private transfer to Fort Kochi.", overnight: "Kochi" },
      { day: 2, title: "Fort Kochi", location: "Kochi", description: "Chinese fishing nets, spice markets and an evening Kathakali performance.", overnight: "Kochi" },
      { day: 3, title: "To Munnar", location: "Kochi → Munnar", description: "Drive into the hills, passing waterfalls and plantations.", overnight: "Munnar" },
      { day: 4, title: "Tea country", location: "Munnar", description: "Plantation walk and a visit to a tea museum.", overnight: "Munnar" },
      { day: 5, title: "Munnar at leisure", location: "Munnar", description: "Viewpoints, a gentle hike or simply the cool air.", overnight: "Munnar" },
      { day: 6, title: "To Thekkady", location: "Munnar → Thekkady", description: "Drive to Thekkady; afternoon spice-garden visit.", overnight: "Thekkady" },
      { day: 7, title: "Periyar", location: "Thekkady", description: "Morning nature walk or boat ride in Periyar.", overnight: "Thekkady" },
      { day: 8, title: "Board your houseboat", location: "Thekkady → Alleppey", description: "Drive to Alleppey and cruise the backwaters overnight.", overnight: "Houseboat" },
      { day: 9, title: "Backwater village", location: "Alleppey", description: "Disembark and spend a quiet day by the water.", overnight: "Alleppey" },
      { day: 10, title: "Depart", location: "Alleppey → Kochi", description: "Transfer to Cochin airport." },
    ],
    inclusions: [...standardInclusions, "One night on a private houseboat with meals"],
    exclusions: standardExclusions,
    travelInfo: travelInfo(10, 9, "Kochi", "Kochi"),
    customisation: standardCustomisation,
    faqs: commonFaqs,
    heroImage: img("pkg-southern-india"),
    gallery: [img("pkg-southern-india-1"), img("pkg-southern-india-2"), img("pkg-southern-india-3")],
    isSample: true,
  },
];

export function getPackage(slug: string): TravelPackage | undefined {
  return packages.find((p) => p.slug === slug);
}

export function getFeaturedPackages(limit = 6): TravelPackage[] {
  return packages.filter((p) => p.featured).slice(0, limit);
}

export function getPackagesForDestination(slug: string): TravelPackage[] {
  return packages.filter((p) => p.destinationSlugs.includes(slug));
}

export function getRelatedPackages(pkg: TravelPackage, limit = 3): TravelPackage[] {
  return packages
    .filter((p) => p.slug !== pkg.slug)
    .map((p) => ({
      p,
      score:
        p.destinationSlugs.filter((d) => pkg.destinationSlugs.includes(d)).length * 2 +
        p.categories.filter((c) => pkg.categories.includes(c)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ p }) => p);
}

export function durationLabel(pkg: Pick<TravelPackage, "days" | "nights">): string {
  return `${pkg.days} Days / ${pkg.nights} Nights`;
}

export function durationBandOf(days: number): DurationBand {
  if (days <= durationBands.short.max) return "short";
  if (days <= durationBands.medium.max) return "medium";
  return "long";
}
