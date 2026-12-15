import type { Experience, ImageAsset } from "@/types/travel";
import { img } from "./images";

export const experiences: Experience[] = [
  {
    slug: "royal-heritage",
    name: "Royal Heritage",
    shortName: "Royal heritage",
    summary: "Forts, palaces and the stories of the families who built them.",
    description:
      "Rajasthan's forts and palaces are best understood with someone who can bring them to life. We pair you with guides who know the history and the anecdotes, and time visits for quieter hours.",
    moments: ["Hill forts in the early morning", "Palace museums and private collections", "Stepwells and royal cenotaphs"],
    whereToFind: ["Jaipur", "Jodhpur", "Udaipur", "Jaisalmer"],
    image: img("exp-royal-heritage"),
  },
  {
    slug: "desert-adventures",
    name: "Desert Adventures",
    shortName: "Desert adventures",
    summary: "Dunes at sunset, camel rides and nights under the stars.",
    description:
      "The Thar desert around Jaisalmer is vast and quiet. Ride out to the dunes in the late afternoon, watch the sun set, and spend the night at a desert camp with music and a fireside dinner.",
    moments: ["Camel or jeep rides to the dunes", "Desert camp under the stars", "Visits to desert villages"],
    whereToFind: ["Jaisalmer", "Jodhpur region"],
    image: img("exp-desert-adventures"),
  },
  {
    slug: "wildlife-encounters",
    name: "Wildlife Encounters",
    shortName: "Wildlife",
    summary: "Jeep safaris in search of tigers, leopards and birdlife.",
    description:
      "Ranthambore's forests and lakes are among the best places in India to look for wild tigers. Experienced naturalists lead each safari — sightings are never guaranteed, but always unforgettable when they happen.",
    moments: ["Morning and afternoon safaris", "Birdwatching by the lakes", "Evenings at a forest lodge"],
    whereToFind: ["Ranthambore", "Kerala (Periyar)"],
    image: img("exp-wildlife-encounters"),
  },
  {
    slug: "local-culture",
    name: "Local Culture",
    shortName: "Local culture",
    summary: "Bazaars, neighbourhoods and everyday life, seen with a local.",
    description:
      "Walk the old cities with people who live there. Taste street food, visit a neighbourhood temple, and see the small details that make each city its own.",
    moments: ["Old-city walking tours", "Village visits", "Local markets and festivals"],
    whereToFind: ["Jaipur", "Jodhpur", "Delhi", "Varanasi"],
    image: img("exp-local-culture"),
  },
  {
    slug: "traditional-cuisine",
    name: "Traditional Indian Cuisine",
    shortName: "Cuisine",
    summary: "Home kitchens, spice markets and regional cooking.",
    description:
      "Indian food changes every few hundred kilometres. Cook alongside a family in Jaipur, explore a spice market, and discover dishes you will not find on a hotel menu.",
    moments: ["Home cooking sessions", "Spice-market visits", "Regional thalis"],
    whereToFind: ["Jaipur", "Udaipur", "Delhi", "Kerala"],
    image: img("exp-cuisine"),
  },
  {
    slug: "spiritual-experiences",
    name: "Spiritual Experiences",
    shortName: "Spiritual",
    summary: "Ghats, temples and evening prayers — experienced respectfully.",
    description:
      "From Pushkar's lake to the ghats of Varanasi, India's spiritual life is woven into daily life. We help you experience it thoughtfully, with guides who explain customs and etiquette.",
    moments: ["Sunrise on the Ganges", "Evening aarti ceremonies", "Temple visits with context"],
    whereToFind: ["Varanasi", "Pushkar"],
    image: img("exp-spiritual"),
  },
  {
    slug: "art-and-craft",
    name: "Art and Craft",
    shortName: "Art and craft",
    summary: "Block printing, blue pottery, miniatures and textiles.",
    description:
      "Rajasthan is a living workshop. Meet artisans in their studios, try block printing yourself, and learn how to recognise authentic handwork.",
    moments: ["Block-printing workshops", "Miniature painting studios", "Textile and pottery villages"],
    whereToFind: ["Jaipur", "Udaipur", "Jodhpur"],
    image: img("exp-art-craft"),
  },
  {
    slug: "luxury-heritage-stays",
    name: "Luxury Heritage Stays",
    shortName: "Heritage stays",
    summary: "Palaces, havelis and forts that are now beautiful hotels.",
    description:
      "Many of Rajasthan's palaces, forts and merchant havelis now welcome guests. We match you with stays that suit your style — grand, intimate or somewhere in between.",
    moments: ["Palace hotels", "Restored havelis", "Boutique countryside retreats"],
    whereToFind: ["Across Rajasthan"],
    image: img("exp-heritage-stays"),
  },
];

/** Homepage "Experience India Differently" tiles — each links to a section of /experiences */
export const homeExperiences: { title: string; href: string; image: ImageAsset }[] = [
  { title: "Heritage and Palace Tours", href: "/experiences#royal-heritage", image: img("home-exp-heritage") },
  { title: "Desert Safaris", href: "/experiences#desert-adventures", image: img("home-exp-desert") },
  { title: "Wildlife Experiences", href: "/experiences#wildlife-encounters", image: img("home-exp-wildlife") },
  { title: "Indian Culinary Experiences", href: "/experiences#traditional-cuisine", image: img("home-exp-culinary") },
  { title: "Local Artisan Visits", href: "/experiences#art-and-craft", image: img("home-exp-artisan") },
  { title: "Spiritual Journeys", href: "/experiences#spiritual-experiences", image: img("home-exp-spiritual") },
  { title: "Cultural Walking Tours", href: "/experiences#local-culture", image: img("home-exp-walking") },
  { title: "Luxury Train Experiences", href: "/plan-your-trip?interest=luxury-train", image: img("home-exp-train") },
];
