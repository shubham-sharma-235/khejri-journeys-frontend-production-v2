import Link from "next/link";
import { LegalPage, Review } from "@/components/legal/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms and Conditions",
  description: "Terms for using the Khejri Journeys website and booking travel arrangements with us.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms and Conditions" path="/terms-and-conditions" intro="The basis on which we provide information and travel arrangements.">
      <h2>About these terms</h2>
      <p>
        These terms apply to your use of this website and to travel arrangements made with Khejri Journeys. Specific terms for your trip — including
        price, payment schedule and cancellation terms — are set out in writing in your confirmed quotation and take precedence over this page.
      </p>

      <h2>Website content</h2>
      <p>
        Itineraries on this website are <strong>sample journeys</strong> for inspiration. Routes, hotels, inclusions and availability are confirmed only in
        your personalised quotation. Destination information is general guidance and may change; please check official sources for visas, health and
        entry requirements.
      </p>

      <h2>Enquiries and quotations</h2>
      <p>Sending an enquiry does not create a booking or any obligation. A booking is confirmed only when we confirm it to you in writing.</p>

      <h2>Bookings and payments</h2>
      <p>
        <Review>[Describe how bookings are confirmed, deposit and balance requirements, accepted payment methods, currency and taxes.]</Review>
      </p>

      <h2>Changes and cancellations</h2>
      <p>
        See our <Link href="/cancellation-policy">Cancellation Policy</Link>. <Review>[Add any change fees once agreed.]</Review>
      </p>

      <h2>Your responsibilities</h2>
      <ul>
        <li>Holding a valid passport and visa for India, and meeting any health requirements.</li>
        <li>Providing accurate information, including any medical or accessibility needs that may affect your journey.</li>
        <li>Holding suitable travel insurance. We strongly recommend cover for cancellation, medical expenses and repatriation.</li>
        <li>Respecting local laws, customs and the rules of places you visit.</li>
      </ul>

      <h2>Third-party suppliers</h2>
      <p>
        Hotels, transport operators, guides, parks and monuments are independent suppliers with their own terms.{" "}
        <Review>[Define the agency&rsquo;s responsibility and limits of liability with legal advice.]</Review>
      </p>

      <h2>Events beyond our control</h2>
      <p>
        <Review>[Force majeure clause — weather, natural events, strikes, government restrictions, etc.]</Review>
      </p>

      <h2>Governing law</h2>
      <p>
        <Review>[Specify governing law and jurisdiction, e.g. the laws of India and the courts of Jaipur, Rajasthan.]</Review>
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? <Link href="/contact">Contact us</Link>.
      </p>
    </LegalPage>
  );
}
