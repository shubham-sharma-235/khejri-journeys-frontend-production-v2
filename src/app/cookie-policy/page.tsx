import Link from "next/link";
import { LegalPage, Review } from "@/components/legal/LegalPage";
import { CookieSettingsButton } from "@/components/analytics/ConsentBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description: "Which cookies and similar technologies the Khejri Journeys website uses, and how to control them.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie Policy" path="/cookie-policy" intro="We keep tracking to a minimum, and nothing optional runs without your permission.">
      <h2>Essential storage</h2>
      <p>
        We store your cookie choice in your browser&rsquo;s local storage (key <code>kj-consent</code>) so we don&rsquo;t ask again on every page. This
        is necessary for the site to respect your preferences.
      </p>

      <h2>Optional analytics and marketing</h2>
      <p>
        If enabled by us and accepted by you, the site may use Google Analytics 4 or Google Tag Manager (to understand how visitors use the site) and
        the Meta Pixel (to measure advertising). These do not load until you consent, and you can change your mind at any time.
      </p>
      <p>
        <Review>[List the tools actually enabled, the cookies they set and their lifetimes.]</Review>
      </p>

      <h2>Third-party content</h2>
      <ul>
        <li>The Google Map on our contact page loads only when you click to view it.</li>
        <li>WhatsApp links open WhatsApp in a new tab; WhatsApp&rsquo;s own privacy policy then applies.</li>
      </ul>

      <h2>Managing your choices</h2>
      <p>
        You can change your preferences using the &ldquo;Cookie settings&rdquo; link in the footer (shown when optional tools are enabled), or clear
        site data in your browser. <CookieSettingsButton className="font-semibold text-olive underline underline-offset-4" />
      </p>
      <p>
        See also our <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
