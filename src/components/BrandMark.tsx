import { useState } from 'react';
import { IMAGE_PATHS } from '../data/brand';

interface BrandMarkProps {
  darkBackground?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'header';
}

export default function BrandMark({ darkBackground = false, size = 'md' }: BrandMarkProps) {
  const [logoError, setLogoError] = useState(false);

  const wordmarkHeight =
    size === 'header' ? 'h-8' : size === 'lg' ? 'h-7' : size === 'sm' ? 'h-5' : 'h-6';
  const textSize =
    size === 'header' ? 'text-[26px]' : size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-lg' : 'text-xl';

  if (!logoError) {
    return (
      <span className="m-0 inline-flex items-center py-0 leading-none select-none">
        <img
          src={IMAGE_PATHS.logo}
          alt="OrgaHome"
          onError={() => setLogoError(true)}
          className={`block ${wordmarkHeight} w-auto object-contain`}
        />
      </span>
    );
  }

  return (
    <span className={`font-heading font-extrabold tracking-tight ${textSize} text-[#FF5252] select-none`}>
      Orga<span className={darkBackground ? 'text-white' : 'text-[#14171A]'}>Home</span>
    </span>
  );
}
