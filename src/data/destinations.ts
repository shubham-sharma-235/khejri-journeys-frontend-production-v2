import type { Destination } from "@/types/travel";
import { img } from "./images";

/**
 * Destination content. Descriptions are intentionally short and inspirational.
 * Practical details (seasons, travel times) are general guidance and should be
 * reviewed by the Khejri Journeys team before publication.
 */
export const destinations: Destination[] = [
  {
    slug: "jaipur",
    name: "Jaipur",
    region: "Rajasthan",
    state: "Rajasthan",
    tagline: "The Pink City, and our home.",
    intro:
      "Rose-coloured bazaars, hilltop forts and palaces still lived in by royal families — Jaipur is where most Rajasthan journeys begin, and where we are based.",
    description: [
      "Jaipur's old walled city is laid out in a grid of bazaars, each once dedicated to a craft. Behind the façades are courtyards, workshops and family-run kitchens that most visitors never see.",
      "Because this is our home city, we can introduce you to Jaipur at an unhurried pace: an early start at the hill forts before the crowds, an afternoon with block-printers, an evening on a rooftop as the city lights up.",
    ],
    keyExperiences: [
      { title: "Hill forts at first light", description: "Explore Amber and Nahargarh before the day warms up." },
      { title: "Artisan quarters", description: "Meet block-printers, gem cutters and blue-pottery makers in their workshops." },
      { title: "Old-city walks", description: "Wander the bazaars with a local guide who knows the stories behind them." },
    ],
    attractions: ["Amber Fort", "City Palace", "Hawa Mahal", "Jantar Mantar", "Nahargarh Fort", "Johari and Bapu bazaars"],
    suggestedDuration: "2–3 nights",
    bestTime: "October to March",
    travelInfo: [
      { label: "Getting there", value: "Jaipur International Airport, or by road and rail from Delhi" },
      { label: "Pairs well with", value: "Agra, Ranthambore, Pushkar, Jodhpur" },
    ],
    image: img("dest-jaipur"),
  },
  {
    slug: "udaipur",
    name: "Udaipur",
    region: "Rajasthan",
    state: "Rajasthan",
    tagline: "Lakes, palaces and slow evenings.",
    intro:
      "Set around a chain of lakes and ringed by the Aravalli hills, Udaipur is Rajasthan at its most romantic and relaxed.",
    description: [
      "Whitewashed palaces rise straight from the water, and the old city's lanes lead down to quiet ghats. It is a place to slow down: a boat at sunset, a long lunch on a terrace, a morning in the hills.",
    ],
    keyExperiences: [
      { title: "Sunset on the lake", description: "A private boat ride as the palaces turn gold." },
      { title: "Palace and museum visits", description: "Courtyards, mirror work and miniature paintings." },
      { title: "Countryside drives", description: "Villages and temples in the surrounding Aravalli hills." },
    ],
    attractions: ["City Palace", "Lake Pichola", "Jag Mandir", "Bagore ki Haveli", "Saheliyon ki Bari", "Fateh Sagar Lake"],
    suggestedDuration: "2–3 nights",
    bestTime: "October to March",
    travelInfo: [
      { label: "Getting there", value: "Maharana Pratap Airport, or by road from Jodhpur or Jaipur" },
      { label: "Pairs well with", value: "Jodhpur, Kumbhalgarh, Ranakpur" },
    ],
    image: img("dest-udaipur"),
  },
  {
    slug: "jodhpur",
    name: "Jodhpur",
    region: "Rajasthan",
    state: "Rajasthan",
    tagline: "The Blue City beneath the fort.",
    intro:
      "A sea of blue-washed houses spreads out below one of India's most dramatic hill forts, on the edge of the Thar desert.",
    description: [
      "Jodhpur rewards walkers. The old city's lanes twist between blue houses, stepwells and spice markets, with the fort always looming overhead.",
    ],
    keyExperiences: [
      { title: "Fort and museum", description: "Galleries of royal palanquins, arms and textiles." },
      { title: "Blue City walk", description: "Lanes, stepwells and rooftop views with a local guide." },
      { title: "Bishnoi villages", description: "Rural communities known for their protection of wildlife and trees." },
    ],
    attractions: ["Mehrangarh Fort", "Jaswant Thada", "Toorji ka Jhalra stepwell", "Clock Tower market", "Umaid Bhawan Palace museum"],
    suggestedDuration: "2 nights",
    bestTime: "October to March",
    travelInfo: [
      { label: "Getting there", value: "Jodhpur Airport, or by road from Jaipur or Udaipur" },
      { label: "Pairs well with", value: "Jaisalmer, Udaipur" },
    ],
    image: img("dest-jodhpur"),
  },
  {
    slug: "jaisalmer",
    name: "Jaisalmer",
    region: "Rajasthan",
    state: "Rajasthan",
    tagline: "A golden fort in the Thar desert.",
    intro:
      "Rising from the desert in honey-coloured sandstone, Jaisalmer feels like a city from another century — and it is one of the few forts in India where people still live.",
    description: [
      "Inside the walls, carved havelis line narrow lanes. Beyond them, the dunes of the Thar begin: camel rides at sunset, desert camps under the stars and villages that have adapted to life in the sand.",
    ],
    keyExperiences: [
      { title: "Living fort", description: "Walk the lanes of an inhabited fort with homes, temples and cafés." },
      { title: "Dunes at sunset", description: "Camel or jeep excursions into the Thar." },
      { title: "Desert camp", description: "A night under the stars with folk music and fireside dinner." },
    ],
    attractions: ["Jaisalmer Fort", "Patwon ki Haveli", "Gadisar Lake", "Sam and Khuri sand dunes", "Kuldhara village"],
    suggestedDuration: "2 nights",
    bestTime: "October to March",
    travelInfo: [
      { label: "Getting there", value: "Usually by road or rail from Jodhpur; check current flight availability" },
      { label: "Pairs well with", value: "Jodhpur, Bikaner" },
    ],
    image: img("dest-jaisalmer"),
  },
  {
    slug: "pushkar",
    name: "Pushkar",
    region: "Rajasthan",
    state: "Rajasthan",
    tagline: "A sacred lake town.",
    intro:
      "One of India's oldest pilgrimage towns, Pushkar is built around a holy lake ringed by ghats and temples.",
    description: [
      "Pushkar is calm, devotional and small enough to explore on foot. Mornings at the ghats, evening prayers and a lively bazaar make it a gentle pause between larger cities.",
    ],
    keyExperiences: [
      { title: "Ghats at dawn", description: "Quiet early hours as pilgrims gather at the lake." },
      { title: "Evening prayers", description: "Bells, lamps and chanting as the day ends." },
      { title: "Countryside rides", description: "Farmland and desert edges around the town." },
    ],
    attractions: ["Pushkar Lake", "Brahma Temple", "Savitri Temple hilltop", "Main bazaar"],
    suggestedDuration: "1–2 nights",
    bestTime: "October to March",
    travelInfo: [
      { label: "Getting there", value: "By road from Jaipur, or via Ajmer by rail" },
      { label: "Good to know", value: "Pushkar is a holy town — meat, alcohol and eggs are not generally served" },
    ],
    image: img("dest-pushkar"),
  },
  {
    slug: "agra",
    name: "Agra",
    region: "Uttar Pradesh",
    state: "Uttar Pradesh",
    tagline: "Home of the Taj Mahal.",
    intro:
      "Agra was a capital of the Mughal empire, and its monuments — the Taj Mahal above all — remain among the most beautiful buildings in the world.",
    description: [
      "We plan Agra around light and crowds: the Taj Mahal at sunrise, Agra Fort later in the morning and a sunset view from across the river.",
    ],
    keyExperiences: [
      { title: "Taj Mahal at sunrise", description: "Arrive at opening for the softest light." },
      { title: "Mughal heritage", description: "Agra Fort and the delicate tomb known as the Baby Taj." },
      { title: "Riverside sunset", description: "View the Taj from the gardens of Mehtab Bagh." },
    ],
    attractions: ["Taj Mahal", "Agra Fort", "Itimad-ud-Daulah", "Mehtab Bagh", "Fatehpur Sikri (nearby)"],
    suggestedDuration: "1–2 nights",
    bestTime: "October to March",
    travelInfo: [
      { label: "Getting there", value: "By rail or expressway from Delhi, or by road from Jaipur" },
      { label: "Good to know", value: "The Taj Mahal is closed to general visitors on Fridays" },
    ],
    image: img("dest-agra"),
  },
  {
    slug: "delhi",
    name: "Delhi",
    region: "Delhi",
    state: "Delhi",
    tagline: "Many cities in one.",
    intro:
      "India's capital layers Mughal monuments, colonial avenues and a vibrant contemporary culture — and for many international travellers, it is the first stop.",
    description: [
      "We keep Delhi focused: a calm arrival, an old-city walk with a guide who knows its food and history, and a handful of monuments chosen for your interests.",
    ],
    keyExperiences: [
      { title: "Old Delhi walk", description: "Spice markets, lanes and street food with a local host." },
      { title: "Mughal monuments", description: "Garden tombs and minarets from India's imperial past." },
      { title: "Modern Delhi", description: "Galleries, design stores and contemporary dining." },
    ],
    attractions: ["Humayun's Tomb", "Qutub Minar", "Red Fort", "Jama Masjid", "Chandni Chowk", "Lodhi Garden"],
    suggestedDuration: "1–2 nights",
    bestTime: "October to March",
    travelInfo: [
      { label: "Getting there", value: "Indira Gandhi International Airport has direct flights from many countries" },
      { label: "Pairs well with", value: "Agra, Jaipur, Varanasi" },
    ],
    image: img("dest-delhi"),
  },
  {
    slug: "ranthambore",
    name: "Ranthambore",
    region: "Rajasthan",
    state: "Rajasthan",
    tagline: "Tigers among ancient ruins.",
    intro:
      "A national park where dry forest, lakes and the ruins of a medieval fort meet — and one of India's best-known places to look for wild tigers.",
    description: [
      "Safaris run in the early morning and afternoon. Tiger sightings are never guaranteed, but the park's birds, deer, crocodiles and landscapes make every drive worthwhile.",
    ],
    keyExperiences: [
      { title: "Jeep safaris", description: "Small-vehicle game drives with experienced naturalists." },
      { title: "Ranthambore Fort", description: "A hilltop fort and temple inside the park." },
      { title: "Lodge stays", description: "Quiet evenings at a lodge on the edge of the forest." },
    ],
    attractions: ["Ranthambore National Park", "Ranthambore Fort", "Padam Talao lake", "Surrounding villages"],
    suggestedDuration: "2 nights",
    bestTime: "October to June (park zones close during the monsoon — check current schedules)",
    travelInfo: [
      { label: "Getting there", value: "By road or rail to Sawai Madhopur from Jaipur" },
      { label: "Good to know", value: "Safari permits are limited and should be booked well in advance" },
    ],
    image: img("dest-ranthambore"),
  },
  {
    slug: "varanasi",
    name: "Varanasi",
    region: "Uttar Pradesh",
    state: "Uttar Pradesh",
    tagline: "Life and ritual on the Ganges.",
    intro:
      "One of the world's oldest continuously inhabited cities, Varanasi is the spiritual heart of India, its ghats alive with ritual from dawn to dusk.",
    description: [
      "We approach Varanasi with care and respect: a sunrise boat on the river, the evening aarti from a good vantage point, and time in the old lanes with a guide who can explain what you are seeing.",
    ],
    keyExperiences: [
      { title: "Sunrise on the Ganges", description: "A quiet boat ride along the ghats." },
      { title: "Evening aarti", description: "The fire ceremony at Dashashwamedh Ghat." },
      { title: "Sarnath", description: "Where the Buddha is said to have given his first teaching." },
    ],
    attractions: ["The ghats", "Dashashwamedh Ghat", "Kashi Vishwanath area", "Sarnath", "Old-city lanes"],
    suggestedDuration: "2 nights",
    bestTime: "October to March",
    travelInfo: [
      { label: "Getting there", value: "Lal Bahadur Shastri Airport, or by rail from Delhi" },
      { label: "Good to know", value: "Photography at cremation ghats is not appropriate" },
    ],
    image: img("dest-varanasi"),
  },
  {
    slug: "kerala",
    name: "Kerala",
    region: "South India",
    state: "Kerala",
    tagline: "Backwaters, tea hills and spice gardens.",
    intro:
      "India's green south-western coast — palm-fringed backwaters, misty tea estates and a gentle pace of life.",
    description: [
      "Kerala is a natural counterpoint to Rajasthan. Spend a night on a houseboat, walk among tea gardens in the hills and explore the historic port of Kochi.",
    ],
    keyExperiences: [
      { title: "Houseboat cruise", description: "A night on the backwaters near Alleppey." },
      { title: "Tea country", description: "Walks through plantations around Munnar." },
      { title: "Fort Kochi", description: "Fishing nets, spice warehouses and colonial lanes." },
    ],
    attractions: ["Fort Kochi", "Munnar tea estates", "Periyar (Thekkady)", "Alleppey backwaters", "Kathakali performances"],
    suggestedDuration: "5–8 nights",
    bestTime: "October to March",
    travelInfo: [
      { label: "Getting there", value: "Cochin International Airport, with connections across India" },
      { label: "Pairs well with", value: "A Rajasthan or Golden Triangle journey" },
    ],
    image: img("dest-kerala"),
  },
];

export function getDestination(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}
