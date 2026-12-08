import LegalPageLayout from '../components/LegalPageLayout';
import { ScrollReveal } from '../components/ScrollMotion';
import { BRAND_INFO } from '../data/brand';

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      subtitle="Governing rules for buyers, independent sellers, KYC verification, non-perishable product listings, payments, and dispute resolution on OrgaHome."
      breadcrumb="Terms & Conditions"
    >
      <ScrollReveal>
        <section>
          <p>
            <strong>Effective Date:</strong> {BRAND_INFO.effectiveDate}
          </p>
          <p>
            {BRAND_INFO.ownershipStatement} These Terms &amp; Conditions constitute a legally binding
            agreement under the Indian Contract Act, 1872, the Information Technology Act, 2000, and
            the Consumer Protection (E-Commerce) Rules, 2020 between you (Buyer or Seller) and{' '}
            <strong>{BRAND_INFO.legalEntity}</strong>, operating the brand <strong>OrgaHome</strong>{' '}
            at {BRAND_INFO.registeredAddress}.
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>1. Marketplace Intermediary Role</h2>
          <p>
            OrgaHome operates strictly as an online multi-vendor e-commerce marketplace intermediary
            connecting independent Indian home makers, artisans, women entrepreneurs, and small
            businesses (&ldquo;Sellers&rdquo;) with customers across India (&ldquo;Buyers&rdquo;).
            Unless explicitly noted, OrgaHome does not manufacture or hold title to inventory listed
            by independent Sellers. Each Seller is solely responsible for product authenticity,
            labeling, packaging quality, and statutory compliance of their listed goods.
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>2. Account Registration &amp; User Eligibility</h2>
          <ul>
            <li>
              Platform accounts may only be registered by individuals aged 18 years or older capable
              of entering into binding contracts under Indian law.
            </li>
            <li>
              Users authenticate via active Indian mobile number OTP and must provide accurate
              contact, delivery, or business information.
            </li>
            <li>
              OrgaHome reserves the right to suspend or terminate accounts involved in fraudulent
              orders, misleading claims, abusive returns, or regulatory violations.
            </li>
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>3. Seller Onboarding, Mandatory KYC &amp; Selling Scope</h2>
          <p>
            Every independent Seller must successfully complete automated onboarding verification
            inside the OrgaHome Seller App prior to publishing products:
          </p>
          <ul>
            <li>
              <strong>Identity &amp; Tax Verification:</strong> Sellers must verify either a valid{' '}
              <strong>Regular GSTIN</strong>, <strong>Composition GSTIN</strong>, or an official
              Government-issued <strong>Non-GST Enrolment ID</strong>.
            </li>
            <li>
              <strong>Selling Territory Enforcement:</strong>
              <ul>
                <li>
                  <strong>Regular GSTIN Sellers:</strong> Authorized to accept and ship orders
                  pan-India across all serviceable Indian states.
                </li>
                <li>
                  <strong>Non-GST Enrolment ID &amp; Composition GSTIN Sellers:</strong> Restricted to
                  intra-state sales within the Seller&apos;s registered home state in compliance with
                  Indian GST rules.
                </li>
              </ul>
            </li>
            <li>
              <strong>Pickup Address &amp; Bank Verification:</strong> Sellers must configure a
              valid Indian pickup pincode for Shiprocket courier pickup and complete automated bank
              account (Account Number + IFSC + Account Holder Name) verification.
            </li>
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>4. Allowed Categories, Product Standards &amp; Prohibited Items</h2>
          <p>
            OrgaHome strictly permits packaged, shelf-stable, handmade, natural, and culturally
            inspired goods across our 8 curated non-perishable categories (Superfoods &amp;
            Cold-Pressed Oils, Traditional Utensils, Cultural &amp; Festive Décor, Natural Personal
            Care, Handcrafted Fashion &amp; Handloom, Natural Baby &amp; Kids Essentials, Home
            Garden &amp; Planters, and Natural Pet Care).
          </p>
          <ul>
            <li>
              <strong>No Perishables:</strong> Fresh fruits, raw vegetables, chilled dairy, or
              short-life perishables are strictly prohibited.
            </li>
            <li>
              <strong>No Medicinal or Disease-Cure Claims:</strong> Sellers are strictly prohibited
              from making therapeutic, medical, or disease-cure claims (such as &ldquo;cures
              disease&rdquo;, &ldquo;medical treatment&rdquo;, or &ldquo;miracle remedy&rdquo;) in
              product titles, images, or descriptions.
            </li>
            <li>
              <strong>Illegal or Restricted Goods:</strong> Counterfeit goods, hazardous chemicals,
              prescription drugs, alcohol, tobacco, weapons, or wildlife-restricted items are banned
              and will result in immediate account termination.
            </li>
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>5. Pricing, Payments, Seller 48-Hour SLA &amp; Statutory Taxes</h2>
          <ul>
            <li>
              All catalog and checkout prices are displayed in Indian Rupees (<strong>INR / ₹</strong>)
              inclusive of applicable product taxes unless itemized at checkout.
            </li>
            <li>
              Buyers may pay digitally via UPI, Debit/Credit Cards, or NetBanking through{' '}
              <strong>PhonePe Payment Gateway</strong>, or select Cash on Delivery (COD) where
              supported.
            </li>
            <li>
              <strong>48-Hour Seller SLA:</strong> Sellers must accept incoming orders and mark them
              ready for Shiprocket pickup within <strong>48 hours</strong>. Unaccepted orders are
              automatically cancelled with a full buyer refund.
            </li>
            <li>
              <strong>Escrow Settlement &amp; Statutory Taxes:</strong> Seller payouts enter a{' '}
              <strong>7-day post-delivery escrow window</strong> matching the buyer return period.
              Upon clean expiry, net proceeds are remitted via NEFT/IMPS directly to the
              Seller&apos;s verified bank account after applicable marketplace fees, Section 52 GST
              TCS (0.5% for Regular GSTIN with ITC-eligible B2B fee invoice and Composition GSTIN
              non-ITC; 0% for intra-state Enrolment ID sellers), and Income Tax TDS.
            </li>
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>6. Intellectual Property &amp; Limitation of Liability</h2>
          <p>
            All OrgaHome trademarks, brand logos, software code, and platform design assets remain
            the intellectual property of {BRAND_INFO.proprietorName}. To the maximum extent permitted
            by applicable Indian law, OrgaHome&apos;s liability as an intermediary for any claim
            arising out of a transaction shall not exceed the net order value paid by the Buyer for
            that specific order.
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>7. Governing Law &amp; Jurisdiction</h2>
          <p>
            These Terms &amp; Conditions are governed by and construed in accordance with the laws
            of India. Subject to applicable consumer protection arbitration or statutory rights,
            courts in <strong>Palakkad, Kerala</strong> shall have exclusive jurisdiction over
            disputes arising under these Terms.
          </p>
        </section>
      </ScrollReveal>
    </LegalPageLayout>
  );
}
