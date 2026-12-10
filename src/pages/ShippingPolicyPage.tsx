import LegalPageLayout from '../components/LegalPageLayout';
import { ScrollReveal } from '../components/ScrollMotion';
import { BRAND_INFO } from '../data/brand';

export default function ShippingPolicyPage() {
  return (
    <LegalPageLayout
      title="Shipping & Delivery Policy"
      subtitle="Doorstep seller pickups and pan-India or home-state delivery powered by verified nationwide courier partners, with 48-hour dispatch standards and live AWB tracking."
    >
      <ScrollReveal>
        <section>
          <p>
            <strong>Effective Date:</strong> {BRAND_INFO.effectiveDate}
          </p>
          <p>
            {BRAND_INFO.ownershipStatement} OrgaHome works with{' '}
            <strong>authorized logistics partners</strong> and a pan-India network of verified
            surface and air couriers to pick up packaged
            non-perishable items directly from verified home makers&apos; and artisans&apos;
            doorsteps and deliver them safely across serviceable Indian pincodes.
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>1. Order Processing &amp; 48-Hour Dispatch SLA</h2>
          <ul>
            <li>
              Upon order confirmation, Sellers receive an instant alert on the OrgaHome Seller App
              and must accept, pack safely, and mark the order ready for courier pickup within{' '}
              <strong>48 hours</strong>.
            </li>
            <li>
              Because OrgaHome strictly hosts shelf-stable, packaged, and handcrafted goods (with
              zero fresh perishable fruits or vegetables), shipments are cushioned carefully for
              standard e-commerce parcel transit.
            </li>
            <li>
              Orders not accepted within the 48-hour SLA are cancelled automatically with a full
              refund to the buyer.
            </li>
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>2. Estimated Delivery Timeline</h2>
          <p>
            Once picked up by the assigned courier partner, standard delivery across
            India takes <strong>3–7 business days</strong> depending on the origin state,
            destination city or rural pincode, and seasonal weather or festival transit schedules.
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>3. Intra-State vs. Pan-India Shipping Scope</h2>
          <p>
            In strict adherence to Indian GST regulations, delivery availability depends on the
            Seller&apos;s verified tax registration profile:
          </p>
          <ul>
            <li>
              <strong>Pan-India Shipping (Regular GSTIN Sellers):</strong> Sellers verified with an
              active Regular GSTIN can ship products to customers across all serviceable Indian
              states and union territories.
            </li>
            <li>
              <strong>Home-State / Intra-State Shipping (Non-GST Enrolment ID &amp; Composition
              Sellers):</strong> Small home makers operating with a free Government GST Enrolment
              ID or Composition GSTIN fulfill orders exclusively within their registered home state.
              Product serviceability is checked automatically using the buyer&apos;s delivery
              pincode.
            </li>
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>4. Shipping Charges &amp; Free Shipping Thresholds</h2>
          <p>
            Any applicable shipping charges, weight-slab courier fees, or COD convenience charges
            (where applicable) are calculated transparently based on parcel weight and pincode
            distance and displayed clearly on the checkout summary screen prior to payment
            confirmation. There are no hidden post-checkout delivery fees.
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>5. Live AWB Tracking &amp; Delivery Attempts</h2>
          <ul>
            <li>
              Every shipped order receives an Air Waybill (AWB) tracking number synced in real time
              inside the OrgaHome Customer Mobile App under <em>My Orders</em>.
            </li>
            <li>
              Courier partners typically make up to 3 delivery attempts on consecutive business days
              if the recipient is unavailable, accompanied by SMS/phone notifications.
            </li>
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>6. Undelivered Shipments &amp; Return to Origin (RTO)</h2>
          <p>
            If a parcel cannot be delivered due to an incorrect address, unreachable mobile number,
            or repeated refusal after courier delivery attempts, it is marked as Return to Origin
            (RTO) and routed back to the Seller. For prepaid orders marked RTO prior to delivery,
            refunds (less applicable return logistics deductions only in cases of buyer refusal
            without defect) are initiated within <strong>5–7 business days</strong> of RTO
            confirmation.
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>7. Shipping Support</h2>
          <p>
            For delayed shipments, stuck tracking milestones, or pincode serviceability inquiries,
            please reach us at{' '}
            <a href={`mailto:${BRAND_INFO.supportEmail}`} className="font-semibold underline">
              {BRAND_INFO.supportEmail}
            </a>{' '}
            or call <strong>{BRAND_INFO.supportPhone}</strong> during support hours (
            {BRAND_INFO.supportHours}).
          </p>
        </section>
      </ScrollReveal>
    </LegalPageLayout>
  );
}
