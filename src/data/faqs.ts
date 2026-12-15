import type { FaqItem } from "@/types/travel";

/**
 * PROVISIONAL answers. Review each one against the services Khejri Journeys
 * actually provides before launch (see README → Business information).
 */
export const homeFaqs: FaqItem[] = [
  {
    question: "Can I customise my travel itinerary?",
    answer:
      "Yes. Every journey is private and planned around you. Our sample packages are starting points — the route, length, hotels and experiences can all be changed.",
  },
  {
    question: "Do you arrange private transportation?",
    answer:
      "Yes. Journeys include a private air-conditioned car with an experienced driver, and we can arrange airport and station transfers. Trains or domestic flights can be added where they make sense.",
  },
  {
    question: "Can you help with accommodation?",
    answer:
      "Yes. We recommend and book hotels to suit your style and budget, from comfortable boutique stays to heritage havelis and palace hotels.",
  },
  {
    question: "Are your packages suitable for solo travellers?",
    answer:
      "Yes. Solo travellers are very welcome. Because every journey is private, we can adjust the pace and plan experiences that feel comfortable for you.",
  },
  {
    question: "Do you offer English-speaking tour guides?",
    answer:
      "Yes, English-speaking local guides can be arranged for sightseeing. Guides in other languages may be available on request.",
  },
  {
    question: "How can I book a travel package?",
    answer:
      "Send an enquiry through the Plan Your Trip form, a package page or WhatsApp. We will reply with a suggested itinerary and quotation, then confirm the booking details with you directly.",
  },
  {
    question: "Can I request a customised quotation?",
    answer:
      "Of course. Every quotation is personalised to your dates, group size, hotel preferences and experiences. There is no obligation to book.",
  },
];

export const generalFaqs: { group: string; items: FaqItem[] }[] = [
  { group: "Planning your journey", items: homeFaqs },
  {
    group: "Travelling in India",
    items: [
      {
        question: "Do I need a visa to visit India?",
        answer:
          "Most international visitors need a visa, and many nationalities can apply for an e-Visa online. Requirements change, so please check the official Government of India visa website for your nationality before you travel.",
      },
      {
        question: "When is the best time to visit Rajasthan?",
        answer:
          "October to March is generally the most comfortable time, with warm days and cooler nights. Summer can be very hot, and the monsoon usually arrives around July.",
      },
      {
        question: "Is my phone number from outside India accepted?",
        answer: "Yes. All our forms accept international numbers — just include your country code. We are happy to talk over WhatsApp.",
      },
      {
        question: "What should I wear?",
        answer:
          "Light, breathable clothing that covers shoulders and knees is comfortable and respectful, especially at temples and religious sites. Bring a warm layer for winter evenings and early safaris.",
      },
    ],
  },
  {
    group: "Bookings and payments",
    items: [
      {
        question: "Can I pay online on this website?",
        answer:
          "Not at the moment. Once your itinerary is confirmed, we share payment details and terms with you directly.",
      },
      {
        question: "What is your cancellation policy?",
        answer: "Please see our Cancellation Policy page. Specific terms are confirmed in writing with each booking.",
      },
    ],
  },
];

export const contactFaqs: FaqItem[] = [homeFaqs[5], homeFaqs[6], generalFaqs[1].items[2]];
