import React, { useState } from 'react';
import { BatikMotif, SvgPatternType } from '../types/batik';

interface PatternSvgProps {
  type: SvgPatternType;
  palette?: [string, string, string];
  className?: string;
}

export const BatikPatternSvg: React.FC<PatternSvgProps> = ({
  type,
  palette = ['#3A241C', '#F4ECDD', '#B5727C'],
  className = 'w-full h-full'
}) => {
  const [dark, light, accent] = palette;
  const uid = `pat-${type}-${dark.replace('#', '')}`;

  const renderPatternDef = () => {
    switch (type) {
      case 'parang-rusak':
      case 'lereng-garut': {
        const isParang = type === 'parang-rusak';
        return (
          <pattern id={uid} width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="64" height="64" fill={isParang ? dark : light} />
            <path
              d="M0 16 C16 4, 24 28, 32 16 C40 4, 48 28, 64 16"
              fill="none"
              stroke={isParang ? light : dark}
              strokeWidth={isParang ? '9' : '5'}
              strokeLinecap="round"
            />
            <path
              d="M0 16 C16 4, 24 28, 32 16 C40 4, 48 28, 64 16"
              fill="none"
              stroke={accent}
              strokeWidth="1.6"
              strokeDasharray="3 4"
            />
            <path
              d="M0 48 C16 36, 24 60, 32 48 C40 36, 48 60, 64 48"
              fill="none"
              stroke={isParang ? light : dark}
              strokeWidth={isParang ? '9' : '5'}
              strokeLinecap="round"
            />
            {/* Mlinjon diamonds or floral accents */}
            <polygon points="16,32 20,28 24,32 20,36" fill={accent} />
            <polygon points="48,32 52,28 56,32 52,36" fill={accent} />
            <circle cx="32" cy="32" r="2" fill={isParang ? light : accent} />
          </pattern>
        );
      }

      case 'kawung':
        return (
          <pattern id={uid} width="48" height="48" patternUnits="userSpaceOnUse">
            <rect width="48" height="48" fill={dark} />
            {/* Four intersecting palm lobes */}
            <ellipse cx="24" cy="12" rx="6" ry="12" fill={light} stroke={accent} strokeWidth="1" transform="rotate(45 24 24)" />
            <ellipse cx="24" cy="36" rx="6" ry="12" fill={light} stroke={accent} strokeWidth="1" transform="rotate(45 24 24)" />
            <ellipse cx="12" cy="24" rx="12" ry="6" fill={light} stroke={accent} strokeWidth="1" transform="rotate(45 24 24)" />
            <ellipse cx="36" cy="24" rx="12" ry="6" fill={light} stroke={accent} strokeWidth="1" transform="rotate(45 24 24)" />
            <circle cx="24" cy="24" r="3" fill={accent} />
            <circle cx="0" cy="0" r="3" fill={light} />
            <circle cx="48" cy="0" r="3" fill={light} />
            <circle cx="0" cy="48" r="3" fill={light} />
            <circle cx="48" cy="48" r="3" fill={light} />
          </pattern>
        );

      case 'mega-mendung':
        return (
          <pattern id={uid} width="120" height="72" patternUnits="userSpaceOnUse">
            <rect width="120" height="72" fill={accent} fillOpacity="0.22" />
            <rect width="120" height="72" fill={light} fillOpacity="0.7" />
            <g transform="translate(8,8)">
              <path
                d="M12 28 C12 12, 36 8, 52 16 C64 4, 88 10, 96 26 C106 28, 108 42, 92 46 C72 52, 34 52, 16 44 C4 40, 2 30, 12 28 Z"
                fill={dark}
              />
              <path
                d="M18 28 C18 16, 38 14, 52 20 C62 10, 82 14, 88 26 C94 30, 94 38, 82 41 C66 45, 36 45, 22 39 C14 36, 14 30, 18 28 Z"
                fill={accent}
              />
              <path
                d="M28 29 C28 21, 44 20, 54 24 C62 18, 74 20, 78 28 C82 32, 78 36, 68 37 C54 39, 36 39, 30 35 C25 33, 25 30, 28 29 Z"
                fill={light}
              />
              <path d="M46 29 C52 25, 62 27, 60 32 C57 35, 50 33, 52 30" fill="none" stroke={dark} strokeWidth="1.6" strokeLinecap="round" />
            </g>
          </pattern>
        );

      case 'truntum':
        return (
          <pattern id={uid} width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill={dark} />
            {[0, 45, 90, 135].map((deg) => (
              <ellipse
                key={deg}
                cx="20"
                cy="20"
                rx="3"
                ry="12"
                fill={light}
                transform={`rotate(${deg} 20 20)`}
              />
            ))}
            <circle cx="20" cy="20" r="3.5" fill={accent} />
            <circle cx="0" cy="0" r="2.2" fill={light} />
            <circle cx="40" cy="0" r="2.2" fill={light} />
            <circle cx="0" cy="40" r="2.2" fill={light} />
            <circle cx="40" cy="40" r="2.2" fill={light} />
          </pattern>
        );

      case 'sidomukti':
      case 'sidoasih':
        return (
          <pattern id={uid} width="64" height="64" patternUnits="userSpaceOnUse">
            <rect width="64" height="64" fill={light} />
            <path d="M32 0 L64 32 L32 64 L0 32 Z" fill="none" stroke={dark} strokeWidth="3.5" />
            <path d="M32 6 L58 32 L32 58 L6 32 Z" fill="none" stroke={accent} strokeWidth="1.2" strokeDasharray="2 2" />
            {type === 'sidomukti' ? (
              <g>
                <path d="M22 36 L32 22 L42 36 Z" fill={dark} />
                <circle cx="32" cy="18" r="2.5" fill={accent} />
                <path d="M18 28 C14 20, 24 18, 28 24" fill="none" stroke={accent} strokeWidth="1.5" />
                <path d="M46 28 C50 20, 40 18, 36 24" fill="none" stroke={accent} strokeWidth="1.5" />
              </g>
            ) : (
              <g>
                <circle cx="32" cy="32" r="9" fill="none" stroke={dark} strokeWidth="1.5" />
                <circle cx="32" cy="23" r="3" fill={accent} />
                <circle cx="32" cy="41" r="3" fill={accent} />
                <circle cx="23" cy="32" r="3" fill={accent} />
                <circle cx="41" cy="32" r="3" fill={accent} />
                <circle cx="32" cy="32" r="2.5" fill={dark} />
              </g>
            )}
          </pattern>
        );

      case 'sekar-jagad':
        return (
          <pattern id={uid} width="80" height="80" patternUnits="userSpaceOnUse">
            <rect width="80" height="80" fill={light} />
            <path d="M0,20 C25,5 45,35 80,18 L80,55 C50,42 30,72 0,52 Z" fill={accent} fillOpacity="0.28" stroke={dark} strokeWidth="2.5" />
            <circle cx="20" cy="34" r="6" fill="none" stroke={dark} strokeWidth="1.3" />
            <circle cx="20" cy="34" r="2" fill={dark} />
            <path d="M52 28 L64 40 M64 28 L52 40" stroke={dark} strokeWidth="1.6" />
            <circle cx="22" cy="10" r="2" fill={dark} />
            <circle cx="60" cy="68" r="4" fill={accent} />
          </pattern>
        );

      case 'tambal':
        return (
          <pattern id={uid} width="64" height="64" patternUnits="userSpaceOnUse">
            <rect width="64" height="64" fill={light} />
            <polygon points="0,0 64,0 32,32" fill={dark} fillOpacity="0.88" stroke={light} strokeWidth="1.5" />
            <polygon points="0,64 64,64 32,32" fill={accent} fillOpacity="0.65" stroke={light} strokeWidth="1.5" />
            <circle cx="32" cy="12" r="3" fill={light} />
            <circle cx="24" cy="12" r="1.5" fill={accent} />
            <circle cx="40" cy="12" r="1.5" fill={accent} />
            <path d="M12 28 L12 36 M52 28 L52 36" stroke={dark} strokeWidth="1.5" />
            <circle cx="32" cy="52" r="3" fill={dark} />
          </pattern>
        );

      case 'ceplok-grompol':
        return (
          <pattern id={uid} width="56" height="56" patternUnits="userSpaceOnUse">
            <rect width="56" height="56" fill={light} />
            <rect x="4" y="4" width="48" height="48" fill="none" stroke={dark} strokeWidth="2" />
            <circle cx="28" cy="28" r="16" fill="none" stroke={dark} strokeWidth="1.8" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <circle
                key={a}
                cx={28 + Math.cos((a * Math.PI) / 180) * 10}
                cy={28 + Math.sin((a * Math.PI) / 180) * 10}
                r="3.2"
                fill={accent}
              />
            ))}
            <circle cx="28" cy="28" r="5" fill={dark} />
          </pattern>
        );

      case 'nitik':
        return (
          <pattern id={uid} width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill={dark} />
            {[8, 14, 20, 26, 32].map((x) =>
              [8, 14, 20, 26, 32].map((y) => {
                const dist = Math.abs(x - 20) + Math.abs(y - 20);
                if (dist === 12 || dist === 0) {
                  return <rect key={`${x}-${y}`} x={x - 1.5} y={y - 1.5} width="3" height="3" fill={light} />;
                }
                if (dist === 6) {
                  return <rect key={`${x}-${y}`} x={x - 1.5} y={y - 1.5} width="3" height="3" fill={accent} />;
                }
                return null;
              })
            )}
          </pattern>
        );

      case 'gringsing':
        return (
          <pattern id={uid} width="32" height="32" patternUnits="userSpaceOnUse">
            <rect width="32" height="32" fill={light} />
            <path d="M0 16 A16 16 0 0 1 32 16" fill="none" stroke={dark} strokeWidth="2" />
            <path d="M-16 32 A16 16 0 0 1 16 32" fill="none" stroke={dark} strokeWidth="2" />
            <path d="M16 32 A16 16 0 0 1 48 32" fill="none" stroke={dark} strokeWidth="2" />
            <circle cx="16" cy="10" r="2.2" fill={accent} />
            <circle cx="0" cy="26" r="2.2" fill={accent} />
            <circle cx="32" cy="26" r="2.2" fill={accent} />
          </pattern>
        );

      case 'buketan':
      case 'tiga-negeri':
      case 'gentongan':
        return (
          <pattern id={uid} width="76" height="76" patternUnits="userSpaceOnUse">
            <rect width="76" height="76" fill={light} />
            <path d="M12 64 C24 44, 48 36, 62 16" fill="none" stroke={dark} strokeWidth="1.6" />
            <circle cx="46" cy="30" r="10" fill={accent} fillOpacity="0.72" stroke={dark} strokeWidth="1.2" />
            <circle cx="46" cy="30" r="4" fill={light} />
            <ellipse cx="26" cy="46" rx="8" ry="4" transform="rotate(-35 26 46)" fill={dark} fillOpacity="0.78" />
            <ellipse cx="56" cy="52" rx="7" ry="3.5" transform="rotate(25 56 52)" fill={accent} fillOpacity="0.65" />
            <circle cx="16" cy="18" r="1.5" fill={dark} />
            <circle cx="64" cy="64" r="1.5" fill={dark} />
            <circle cx="24" cy="24" r="1.2" fill={accent} />
          </pattern>
        );

      case 'pring-sedapur':
        return (
          <pattern id={uid} width="48" height="64" patternUnits="userSpaceOnUse">
            <rect width="48" height="64" fill={light} />
            <line x1="16" y1="0" x2="16" y2="64" stroke={dark} strokeWidth="4" />
            <line x1="12" y1="22" x2="20" y2="22" stroke={light} strokeWidth="1.5" />
            <line x1="12" y1="48" x2="20" y2="48" stroke={light} strokeWidth="1.5" />
            <line x1="34" y1="0" x2="34" y2="64" stroke={accent} strokeWidth="3" />
            <ellipse cx="24" cy="16" rx="7" ry="2.2" transform="rotate(-25 24 16)" fill={dark} />
            <ellipse cx="42" cy="38" rx="7" ry="2.2" transform="rotate(22 42 38)" fill={dark} />
          </pattern>
        );

      case 'besurek':
        return (
          <pattern id={uid} width="72" height="72" patternUnits="userSpaceOnUse">
            <rect width="72" height="72" fill={light} />
            {/* Stylized Rafflesia five petals */}
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="36"
                cy="24"
                rx="6"
                ry="11"
                fill={accent}
                fillOpacity="0.82"
                stroke={dark}
                strokeWidth="1"
                transform={`rotate(${deg} 36 36)`}
              />
            ))}
            <circle cx="36" cy="36" r="5" fill={dark} />
            {/* Ornamental calligraphic stroke border */}
            <path d="M6 62 C20 56, 30 66, 44 60 C56 54, 62 64, 68 58" fill="none" stroke={dark} strokeWidth="2.2" strokeLinecap="round" />
          </pattern>
        );

      case 'cendrawasih':
      default:
        return (
          <pattern id={uid} width="80" height="80" patternUnits="userSpaceOnUse">
            <rect width="80" height="80" fill={light} />
            {/* Sentani spiral + Cendrawasih plume */}
            <path
              d="M16 56 C24 28, 48 16, 66 26 C54 34, 46 42, 62 56"
              fill="none"
              stroke={accent}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="24" cy="24" r="9" fill="none" stroke={dark} strokeWidth="1.6" />
            <circle cx="24" cy="24" r="3" fill={accent} />
            <polygon points="56,66 64,52 72,66" fill={dark} />
          </pattern>
        );
    }
  };

  return (
    <svg viewBox="0 0 320 240" className={className} preserveAspectRatio="xMidYMid slice">
      <defs>
        {renderPatternDef()}
        <filter id={`${uid}-weave`} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" result="noise" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.06" />
          </feComponentTransfer>
          <feBlend in="SourceGraphic" mode="multiply" />
        </filter>
      </defs>
      <rect width="320" height="240" fill={`url(#${uid})`} />
      <rect width="320" height="240" fill="#FBF8F3" fillOpacity="0.07" />
    </svg>
  );
};

interface MotifVisualFrameProps {
  motif: BatikMotif;
  mode?: 'auto' | 'photo' | 'pattern';
  className?: string;
}

export const MotifVisualFrame: React.FC<MotifVisualFrameProps> = ({
  motif,
  mode = 'auto',
  className = 'aspect-[4/3] w-full'
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const palette: [string, string, string] = [
    motif.colors[0]?.hex || '#3A241C',
    motif.colors.find((c) => c.hex.toLowerCase() > '#c')?.hex || '#F4ECDD',
    motif.colors[1]?.hex || '#B5727C'
  ];

  const showPhoto = mode !== 'pattern' && Boolean(motif.imageUrl) && !imgFailed;

  return (
    <div className={`relative overflow-hidden bg-[#EFE5D8] ${className}`}>
      {showPhoto ? (
        <img
          src={motif.imageUrl}
          alt={`${motif.name} — ${motif.regionLabel} traditional batik textile`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="relative h-full w-full">
          <BatikPatternSvg
            type={motif.svgPatternType}
            palette={palette}
            className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1D19]/30 via-transparent to-[#FBF8F3]/10" />
        </div>
      )}
    </div>
  );
};
