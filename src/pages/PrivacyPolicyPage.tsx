import LegalPageLayout from '../components/LegalPageLayout';
import { ScrollReveal } from '../components/ScrollMotion';
import { BRAND_INFO } from '../data/brand';

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="How OrgaHome collects, verifies, uses, safeguards, and deletes personal and seller KYC information across our web platform and mobile applications."
      breadcrumb="Privacy Policy"
    >
      <ScrollReveal>
        <section>
          <p>
            <strong>Effective Date:</strong> {BRAND_INFO.effectiveDate}
          </p>
          <p>
            {BRAND_INFO.ownershipStatement} References to &ldquo;OrgaHome&rdquo;, &ldquo;we&rdquo;,
            &ldquo;us&rdquo;, or &ldquo;our&rdquo; refer to the multi-vendor e-commerce marketplace
            operated by <strong>{BRAND_INFO.legalEntity}</strong>, having its registered business
            address at {BRAND_INFO.registeredAddress}.
          </p>
          <p>
            This Privacy Policy complies with the Information Technology Act, 2000, the Information
            Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or
            Information) Rules, 2011, the Consumer Protection (E-Commerce) Rules, 2020, and Google
            Play Store user data transparency requirements.
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>1. Information We Collect From Buyers</h2>
          <p>
            When you browse or place orders through the OrgaHome Customer Mobile App or interact
            with our website, we collect only the data strictly required to authenticate your
            account, fulfill orders, process refunds, and provide customer support:
          </p>
          <ul>
            <li>
              <strong>Identity &amp; Contact Information:</strong> Full name, mobile phone number
              (for OTP authentication and delivery alerts), and email address.
            </li>
            <li>
              <strong>Delivery Details:</strong> Shipping street address, landmark, city, state,
              Indian pincode, and recipient contact number.
            </li>
            <li>
              <strong>Order &amp; Transaction History:</strong> Purchased items, order timestamps,
              invoice values in INR, delivery tracking events, and return/cancellation records.
            </li>
            <li>
              <strong>Refund Payout Details (For Cash on Delivery Orders):</strong> Your UPI ID
              (VPA) or bank transfer details provided voluntarily when requesting a refund on a Cash
              on Delivery (COD) order.
            </li>
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>2. Information We Collect From Independent Sellers (KYC &amp; Payouts)</h2>
          <p>
            To comply with Indian e-commerce laws, tax regulations, and payment-partner onboarding
            standards, sellers registering on the OrgaHome Seller App provide:
          </p>
          <ul>
            <li>
              <strong>Account &amp; Store Identity:</strong> Mobile number (verified via OTP), full
              legal name, store display name, and registered email address.
            </li>
            <li>
              <strong>Pickup Location Details:</strong> Home or studio pickup address, city, state,
              and serviceable pincode for automated courier pickups.
            </li>
            <li>
              <strong>Tax &amp; Business Identifiers:</strong> Regular GSTIN, Composition GSTIN, or
              Government-issued Non-GST Enrolment ID, along with Permanent Account Number (PAN)
              where required for statutory Income Tax TDS / GST TCS reporting.
            </li>
            <li>
              <strong>Bank Account Information:</strong> Bank account number, IFSC code, and account
              holder name for automated penny-drop / account verification and NEFT/IMPS escrow
              settlements.
            </li>
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>3. How Information Is Used &amp; Shared With Authorized Partners</h2>
          <p>
            OrgaHome never sells user or seller personal data to third-party advertisers. Information
            is shared strictly on a need-to-know basis with authorized operational partners:
          </p>
          <ul>
            <li>
              <strong>Payment Processing:</strong> Authorized payment gateway partners including{' '}
              <strong>PhonePe Payment Gateway</strong> process UPI, debit/credit card, and
              NetBanking transactions securely. OrgaHome does not store raw card numbers, CVVs, or
              UPI PINs on its servers.
            </li>
            <li>
              <strong>Logistics &amp; Courier Delivery:</strong> Verified shipping details (recipient
              name, delivery address, phone number, seller pickup address, and order weight) are
              shared with <strong>Shiprocket</strong> and its integrated courier partners to generate
              AWBs, pick up parcels, and complete doorstep delivery.
            </li>
            <li>
              <strong>Automated Seller KYC &amp; Bank Verification:</strong> Seller GSTIN, Non-GST
              Enrolment ID, PAN, and bank account details are transmitted over encrypted connections
              to authorized Indian KYC verification partners (such as Cashfree Secure ID verification
              services) solely to validate authenticity prior to store activation and bank payouts.
            </li>
            <li>
              <strong>Statutory &amp; Regulatory Authorities:</strong> Tax, GST TCS (Section 52
              where applicable), and Income Tax TDS records may be shared with Indian government or
              law enforcement authorities when legally mandated.
            </li>
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>4. Data Security, Retention &amp; Cookies</h2>
          <ul>
            <li>
              All communication between our apps, website, and verification/payment APIs is
              encrypted in transit using TLS/HTTPS protocols, with strict access controls over
              sensitive KYC and bank settlement fields.
            </li>
            <li>
              Our static informational website uses essential browser functionality only and does not
              deploy invasive cross-site advertising trackers.
            </li>
            <li>
              Order invoices, GST/TDS tax records, and settlement logs are retained only for the
              period mandated under Indian taxation and commercial laws, after which non-statutory
              personal profile data is erased or anonymized upon account deletion.
            </li>
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>5. Account &amp; Data Deletion (Buyers &amp; Sellers)</h2>
          <p>
            Both buyers and sellers have the right to request permanent deletion of their OrgaHome
            account and associated personal data at any time:
          </p>
          <ul>
            <li>
              <strong>Option A — In-App Deletion:</strong> Open the OrgaHome Customer App or
              OrgaHome Seller App, navigate to <em>Account / Profile Settings &rarr; Delete Account</em>
              , and confirm your OTP verification to initiate deletion.
            </li>
            <li>
              <strong>Option B — Email Request:</strong> Send an email to{' '}
              <a href={`mailto:${BRAND_INFO.supportEmail}`} className="font-semibold underline">
                {BRAND_INFO.supportEmail}
              </a>{' '}
              with the subject line <code>Account Deletion Request</code> from your registered email
              or include your registered mobile number and store/user name.
            </li>
            <li>
              <strong>Processing Timeline &amp; Exceptions:</strong> Eligible personal profiles and
              saved addresses are deleted or anonymized within <strong>7 to 15 business days</strong>,
              provided there are no active open orders, unresolved 7-day return windows, or pending
              escrow payouts. Minimal transaction/tax invoices required by Indian GST or Income Tax
              law are retained solely in archived compliance ledgers for the statutory retention
              period.
            </li>
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.04}>
        <section>
          <h2>6. Updates to This Policy &amp; Contact</h2>
          <p>
            We may update this Privacy Policy periodically to reflect regulatory updates or service
            improvements. Any revised policy takes effect immediately upon publication with an
            updated effective date. For privacy questions or grievance redressal, contact{' '}
            <strong>{BRAND_INFO.grievanceOfficer.name}</strong> at{' '}
            <a href={`mailto:${BRAND_INFO.supportEmail}`} className="font-semibold underline">
              {BRAND_INFO.supportEmail}
            </a>{' '}
            or call {BRAND_INFO.supportPhone}.
          </p>
        </section>
      </ScrollReveal>
    </LegalPageLayout>
  );
}
