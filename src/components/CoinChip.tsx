import React from 'react';
import type { CoinSide } from '../types';

export function formatCoinSideLabel(side: CoinSide): 'Heads' | 'Tails' {
  return side === 'Ruby' ? 'Heads' : 'Tails';
}

export function formatCoinSideShort(side: CoinSide): 'H' | 'T' {
  return side === 'Ruby' ? 'H' : 'T';
}

interface CoinChipProps {
  side: CoinSide;
  sizeClass?: string;
  className?: string;
}

const NOTCH_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

/**
 * Clean, non-AI machined casino chip vector for Coinflip.
 * Heads ('Ruby' internal key) = obsidian black chip with white rim notches and 'H'.
 * Tails ('Sapphire' internal key) = crisp pearl-white chip with dark rim notches and 'T'.
 */
export function CoinChip({
  side,
  sizeClass = 'w-11 h-11',
  className = '',
}: CoinChipProps) {
  const isHeads = side === 'Ruby';

  return (
    <svg
      viewBox="0 0 120 120"
      aria-label={isHeads ? 'Heads (H) coin' : 'Tails (T) coin'}
      className={`select-none shrink-0 ${sizeClass} ${className}`}
    >
      <defs>
        <linearGradient
          id={isHeads ? 'chip-heads-base' : 'chip-tails-base'}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          {isHeads ? (
            <>
              <stop offset="0%" stopColor="#2c3038" />
              <stop offset="48%" stopColor="#121418" />
              <stop offset="100%" stopColor="#07080a" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="52%" stopColor="#e6eaf0" />
              <stop offset="100%" stopColor="#cbd3de" />
            </>
          )}
        </linearGradient>
        <linearGradient
          id={isHeads ? 'chip-heads-inner' : 'chip-tails-inner'}
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          {isHeads ? (
            <>
              <stop offset="0%" stopColor="#1f232a" />
              <stop offset="100%" stopColor="#0e1014" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#dde3ec" />
            </>
          )}
        </linearGradient>
        <linearGradient id="chip-sheen" x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
          <stop offset="42%" stopColor="rgba(255,255,255,0.03)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.18)" />
        </linearGradient>
      </defs>

      {/* Outer disc */}
      <circle
        cx="60"
        cy="60"
        r="57"
        fill={`url(#${isHeads ? 'chip-heads-base' : 'chip-tails-base'})`}
        stroke={isHeads ? '#47505e' : '#9aa4b2'}
        strokeWidth="2.5"
      />

      {/* Crisp casino chip edge notches (alternating pairs) */}
      <g>
        {NOTCH_ANGLES.filter((_, i) => i % 2 === 0).map((angle) => (
          <rect
            key={angle}
            x="54"
            y="4"
            width="12"
            height="11"
            rx="2"
            fill={isHeads ? '#f1f5f9' : '#181c22'}
            transform={`rotate(${angle} 60 60)`}
          />
        ))}
      </g>

      {/* Subtle recessed rim ring */}
      <circle
        cx="60"
        cy="60"
        r="43"
        fill={`url(#${isHeads ? 'chip-heads-inner' : 'chip-tails-inner'})`}
        stroke={isHeads ? 'rgba(241,245,249,0.55)' : 'rgba(24,28,34,0.45)'}
        strokeWidth="2.5"
      />
      <circle
        cx="60"
        cy="60"
        r="37"
        fill="none"
        stroke={isHeads ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.18)'}
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* Crisp monogram */}
      <text
        x="60"
        y="76"
        textAnchor="middle"
        fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
        fontWeight="900"
        fontSize="50"
        letterSpacing="-1"
        fill={isHeads ? '#f8fafc' : '#111419'}
      >
        {isHeads ? 'H' : 'T'}
      </text>

      {/* Subtle machined light sheen */}
      <circle cx="60" cy="60" r="56" fill="url(#chip-sheen)" />
    </svg>
  );
}

/**
 * Clean non-AI vector illustration for the Dice Duels Home card.
 */
export function DiceCardArt() {
  return (
    <div className="w-full h-full flex items-center justify-center relative select-none">
      <svg viewBox="0 0 220 140" className="w-44 h-28 drop-shadow-[0_14px_22px_rgba(0,0,0,0.55)]">
        {/* Back ivory die */}
        <g transform="translate(106, 20) rotate(14)">
          <rect
            x="0"
            y="0"
            width="62"
            height="62"
            rx="14"
            fill="#f1f5f9"
            stroke="#cbd5e1"
            strokeWidth="2"
          />
          <circle cx="17" cy="17" r="5.5" fill="#181c22" />
          <circle cx="45" cy="17" r="5.5" fill="#181c22" />
          <circle cx="31" cy="31" r="5.5" fill="#181c22" />
          <circle cx="17" cy="45" r="5.5" fill="#181c22" />
          <circle cx="45" cy="45" r="5.5" fill="#181c22" />
        </g>

        {/* Front emerald die */}
        <g transform="translate(46, 36) rotate(-10)">
          <defs>
            <linearGradient id="emerald-die-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="55%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>
          <rect
            x="0"
            y="0"
            width="72"
            height="72"
            rx="16"
            fill="url(#emerald-die-grad)"
            stroke="#a7f3d0"
            strokeWidth="2"
          />
          <circle cx="20" cy="20" r="6.2" fill="#f8fafc" />
          <circle cx="52" cy="20" r="6.2" fill="#f8fafc" />
          <circle cx="20" cy="52" r="6.2" fill="#f8fafc" />
          <circle cx="52" cy="52" r="6.2" fill="#f8fafc" />
          <circle cx="36" cy="36" r="6.2" fill="#f8fafc" />
        </g>

        {/* Small accent dark die */}
        <g transform="translate(132, 74) rotate(-18)">
          <rect
            x="0"
            y="0"
            width="42"
            height="42"
            rx="10"
            fill="#1e242c"
            stroke="#475569"
            strokeWidth="1.8"
          />
          <circle cx="13" cy="13" r="3.8" fill="#f8fafc" />
          <circle cx="29" cy="29" r="3.8" fill="#f8fafc" />
          <circle cx="21" cy="21" r="3.8" fill="#f8fafc" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Clean non-AI vector illustration for the Coinflip Home card.
 */
export function CoinflipCardArt() {
  return (
    <div className="w-full h-full flex items-center justify-center relative select-none">
      <div className="flex items-center -space-x-5 drop-shadow-[0_14px_24px_rgba(0,0,0,0.6)]">
        <CoinChip
          side="Sapphire"
          sizeClass="w-24 h-24 sm:w-26 sm:h-26"
          className="-rotate-12 group-hover:-rotate-6 transition-transform duration-300"
        />
        <CoinChip
          side="Ruby"
          sizeClass="w-26 h-26 sm:w-28 sm:h-28 relative z-10"
          className="rotate-6 group-hover:rotate-12 transition-transform duration-300"
        />
      </div>
    </div>
  );
}

/**
 * Clean non-AI vector illustration for the Jackpot Vault Home card.
 */
export function JackpotCardArt() {
  return (
    <div className="w-full h-full flex items-center justify-center relative select-none">
      <svg viewBox="0 0 220 140" className="w-48 h-32 drop-shadow-[0_14px_22px_rgba(0,0,0,0.6)]">
        <defs>
          <linearGradient id="vault-door-body" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#262c36" />
            <stop offset="55%" stopColor="#141820" />
            <stop offset="100%" stopColor="#0b0d12" />
          </linearGradient>
          <linearGradient id="vault-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="52%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>
        {/* Rounded square vault door frame */}
        <rect
          x="36"
          y="16"
          width="108"
          height="108"
          rx="22"
          fill="url(#vault-door-body)"
          stroke="#4b5563"
          strokeWidth="3"
        />
        {/* Corner rivets */}
        {[
          [50, 30],
          [130, 30],
          [50, 110],
          [130, 110],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" fill="#64748b" />
        ))}
        {/* Hinges */}
        <rect x="30" y="34" width="9" height="22" rx="3" fill="#64748b" />
        <rect x="30" y="84" width="9" height="22" rx="3" fill="#64748b" />
        {/* Outer gold handle wheel */}
        <circle cx="90" cy="70" r="32" fill="none" stroke="url(#vault-gold)" strokeWidth="6" />
        {/* Distinct handle spokes */}
        {[0, 90, 180, 270].map((deg) => (
          <line
            key={deg}
            x1="90"
            y1="70"
            x2="90"
            y2="34"
            stroke="url(#vault-gold)"
            strokeWidth="6"
            strokeLinecap="round"
            transform={`rotate(${deg} 90 70)`}
          />
        ))}
        {[45, 135, 225, 315].map((deg) => (
          <line
            key={deg}
            x1="90"
            y1="70"
            x2="90"
            y2="42"
            stroke="url(#vault-gold)"
            strokeWidth="4.5"
            strokeLinecap="round"
            transform={`rotate(${deg} 90 70)`}
          />
        ))}
        <circle cx="90" cy="70" r="12" fill="url(#vault-gold)" />
        <circle cx="90" cy="70" r="5" fill="#11151b" />

        {/* Cleanly separated cyan gem badge */}
        <g transform="translate(132, 52)">
          <polygon points="26,0 52,20 26,54 0,20" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="2.2" />
          <polygon points="26,0 38,20 26,54 14,20" fill="#7dd3fc" opacity="0.7" />
          <polygon points="26,0 52,20 38,20" fill="#e0f2fe" opacity="0.6" />
          <line x1="0" y1="20" x2="52" y2="20" stroke="#e0f2fe" strokeWidth="1.5" opacity="0.85" />
        </g>
      </svg>
    </div>
  );
}
