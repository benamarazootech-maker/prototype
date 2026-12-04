import { site } from '../config/site';

/**
 * Logo provisoire HBT (vectoriel, original) : tête bovine stylisée, soleil,
 * courbe physiologique et ondes de connexion.
 * Si un logo officiel est configuré dans src/config/site.ts, il est utilisé à la place.
 */
export function LogoMark({ variant = 'light', className = 'h-10 w-10' }: { variant?: 'light' | 'dark'; className?: string }) {
  const head = variant === 'light' ? '#0B253C' : '#FFFFFF';
  const pulse = '#12B886';
  const cut = variant === 'light' ? '#FFFFFF' : '#0B253C';
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      {/* soleil */}
      <circle cx="35" cy="13" r="7" fill="#F4B942" />
      <g stroke="#F4B942" strokeWidth="1.6" strokeLinecap="round">
        <path d="M35 2.5v2.2M44.5 13h-2.2M41.8 6.2l-1.5 1.5M41.8 19.8l-1.5-1.5" />
      </g>
      {/* ondes de connexion */}
      <g fill="none" stroke={pulse} strokeWidth="1.6" strokeLinecap="round">
        <path d="M6.5 11.5a7 7 0 0 1 6-5" />
        <path d="M3.5 10.5a11 11 0 0 1 9.5-8" opacity="0.55" />
      </g>
      {/* cornes */}
      <g fill="none" stroke={head} strokeWidth="2.4" strokeLinecap="round">
        <path d="M15.5 16.5c-3-1-4.5-3.6-3.6-6.4" />
        <path d="M32.5 16.5c3-1 4.5-3.6 3.6-6.4" />
      </g>
      {/* oreilles */}
      <path d="M14 19.5c-3.4-.4-6.2.8-7.5 2.8 2.4 1.3 5.4 1.2 8.1-.2z" fill={head} />
      <path d="M34 19.5c3.4-.4 6.2.8 7.5 2.8-2.4 1.3-5.4 1.2-8.1-.2z" fill={head} />
      {/* tête */}
      <path
        d="M24 14c-6.2 0-10 2.6-10 6.8 0 3.4 1.3 6.2 2.4 9.3.8 2.4 1.2 4.6 1.8 6.4.9 2.7 3.1 4.5 5.8 4.5s4.9-1.8 5.8-4.5c.6-1.8 1-4 1.8-6.4 1.1-3.1 2.4-5.9 2.4-9.3 0-4.2-3.8-6.8-10-6.8z"
        fill={head}
      />
      {/* courbe physiologique */}
      <path
        d="M14.5 29h4.2l1.6-3.6 2.4 7.4 2.2-5.6 1.4 1.8h7.2"
        fill="none"
        stroke={pulse}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* naseaux */}
      <circle cx="21.6" cy="37.6" r="1" fill={cut} />
      <circle cx="26.4" cy="37.6" r="1" fill={cut} />
    </svg>
  );
}

export default function Logo({ variant = 'light', withText = true }: { variant?: 'light' | 'dark'; withText?: boolean }) {
  const official = variant === 'light' ? site.brand.logoUrl : site.brand.logoDarkUrl ?? site.brand.logoUrl;
  if (official) {
    return <img src={official} alt="HeliobiotracK — HBT" className="h-10 w-auto" />;
  }
  return (
    <span className="inline-flex items-center gap-2.5" dir="ltr">
      <LogoMark variant={variant} />
      {withText && (
        <span className="flex flex-col leading-none">
          <span className={`text-[1.05rem] font-extrabold tracking-tight ${variant === 'light' ? 'text-navy' : 'text-white'}`}>
            Heliobio<span className={variant === 'light' ? 'text-vital-700' : 'text-vital'}>tracK</span>
          </span>
          <span className={`mt-1 text-[0.62rem] font-semibold tracking-[0.28em] ${variant === 'light' ? 'text-muted' : 'text-white/60'}`}>
            HBT · AGRITECH
          </span>
        </span>
      )}
    </span>
  );
}
