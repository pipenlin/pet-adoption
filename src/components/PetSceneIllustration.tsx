import React from 'react';
import type { Pet } from '../data/pets';

interface PetSceneIllustrationProps {
  pet: Pet;
  scene: 'play' | 'nap';
}

export const PetSceneIllustration: React.FC<PetSceneIllustrationProps> = ({
  pet,
  scene,
}) => {
  const { coatPrimary, coatSecondary, earFill, noseFill, blushFill, collarColor } =
    pet.palette;

  const isPlay = scene === 'play';
  const bgTop = isPlay ? '#EAF4F1' : '#FDF1DF';
  const bgBottom = isPlay ? '#F8FBFA' : '#FFFBF5';

  const renderEars = () => {
    if (pet.species === 'cat') {
      return (
        <>
          <path
            d="M124 96 L114 48 L156 78 Z"
            fill={earFill}
            stroke={earFill}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M126 88 L120 58 L148 78 Z" fill="#F8BBD0" />
          <path
            d="M236 96 L246 48 L204 78 Z"
            fill={earFill}
            stroke={earFill}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M234 88 L240 58 L212 78 Z" fill="#F8BBD0" />
        </>
      );
    }

    if (pet.earStyle === 'floppy') {
      return (
        <>
          <ellipse
            cx="112"
            cy="128"
            rx="22"
            ry="44"
            transform="rotate(14 112 128)"
            fill={earFill}
          />
          <ellipse
            cx="248"
            cy="128"
            rx="22"
            ry="44"
            transform="rotate(-14 248 128)"
            fill={earFill}
          />
        </>
      );
    }

    return (
      <>
        <path
          d="M118 98 L95 42 L150 75 Z"
          fill={earFill}
          stroke={earFill}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path d="M119 88 L104 53 L139 74 Z" fill="#F8C8D4" />
        <path
          d="M242 98 L265 42 L210 75 Z"
          fill={earFill}
          stroke={earFill}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path d="M241 88 L256 53 L221 74 Z" fill="#F8C8D4" />
      </>
    );
  };

  const renderEyes = () => {
    if (!isPlay) {
      return (
        <>
          <path
            d="M142 125 Q152 133 162 125"
            stroke="#2C2320"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M198 125 Q208 133 218 125"
            stroke="#2C2320"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
        </>
      );
    }

    return (
      <>
        <circle cx="152" cy="123" r="7.5" fill="#2C2320" />
        <circle cx="155" cy="120" r="2.6" fill="#FFFFFF" />
        <circle cx="208" cy="123" r="7.5" fill="#2C2320" />
        <circle cx="211" cy="120" r="2.6" fill="#FFFFFF" />
      </>
    );
  };

  return (
    <svg
      viewBox="0 0 360 270"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full select-none"
      role="img"
      aria-label={`${pet.name}的${isPlay ? '玩耍' : '休息'}插畫場景`}
    >
      <defs>
        <linearGradient id={`bg-${pet.id}-${scene}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bgTop} />
          <stop offset="100%" stopColor={bgBottom} />
        </linearGradient>
      </defs>

      <rect width="360" height="270" fill={`url(#bg-${pet.id}-${scene})`} />

      {/* Background Environment Props */}
      {isPlay ? (
        <>
          <path
            d="M0 215 Q180 194 360 215 L360 270 L0 270 Z"
            fill="#D4EAE3"
          />
          <circle cx="72" cy="64" r="20" fill="#FDE68A" opacity="0.85" />
          {/* Toy prop: bouncing ball or yarn */}
          <g className="animate-float-gentle">
            <circle cx="282" cy="198" r="21" fill="#E86A17" />
            <path
              d="M267 186 Q282 200 297 186 M266 206 Q284 194 296 208"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
          </g>
          {/* Little butterfly */}
          <g transform="translate(68, 126)" opacity="0.85">
            <ellipse cx="-6" cy="0" rx="7" ry="5" fill="#F59E0B" />
            <ellipse cx="6" cy="0" rx="7" ry="5" fill="#F59E0B" />
            <line x1="0" y1="-5" x2="0" y2="6" stroke="#4A433C" strokeWidth="2" />
          </g>
        </>
      ) : (
        <>
          <ellipse cx="180" cy="222" rx="122" ry="26" fill="#E9D6BD" />
          <ellipse cx="180" cy="217" rx="98" ry="18" fill="#FFFDF9" />
          {/* Floating sleep letters */}
          <g className="animate-float-gentle">
            <text
              x="252"
              y="88"
              fill="#B8500B"
              fontSize="20"
              fontWeight="800"
              opacity="0.7"
            >
              Z
            </text>
            <text
              x="270"
              y="68"
              fill="#B8500B"
              fontSize="15"
              fontWeight="800"
              opacity="0.5"
            >
              z
            </text>
          </g>
        </>
      )}

      {/* Tail */}
      {pet.species === 'cat' ? (
        <path
          d="M225 208 Q268 190 258 154"
          stroke={coatPrimary}
          strokeWidth="15"
          fill="none"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M226 202 Q256 184 252 162"
          stroke={coatPrimary}
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
        />
      )}

      {/* Body */}
      <ellipse cx="180" cy="198" rx="52" ry="42" fill={coatPrimary} />
      <ellipse cx="180" cy="204" rx="31" ry="29" fill={coatSecondary} />

      {/* Collar / Neckerchief */}
      <path
        d="M144 166 Q180 180 216 166"
        stroke={collarColor}
        strokeWidth="9"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="180" cy="177" r="6.5" fill="#FBBF24" />

      {/* Ears & Head */}
      {renderEars()}
      <ellipse cx="180" cy="126" rx="62" ry="52" fill={coatPrimary} />

      {/* Coat patterns for calico or tabby */}
      {pet.coatPattern === 'calico' && (
        <>
          <circle cx="136" cy="100" r="19" fill="#F2994A" />
          <circle cx="222" cy="112" r="17" fill="#3E3632" />
        </>
      )}
      {pet.coatPattern === 'tabby' && (
        <path
          d="M172 80 L172 95 M180 78 L180 97 M188 80 L188 95"
          stroke="#C86D1F"
          strokeWidth="4"
          strokeLinecap="round"
        />
      )}

      {/* Muzzle Patch */}
      <ellipse cx="180" cy="143" rx="30" ry="22" fill={coatSecondary} />

      {/* Cheeks */}
      <ellipse cx="134" cy="138" rx="10" ry="5.5" fill={blushFill} opacity="0.55" />
      <ellipse cx="226" cy="138" rx="10" ry="5.5" fill={blushFill} opacity="0.55" />

      {/* Eyes */}
      {renderEyes()}

      {/* Nose & Smile */}
      {pet.species === 'cat' ? (
        <>
          <polygon points="175,137 185,137 180,143" fill={noseFill} />
          <path
            d="M170 147 Q175 153 180 147 Q185 153 190 147"
            stroke="#2C2320"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M108 132 L130 136 M106 142 L130 142 M252 132 L230 136 M254 142 L230 142"
            stroke="#7A6E65"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <ellipse cx="180" cy="136" rx="8.5" ry="6" fill={noseFill} />
          <path
            d="M168 148 Q180 158 192 148"
            stroke="#2C2320"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
          {isPlay && <ellipse cx="180" cy="156" rx="5.5" ry="7.5" fill="#F28B95" />}
        </>
      )}

      {/* Paws */}
      <ellipse cx="152" cy="218" rx="13" ry="9" fill={coatSecondary} />
      <ellipse cx="208" cy="218" rx="13" ry="9" fill={coatSecondary} />
    </svg>
  );
};
