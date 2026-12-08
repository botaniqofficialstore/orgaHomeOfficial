import { BRAND_INFO } from '../data/brand';

export default function GrievanceCard() {
  const officer = BRAND_INFO.grievanceOfficer;

  return (
    <div className="rounded-3xl border border-[#FECDD3] bg-[#FFF2EE] p-6 sm:p-8">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF5252]">
          Statutory Compliance • India
        </p>
        <h3 className="mt-1.5 font-heading text-lg font-bold text-[#14171A]">
          Grievance Redressal Officer
        </h3>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#FECDD3] bg-white p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
            Officer Name &amp; Designation
          </p>
          <p className="mt-1.5 font-heading text-sm font-bold text-[#14171A]">{officer.name}</p>
          <p className="text-xs text-[#6B7280]">{officer.designation}</p>
        </div>

        <div className="rounded-2xl border border-[#FECDD3] bg-white p-4 space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
            Direct Grievance Contact
          </p>
          <p className="text-xs font-semibold text-[#14171A]">
            Email:{' '}
            <a href={`mailto:${officer.email}`} className="text-[#FF5252] hover:underline">
              {officer.email}
            </a>
          </p>
          <p className="text-xs font-semibold text-[#14171A]">
            Phone:{' '}
            <a href={BRAND_INFO.supportPhoneHref} className="hover:underline">
              {officer.phone}
            </a>
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-[#FECDD3] bg-white p-4 space-y-2">
        <p className="text-xs text-[#374151]">
          <strong>Address:</strong> {officer.address}
        </p>
        <p className="text-xs leading-relaxed text-[#374151]">
          <strong>Statutory SLA:</strong> {officer.sla}
        </p>
      </div>
    </div>
  );
}
