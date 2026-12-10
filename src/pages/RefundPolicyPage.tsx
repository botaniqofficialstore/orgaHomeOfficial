import LegalPageLayout from '../components/LegalPageLayout';
import { ScrollReveal } from '../components/ScrollMotion';
import { BRAND_INFO } from '../data/brand';

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      title="Refund, Return & Cancellation Policy"
      subtitle="Transparent 7-day return eligibility, 48-hour seller auto-cancellation protection, and guaranteed 5–7 business day refund timelines for Prepaid and COD orders."
    >
      <ScrollReveal>
        <section>
          <p>
            <strong>Effective Date:</strong> {BRAND_INFO.effectiveDate}
          </p>
          <p>
            {BRAND_INFO.ownershipStatement} At OrgaHome, we stand behind the quality of every
            handcrafted, packaged, and natural product listed by our verified home makers and
            artisans. This policy governs all order cancellations, product returns, and buyer
            refunds across India.
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>1. 7-Day Return Window</h2>
          <p>
            Customers enjoy a clear <strong>7-day return window</strong> starting from the recorded
            date of order delivery. You may raise a return request directly inside the OrgaHome
            Customer Mobile App (or via{' '}
            <a href={`mailto:${BRAND_INFO.supportEmail}`} className="font-semibold underline">
              {BRAND_INFO.supportEmail}
            </a>
            ) if an item meets any of the following conditions:
          </p>
          <ul>
            <li>
              <strong>Damaged or Broken in Transit:</strong> Earthenware, glass bottles, brassware,
              or outer tamper-evident seals arrived broken or leaking.
            </li>
            <li>
              <strong>Defective or Wrong Product Delivered:</strong> Item received differs in
              variant, size, pack quantity, or specification from the order placed.
            </li>
            <li>
              <strong>Missing Items or Unused Original Condition:</strong> Item is unused, unwashed,
              and returned with its original tags, craft sleeve, and packaging intact.
            </li>
          </ul>
          <p>
            For transit damage or wrong-item claims, sharing clear unboxing or product photographs
            in the app expedites verification and reverse pickup scheduling via our authorized
            logistics partners.
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>2. Order Cancellation Rules</h2>
          <ul>
            <li>
              <strong>Buyer Cancellation Before Shipment:</strong> Buyers may cancel an order free of
              charge directly from the OrgaHome Customer App before the Seller packs and hands over
              the shipment to the assigned courier partner.
            </li>
            <li>
              <strong>Automatic Cancellation After 48 Hours:</strong> Every Seller operates under a
              strict <strong>48-hour acceptance &amp; dispatch readiness SLA</strong>. If a Seller
              fails to confirm and prepare an order within 48 hours of placement, the system
              automatically cancels the order and triggers an immediate full refund for prepaid
              orders.
            </li>
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>3. Refund Timelines &amp; Methods</h2>
          <p>
            Once a cancellation is confirmed or a returned item completes pickup/quality
            verification, refunds are processed within <strong>5–7 business days</strong> as
            follows:
          </p>
          <ul>
            <li>
              <strong>
                Prepaid Orders (UPI, Debit/Credit Card, NetBanking via authorized online payment
                gateways):
              </strong>{' '}
              Refunded automatically back to the original payment source (UPI handle, bank account,
              or card) used during checkout within <strong>5–7 business days</strong>. No manual bank
              entry is needed.
            </li>
            <li>
              <strong>Cash on Delivery (COD) Orders:</strong> Since cash was collected upon delivery,
              refunds are transferred via <strong>UPI (VPA)</strong> or{' '}
              <strong>IMPS bank transfer</strong> to the customer&apos;s provided bank/UPI account
              within <strong>5–7 business days</strong> after return pickup verification.
            </li>
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>4. Non-Returnable Conditions</h2>
          <p>
            To preserve hygiene and safety across small-batch home creations, returns cannot be
            accepted in the following scenarios unless the product arrived damaged, expired, or
            incorrect:
          </p>
          <ul>
            <li>
              Packaged oils, botanical hair/skin powders, or superfoods whose tamper-evident seal or
              inner pouch has been opened and partially consumed.
            </li>
            <li>
              Handcrafted textiles or home utensils showing signs of use, washing, heat scorching,
              or alteration after delivery.
            </li>
            <li>Return requests submitted after the 7-day post-delivery window has expired.</li>
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>5. Return Disputes &amp; Escalation</h2>
          <p>
            If a Seller disputes a return request or you experience a delay beyond 7 business days in
            receiving a confirmed refund, contact our support desk at{' '}
            <a href={`mailto:${BRAND_INFO.supportEmail}`} className="font-semibold underline">
              {BRAND_INFO.supportEmail}
            </a>{' '}
            or <strong>{BRAND_INFO.supportPhone}</strong> ({BRAND_INFO.supportHours}) with your
            Order ID. Unresolved issues may also be escalated directly to our Grievance Redressal
            Officer named below.
          </p>
        </section>
      </ScrollReveal>
    </LegalPageLayout>
  );
}
