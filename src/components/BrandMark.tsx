interface BrandMarkProps {
  darkBackground?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'header';
}

export default function BrandMark({ darkBackground = false, size = 'md' }: BrandMarkProps) {
  const textSize =
    size === 'header'
      ? 'text-[22px] sm:text-[24px]'
      : size === 'lg'
        ? 'text-2xl'
        : size === 'sm'
          ? 'text-lg'
          : 'text-xl';

  return (
    <span className="m-0 inline-flex items-center gap-2.5 py-0 leading-none select-none">
      <img
        src="/images/orgaHomeLogo.png"
        alt="OrgaHome Logo"
        width={36}
        height={36}
        loading="eager"
        decoding="async"
        className="h-8 w-8 shrink-0 rounded-lg object-contain sm:h-9 sm:w-9"
      />
      <span className={`font-heading font-extrabold tracking-tight ${textSize} text-[#FF5252]`}>
        Orga<span className={darkBackground ? 'text-white' : 'text-[#14171A]'}>Home</span>
      </span>
    </span>
  );
}
