import { useId } from 'react';

export type ArtKind = 'phone' | 'watch' | 'audio' | 'laptop' | 'charger';

export function artForCategory(category?: string): ArtKind {
  switch (category) {
    case 'telefones': return 'phone';
    case 'relogios': return 'watch';
    case 'audio': return 'audio';
    case 'computadores': return 'laptop';
    default: return 'charger';
  }
}

const F = 'Sora Variable, system-ui, sans-serif';

// Ilustrações de produto desenhadas em SVG: a loja fica apresentável mesmo sem fotografias.
export default function Art({ kind, className }: { kind: ArtKind; className?: string }) {
  const id = useId().replace(/:/g, '');
  const u = (n: string) => `url(#${n}${id})`;
  const i = (n: string) => `${n}${id}`;

  const dark = (
    <linearGradient id={i('d')} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#3A4170" /><stop offset="1" stopColor="#0E1330" />
    </linearGradient>
  );
  const light = (
    <linearGradient id={i('l')} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#D5DCF3" />
    </linearGradient>
  );
  const shadow = <ellipse cx="100" cy={kind === 'laptop' ? 158 : 190} rx="46" ry="5" fill="#0E1330" opacity=".14" />;

  let body;
  switch (kind) {
    case 'phone':
      body = (
        <>
          <defs>
            {dark}
            <linearGradient id={i('s')} x1="0" y1="0" x2=".6" y2="1">
              <stop offset="0" stopColor="#6F8BFF" /><stop offset=".55" stopColor="#2340F0" /><stop offset="1" stopColor="#FFC72C" />
            </linearGradient>
          </defs>
          {shadow}
          <rect x="60" y="10" width="80" height="176" rx="18" fill={u('d')} />
          <rect x="65" y="15" width="70" height="166" rx="14" fill={u('s')} />
          <rect x="88" y="20" width="24" height="7" rx="3.5" fill="#0E1330" />
          <text x="100" y="62" textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff" fontFamily={F}>9:41</text>
          <rect x="73" y="72" width="54" height="26" rx="8" fill="#fff" opacity=".22" />
          <rect x="73" y="106" width="25" height="25" rx="7" fill="#fff" opacity=".3" />
          <rect x="102" y="106" width="25" height="25" rx="7" fill="#FFC72C" />
          <circle cx="100" cy="158" r="12" fill="#fff" opacity=".2" />
          <path d="M65 15h32L65 125z" fill="#fff" opacity=".09" />
          <rect x="58" y="50" width="3" height="14" rx="1.5" fill="#1D2350" />
          <rect x="139" y="62" width="3" height="24" rx="1.5" fill="#1D2350" />
        </>
      );
      break;
    case 'watch':
      body = (
        <>
          <defs>{dark}</defs>
          {shadow}
          <rect x="78" y="6" width="44" height="52" rx="14" fill="#1B2250" />
          <rect x="78" y="142" width="44" height="52" rx="14" fill="#1B2250" />
          <rect x="56" y="42" width="88" height="116" rx="28" fill={u('d')} />
          <rect x="143" y="82" width="6" height="20" rx="3" fill="#3A4170" />
          <rect x="62" y="48" width="76" height="104" rx="22" fill="#080B1F" />
          <circle cx="100" cy="100" r="27" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="8" />
          <circle cx="100" cy="100" r="27" fill="none" stroke="#FFC72C" strokeWidth="8" strokeLinecap="round"
            strokeDasharray="120 170" transform="rotate(-90 100 100)" />
          <circle cx="100" cy="100" r="15" fill="none" stroke="#2340F0" strokeWidth="6" strokeLinecap="round"
            strokeDasharray="60 95" transform="rotate(-90 100 100)" />
          <text x="100" y="72" textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff" opacity=".7" fontFamily={F}>10:09</text>
        </>
      );
      break;
    case 'audio':
      body = (
        <>
          <defs>{light}</defs>
          <ellipse cx="100" cy="184" rx="52" ry="5" fill="#0E1330" opacity=".14" />
          <path d="M54 118V96a46 46 0 0 1 92 0v22" fill="none" stroke="#0E1330" strokeWidth="10" strokeLinecap="round" />
          <path d="M54 96a46 46 0 0 1 28-42" fill="none" stroke="#3A4170" strokeWidth="3" strokeLinecap="round" opacity=".7" />
          <rect x="34" y="104" width="38" height="72" rx="19" fill={u('l')} stroke="#CBD3EE" strokeWidth="2" />
          <rect x="128" y="104" width="38" height="72" rx="19" fill={u('l')} stroke="#CBD3EE" strokeWidth="2" />
          <rect x="62" y="116" width="10" height="48" rx="5" fill="#0E1330" />
          <rect x="128" y="116" width="10" height="48" rx="5" fill="#0E1330" />
          <circle cx="50" cy="140" r="6" fill="#FFC72C" />
          <circle cx="150" cy="140" r="6" fill="#FFC72C" />
        </>
      );
      break;
    case 'laptop':
      body = (
        <>
          <defs>
            {dark}
            <linearGradient id={i('b')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#E9EDFA" /><stop offset="1" stopColor="#BAC3E3" />
            </linearGradient>
          </defs>
          {shadow}
          <rect x="34" y="34" width="132" height="90" rx="10" fill={u('d')} />
          <rect x="39" y="39" width="122" height="80" rx="6" fill="#0A0E24" />
          <rect x="48" y="50" width="38" height="5" rx="2.5" fill="#7C93FF" />
          <rect x="56" y="62" width="64" height="5" rx="2.5" fill="#fff" opacity=".55" />
          <rect x="56" y="74" width="30" height="5" rx="2.5" fill="#FFC72C" />
          <rect x="92" y="74" width="40" height="5" rx="2.5" fill="#fff" opacity=".4" />
          <rect x="56" y="86" width="52" height="5" rx="2.5" fill="#7C93FF" />
          <rect x="48" y="98" width="26" height="5" rx="2.5" fill="#fff" opacity=".4" />
          <path d="M18 128h164l-9 19a7 7 0 0 1-6.3 4H33.3a7 7 0 0 1-6.3-4z" fill={u('b')} />
          <rect x="82" y="128" width="36" height="6" rx="3" fill="#A5AED2" />
        </>
      );
      break;
    default:
      body = (
        <>
          <defs>{light}</defs>
          {shadow}
          <path d="M100 150c0 22-40 12-40 34" fill="none" stroke="#0E1330" strokeWidth="5" strokeLinecap="round" opacity=".85" />
          <rect x="80" y="24" width="9" height="24" rx="2" fill="#B2BCE0" />
          <rect x="111" y="24" width="9" height="24" rx="2" fill="#B2BCE0" />
          <rect x="60" y="44" width="80" height="108" rx="22" fill={u('l')} stroke="#CBD3EE" strokeWidth="2" />
          <text x="100" y="92" textAnchor="middle" fontSize="22" fontWeight="800" fill="#2340F0" fontFamily={F}>20W</text>
          <rect x="82" y="102" width="36" height="4" rx="2" fill="#C3CBE8" />
          <rect x="84" y="124" width="32" height="13" rx="6.5" fill="#0E1330" />
          <rect x="91" y="129" width="18" height="3.5" rx="1.75" fill="#3A4170" />
        </>
      );
  }
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {body}
    </svg>
  );
}
