import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#FF5252]">
        404 • Page Not Found
      </p>
      <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-[-0.03em] text-[#14171A] sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6B7280]">
        The page you requested could not be found on OrgaHome. Explore our marketplace categories,
        seller onboarding guide, or official compliance policies below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center rounded-full bg-[#121417] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#272B30]"
        >
          Back to OrgaHome
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-white px-6 py-3 text-sm font-semibold text-[#14171A] transition-colors hover:bg-[#FBF5EC]"
        >
          Contact Support
        </Link>
      </div>
    </section>
  );
}
