import Link from "next/link";
import { LegalPage, Review } from "@/components/legal/LegalPage";
import { contactConfig } from "@/config/contact";
import { legalConfig } from "@/config/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Khejri Journeys collects, uses and protects the personal information you share with us.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const entity = legalConfig.legalEntityName ?? "Khejri Journeys";
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy" intro="How we handle the information you share with us when planning a journey.">
      <h2>Who we are</h2>
      <p>
        This website is operated by {entity}, a travel agency based in Jaipur, Rajasthan, India (&ldquo;we&rdquo;, &ldquo;us&rdquo;).{" "}
        <Review>[Add registered business name, address and any registration numbers.]</Review>
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>Details you provide in our forms or messages: name, email address, country, WhatsApp or phone number, travel dates, number of travellers, preferences, budget range and any requirements you choose to share.</li>
        <li>Messages you send us by email or WhatsApp.</li>
        <li>Basic technical data needed to run the site securely, such as IP address (used briefly to prevent spam and abuse).</li>
        <li>If you consent, anonymous usage statistics through analytics cookies (see our <Link href="/cookie-policy">Cookie Policy</Link>).</li>
      </ul>
      <p>Please do not send passport scans or payment card details through the website forms.</p>

      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry and prepare itineraries and quotations.</li>
        <li>To arrange and manage your booking with hotels, drivers, guides and other suppliers.</li>
        <li>To keep the website secure and prevent misuse.</li>
        <li>With your consent, to understand how the site is used and improve it.</li>
      </ul>

      <h2>Legal basis</h2>
      <p>
        We process your information to take steps at your request before entering into a contract, to perform our contract with you, for our legitimate
        interests in running our business securely, and — for analytics and marketing cookies — on the basis of your consent. We aim to meet the
        requirements of India&rsquo;s Digital Personal Data Protection Act, 2023 and, for visitors from the UK and EU, the GDPR.{" "}
        <Review>[Confirm with legal advice.]</Review>
      </p>

      <h2>Sharing your information</h2>
      <p>We never sell your personal information. We share it only where needed:</p>
      <ul>
        <li>With suppliers who deliver your trip (hotels, transport, guides), once you ask us to arrange it.</li>
        <li>
          With service providers who help us run the website and communicate with you, such as our hosting provider, email delivery provider and —
          only with consent — analytics providers. <Review>[List the providers you actually use, e.g. Vercel, Resend, Google Analytics.]</Review>
        </li>
        <li>Where required by law.</li>
      </ul>

      <h2>International transfers</h2>
      <p>
        Some of our service providers may process data outside India or your home country. Where this happens we rely on appropriate safeguards
        offered by those providers. <Review>[Confirm.]</Review>
      </p>

      <h2>How long we keep it</h2>
      <p>
        <Review>[Define retention periods, e.g. enquiries that do not lead to a booking, and booking records required for accounting.]</Review>
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to access, correct or delete your personal information, or withdraw consent at any time. Depending on where you live you may
        have additional rights, including the right to complain to a data protection authority.
      </p>

      <h2>Contact</h2>
      <p>
        For privacy questions, contact us{" "}
        {contactConfig.email ? (
          <>
            at <a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>
          </>
        ) : (
          <>
            via our <Link href="/contact">contact page</Link>
          </>
        )}
        . <Review>[Name a grievance officer / contact person if required.]</Review>
      </p>
    </LegalPage>
  );
}
