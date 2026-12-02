import React, { useState } from 'react';

interface MimiPortraitProps {
  mood: 'smile' | 'gentle' | 'cheer';
  size?: number;
}

/**
 * Warm Feather Land storybook portrait of Mimi (蜜蜜) using the generated art asset
 * with subtle mood badges and graceful SVG fallback.
 */
export const MimiPortrait: React.FC<MimiPortraitProps> = ({ mood, size = 84 }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    const ringColor = mood === 'cheer' ? '#7FA97B' : mood === 'gentle' ? '#E59472' : '#5A4637';
    return (
      <div
        className={`mimi-avatar-frame mood-${mood}`}
        style={{
          width: size,
          height: size,
          borderColor: ringColor,
        }}
        aria-label="蜜蜜"
      >
        <img
          src="./assets/mimi-avatar.png"
          alt="蜜蜜"
          className="mimi-avatar-img"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="蜜蜜"
      style={{ flexShrink: 0 }}
    >
      {/* Soft warm backdrop badge */}
      <circle cx="60" cy="60" r="55" fill="#F8EEDB" stroke="#5A4637" strokeWidth="2.8" />
      <circle cx="60" cy="60" r="49" fill="#FFF9EE" stroke="#E4D1B3" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* Back hair */}
      <path
        d="M27 64 C24 38, 36 22, 60 22 C84 22, 96 38, 93 64 C94 82, 85 95, 76 96 L44 96 C35 95, 26 82, 27 64 Z"
        fill="#7E5942"
        stroke="#5A4637"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Sage green pinafore dress & cream blouse */}
      <path
        d="M32 108 C36 90, 46 84, 60 84 C74 84, 84 90, 88 108 Z"
        fill="#FAF4E8"
        stroke="#5A4637"
        strokeWidth="2.4"
      />
      <path
        d="M42 88 L46 108 L74 108 L78 88 Q60 95 42 88 Z"
        fill="#7FA97B"
        stroke="#5A4637"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="96" r="2.2" fill="#F3E7D2" />
      <circle cx="72" cy="96" r="2.2" fill="#F3E7D2" />

      {/* Neck & face */}
      <rect x="54" y="76" width="12" height="12" rx="5" fill="#FBE1CA" stroke="#5A4637" strokeWidth="2" />
      <ellipse cx="60" cy="59" rx="25" ry="24" fill="#FDE5CF" stroke="#5A4637" strokeWidth="2.5" />

      {/* Bangs */}
      <path
        d="M34 54 C35 34, 48 25, 60 25 C74 25, 86 35, 86 54 C80 48, 75 43, 71 51 C66 43, 57 42, 51 50 C45 43, 39 48, 34 54 Z"
        fill="#8E664D"
        stroke="#5A4637"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Cute little green leaf hairclip */}
      <g transform="translate(80 39) rotate(22)">
        <ellipse cx="0" cy="0" rx="8" ry="4.5" fill="#7FA97B" stroke="#5A4637" strokeWidth="2" />
        <path d="M-4 0 L5 0" stroke="#5A4637" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* Rosy cheeks */}
      <ellipse cx="44" cy="65" rx="5.5" ry="3.2" fill="#F29E8E" fillOpacity="0.55" />
      <ellipse cx="76" cy="65" rx="5.5" ry="3.2" fill="#F29E8E" fillOpacity="0.55" />

      {/* Eyes by mood */}
      {mood === 'cheer' ? (
        <>
          <path d="M44 58 Q49 52 54 58" stroke="#4B372B" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M66 58 Q71 52 76 58" stroke="#4B372B" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="49" cy="58" r="3.6" fill="#4B372B" />
          <circle cx="50.4" cy="56.6" r="1.3" fill="#FFFFFF" />
          <circle cx="71" cy="58" r="3.6" fill="#4B372B" />
          <circle cx="72.4" cy="56.6" r="1.3" fill="#FFFFFF" />
        </>
      )}

      {/* Brows & Mouth by mood */}
      {mood === 'gentle' ? (
        <>
          <path d="M44 50 Q49 48 53 51" stroke="#5A4637" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M76 50 Q71 48 67 51" stroke="#5A4637" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M55 69 Q60 73 65 69" stroke="#5A4637" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </>
      ) : mood === 'cheer' ? (
        <>
          <path d="M53 67 Q60 76 67 67 Z" fill="#E58B7B" stroke="#5A4637" strokeWidth="2" strokeLinejoin="round" />
          {/* Little sparkle stars */}
          <path d="M22 33 L24 28 L26 33 L31 35 L26 37 L24 42 L22 37 L17 35 Z" fill="#E9BA63" />
          <path d="M97 26 L98.5 22 L100 26 L104 27.5 L100 29 L98.5 33 L97 29 L93 27.5 Z" fill="#E9BA63" />
        </>
      ) : (
        <path d="M54 68 Q60 73.5 66 68" stroke="#5A4637" strokeWidth="2.3" strokeLinecap="round" fill="none" />
      )}
    </svg>
  );
};

/**
 * Full storybook ending illustration: sunlit room, Mimi gently cuddling radiant adult Grey Baby.
 * Uses the generated high-resolution Feather Land illustration with graceful SVG fallback.
 */
export const EndingIllustration: React.FC<{ speaking: boolean }> = ({ speaking }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <div className={`ending-art-photo-wrap ${speaking ? 'speaking' : ''}`}>
        <img
          src="./assets/ending-mimi-greybaby.png"
          alt="蜜蜜温柔抚摸成年灰宝宝温馨同框"
          className="ending-illustration-img"
          onError={() => setImgFailed(true)}
        />
        {speaking && (
          <div className="ending-sparkle-overlay" aria-hidden="true">
            <span className="ending-note n1">♪</span>
            <span className="ending-note n2">♥</span>
            <span className="ending-note n3">✦</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 640 340"
      className="ending-illustration-svg"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="蜜蜜温柔抚摸成年灰宝宝温馨同框"
    >
      <defs>
        <linearGradient id="endWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDF4DF" />
          <stop offset="100%" stopColor="#F1DFC2" />
        </linearGradient>
        <linearGradient id="sunBeamEnd" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#FFF0B8" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FFF0B8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="birdHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE69A" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#FFE69A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sunlit room backdrop */}
      <rect x="0" y="0" width="640" height="340" rx="22" fill="url(#endWall)" />

      {/* Big cozy forest window */}
      <rect x="120" y="22" width="400" height="186" rx="20" fill="#CFEAF0" stroke="#C69D6B" strokeWidth="10" />
      <rect x="115" y="17" width="410" height="196" rx="24" fill="none" stroke="#5A4637" strokeWidth="2.8" />
      {/* Distant hills & trees */}
      <path d="M125 203 Q220 120 340 156 Q440 116 515 152 L515 203 Z" fill="#9BBF9E" />
      <path d="M125 203 Q240 150 380 176 Q460 158 515 182 L515 203 Z" fill="#7CA680" />
      <circle cx="436" cy="76" r="24" fill="#FFF5C6" />
      <line x1="320" y1="22" x2="320" y2="208" stroke="#C69D6B" strokeWidth="6" />
      <line x1="120" y1="122" x2="520" y2="122" stroke="#C69D6B" strokeWidth="6" />

      {/* Warm floor */}
      <rect x="0" y="236" width="640" height="104" fill="#DFBE93" />
      <line x1="0" y1="236" x2="640" y2="236" stroke="#5A4637" strokeWidth="2.5" />

      {/* Golden diagonal sunlight streaming across Mimi and Grey Baby */}
      <polygon points="170,22 490,22 610,340 190,340" fill="url(#sunBeamEnd)" />

      {/* Mimi on the left-center leaning gently toward Grey Baby */}
      <g transform="translate(155, 84)">
        {/* Back hair */}
        <path
          d="M36 92 C28 45, 52 16, 94 16 C136 16, 158 46, 150 96 C152 132, 134 156, 118 158 L64 158 C46 156, 30 128, 36 92 Z"
          fill="#7E5942"
          stroke="#5A4637"
          strokeWidth="3.2"
        />
        {/* Shoulders & pinafore */}
        <path
          d="M28 242 C36 176, 62 152, 96 152 C132 152, 162 178, 170 242 Z"
          fill="#FAF4E8"
          stroke="#5A4637"
          strokeWidth="3"
        />
        <path
          d="M54 162 L64 242 L134 242 L144 162 Q98 180 54 162 Z"
          fill="#7FA97B"
          stroke="#5A4637"
          strokeWidth="2.8"
        />
        {/* Gentle extended hand petting Grey Baby */}
        <path
          d="M144 188 Q186 184 212 164 Q222 157 226 166 Q228 175 214 184 Q184 206 146 212 Z"
          fill="#FDE5CF"
          stroke="#5A4637"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Head */}
        <ellipse cx="96" cy="96" rx="44" ry="42" fill="#FDE5CF" stroke="#5A4637" strokeWidth="3" />
        {/* Bangs */}
        <path
          d="M51 86 C54 50, 74 36, 96 36 C122 36, 141 52, 141 86 C130 74, 122 68, 115 80 C106 66, 92 66, 82 78 C72 68, 60 74, 51 86 Z"
          fill="#8E664D"
          stroke="#5A4637"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Leaf clip */}
        <g transform="translate(131 60) rotate(24)">
          <ellipse cx="0" cy="0" rx="13" ry="7" fill="#7FA97B" stroke="#5A4637" strokeWidth="2.4" />
        </g>
        {/* Happy curved eyes */}
        <path d="M72 95 Q81 86 90 95" stroke="#4B372B" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <path d="M106 95 Q115 86 124 95" stroke="#4B372B" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <ellipse cx="70" cy="107" rx="9" ry="5" fill="#F29E8E" fillOpacity="0.55" />
        <ellipse cx="126" cy="107" rx="9" ry="5" fill="#F29E8E" fillOpacity="0.55" />
        <path d="M87 112 Q98 123 109 112" stroke="#5A4637" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>

      {/* Radiant adult African Grey Parrot (灰宝宝) perched proudly on wooden stand */}
      <g transform="translate(415, 224)">
        <circle cx="0" cy="-14" r="96" fill="url(#birdHalo)" />
        {/* Wooden perch */}
        <rect x="-78" y="34" width="156" height="14" rx="7" fill="#C49463" stroke="#5A4637" strokeWidth="2.8" />
        <rect x="-10" y="48" width="20" height="60" rx="6" fill="#A6784C" stroke="#5A4637" strokeWidth="2.8" />

        {/* Vivid red tail */}
        <path
          d="M24 16 Q72 24 88 46 Q56 58 18 32 Z"
          fill="#D96859"
          stroke="#5A4637"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Sleek silver-grey body */}
        <ellipse cx="4" cy="4" rx="40" ry="44" transform="rotate(12 4 4)" fill="#9FA5AB" stroke="#5A4637" strokeWidth="3" />
        <ellipse cx="-12" cy="8" rx="20" ry="26" fill="#DCE0E4" />
        {/* Silvery scalloped feathers */}
        <path d="M-16 0 Q-10 8 -4 0 M-2 2 Q4 10 10 2 M-12 14 Q-6 22 0 14" stroke="#F7F9FA" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        {/* Wing */}
        <ellipse cx="16" cy="8" rx="22" ry="34" transform="rotate(-16 16 8)" fill="#828991" stroke="#5A4637" strokeWidth="2.8" />
        <path d="M10 -4 Q20 4 28 -4 M8 10 Q18 18 26 10" stroke="#D9DEE3" strokeWidth="2" strokeLinecap="round" fill="none" />

        {/* Head tilted adorably toward Mimi */}
        <g transform={speaking ? 'translate(-8, -42) rotate(-14)' : 'translate(-8, -42) rotate(-8)'}>
          <circle cx="0" cy="0" r="31" fill="#B1B6BC" stroke="#5A4637" strokeWidth="3" />
          {/* Glossy highlight */}
          <ellipse cx="10" cy="-16" rx="9" ry="4" transform="rotate(24 10 -16)" fill="#FFFFFF" fillOpacity="0.65" />
          {/* Pale eye patch */}
          <ellipse cx="-13" cy="-2" rx="15" ry="11" fill="#FAF8F2" />
          {/* Happy bright eye */}
          <circle cx="-13" cy="-2" r="7" fill="#ECE2B8" />
          <circle cx="-13" cy="-2" r="4.8" fill="#332720" />
          <circle cx="-15" cy="-4" r="1.9" fill="#FFFFFF" />
          <ellipse cx="-6" cy="9" rx="7" ry="4" fill="#E88A7D" fillOpacity="0.52" />
          {/* Beak slightly open when speaking */}
          <path
            d="M-24 -6 Q-45 -3 -39 13 Q-31 8 -23 8 Z"
            fill="#4E4743"
            stroke="#5A4637"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {speaking && (
            <path d="M-28 9 Q-35 16 -24 17 Z" fill="#E58B7B" stroke="#5A4637" strokeWidth="1.8" />
          )}
        </g>

        {/* Feet gripping perch */}
        <path d="M-12 32 L-16 42 M-6 32 L-8 42 M12 32 L10 42 M18 32 L18 42" stroke="#5A4637" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Floating warm hearts & musical notes */}
      <g fill="#E58B7B">
        <path d="M332 108 C326 98 312 102 315 113 C318 121 332 128 332 128 C332 128 346 121 349 113 C352 102 338 98 332 108 Z" />
        <path d="M485 114 C481 107 472 110 474 117 C476 123 485 127 485 127 C485 127 494 123 496 117 C498 110 489 107 485 114 Z" fillOpacity="0.8" />
      </g>
      <g fill="#E9BA63">
        <path d="M135 80 L138 72 L141 80 L149 83 L141 86 L138 94 L135 86 L127 83 Z" />
        <path d="M532 90 L534 84 L536 90 L542 92 L536 94 L534 100 L532 94 L526 92 Z" />
      </g>
    </svg>
  );
};
