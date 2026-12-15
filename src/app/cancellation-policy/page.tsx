import Link from "next/link";
import { LegalPage, Review } from "@/components/legal/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cancellation and Refund Policy",
  description: "How cancellations, changes and refunds work for journeys booked with Khejri Journeys.",
  path: "/cancellation-policy",
});

export default function CancellationPolicyPage() {
  return (
    <LegalPage
      title="Cancellation Policy"
      path="/cancellation-policy"
      intro="Cancellation and refund terms are confirmed in writing with every booking. This page explains the general approach."
    >
      <h2>Before you book</h2>
      <p>There is no charge for enquiries, itinerary suggestions or quotations, and you can stop at any time before confirming.</p>

      <h2>Cancelling a confirmed booking</h2>
      <p>
        <Review>
          [Set out cancellation charges by notice period — for example, how many days before arrival each charge applies — and how refunds are
          calculated. Do not publish until confirmed.]
        </Review>
      </p>
      <p>Please send any cancellation request in writing so we have a clear record of the date.</p>

      <h2>Supplier terms</h2>
      <p>
        Some hotels, safaris, trains and special events have their own non-refundable or strict cancellation conditions. Where these apply, we will tell
        you before you confirm. <Review>[Confirm wording.]</Review>
      </p>

      <h2>Changes to your journey</h2>
      <p>
        We will always try to accommodate changes. Any change in cost will be explained before it is made. <Review>[Add change fees, if any.]</Review>
      </p>

      <h2>If we need to make changes</h2>
      <p>
        Occasionally we may need to change part of your journey because of circumstances beyond our control. If so, we will offer the best available
        alternative. <Review>[Define options and refunds in this case.]</Review>
      </p>

      <h2>Refunds</h2>
      <p>
        <Review>[Explain refund method, currency, processing time and any bank or transfer charges.]</Review>
      </p>

      <h2>Travel insurance</h2>
      <p>We strongly recommend travel insurance that covers cancellation from the moment you confirm your booking.</p>

      <p>
        Questions? <Link href="/contact">Contact us</Link>. See also our <Link href="/terms-and-conditions">Terms and Conditions</Link>.
      </p>
    </LegalPage>
  );
}
