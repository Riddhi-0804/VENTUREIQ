import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';

export interface VentureIQCardProps {
  /** Override cardholder name (defaults to fictional label) */
  cardholderName?: string;
  /** Override masked card number (defaults to fictional masked pattern) */
  maskedNumber?: string;
  /** Override expiry label (defaults to fictional date) */
  expiryDate?: string;
  /** Optional className applied to the outer interactive stage */
  className?: string;
  /** Optional callback fired when flip state changes */
  onFlipChange?: (isFlipped: boolean) => void;
  /** Optional callback fired when user clicks the card (mouse click) to expand its control centre */
  onCardClick?: () => void;
  /** When true, applies a subtle 3D press/expand transformation cue */
  isTransforming?: boolean;
}

/** Crisp geometric VENTUREIQ prism emblem representing upward capital clarity */
function VentureIQMark({ sizeClass = 'w-[6.2cqw] h-[6.2cqw]' }: { sizeClass?: string }) {
  const uid = useId().replace(/:/g, '');
  const goldId = `viq-mark-gold-${uid}`;
  const silverId = `viq-mark-silver-${uid}`;

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={sizeClass}
    >
      <defs>
        <linearGradient id={goldId} x1="4" y1="6" x2="32" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBEAB8" />
          <stop offset="48%" stopColor="#D7AA4E" />
          <stop offset="100%" stopColor="#A97922" />
        </linearGradient>
        <linearGradient id={silverId} x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F4F5F7" />
          <stop offset="58%" stopColor="#C3C8D1" />
          <stop offset="100%" stopColor="#8E94A0" />
        </linearGradient>
      </defs>
      <path
        d="M5.5 7.5L15.4 29.2C15.9 30.3 17.5 30.3 18 29.2L22.2 19.6L16.7 7.5H5.5Z"
        fill={`url(#${silverId})`}
      />
      <path
        d="M20.4 7.5L24.5 16.5L30.5 7.5H20.4Z"
        fill={`url(#${goldId})`}
      />
      <path
        d="M17.2 28.6L28.6 11.4"
        stroke={`url(#${goldId})`}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

/** Realistic recessed brushed-gold EMV smart chip */
function EmvChip() {
  return (
    <div
      className="relative w-[13.2cqw] aspect-[1.28/1] rounded-[14%/18%] overflow-hidden"
      style={{
        boxShadow:
          'inset 0 1px 1px rgba(255, 250, 224, 0.72), inset 0 -1px 1.5px rgba(84, 56, 12, 0.65), 0 1px 2px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(96, 68, 18, 0.55)',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 78" className="w-full h-full block" fill="none">
        <defs>
          <linearGradient id="viq-chip-base" x1="0" y1="0" x2="100" y2="78" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5DE98" />
            <stop offset="28%" stopColor="#DFB354" />
            <stop offset="56%" stopColor="#F6E3A6" />
            <stop offset="80%" stopColor="#C38F2F" />
            <stop offset="100%" stopColor="#E6C26B" />
          </linearGradient>
          <linearGradient id="viq-chip-sheen" x1="0" y1="0" x2="0" y2="78" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="100%" stopColor="#5C3D0C" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="viq-chip-groove" x1="0" y1="0" x2="100" y2="78" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6D4B14" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#8F6722" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#4F350B" stopOpacity="0.92" />
          </linearGradient>
        </defs>

        {/* Gold plate */}
        <rect width="100" height="78" fill="url(#viq-chip-base)" />
        <rect width="100" height="78" fill="url(#viq-chip-sheen)" />

        {/* Subtle brushed horizontal lines */}
        <g opacity="0.11" stroke="#6E4D14" strokeWidth="0.7">
          <line x1="0" y1="12" x2="100" y2="12" />
          <line x1="0" y1="22" x2="100" y2="22" />
          <line x1="0" y1="34" x2="100" y2="34" />
          <line x1="0" y1="46" x2="100" y2="46" />
          <line x1="0" y1="58" x2="100" y2="58" />
          <line x1="0" y1="68" x2="100" y2="68" />
        </g>

        {/* Outer bevel line */}
        <rect
          x="1.5"
          y="1.5"
          width="97"
          height="75"
          rx="11"
          stroke="rgba(255,250,224,0.5)"
          strokeWidth="1.2"
        />

        {/* Authentic IC contact grooves */}
        <g stroke="url(#viq-chip-groove)" strokeWidth="2.1" strokeLinejoin="round">
          {/* Center vertical spine */}
          <path d="M50 0V20M50 58V78" />
          {/* Left & right vertical rails */}
          <path d="M31 0V78M69 0V78" />
          {/* Horizontal crossbars */}
          <path d="M0 26H31M69 26H100" />
          <path d="M0 52H31M69 52H100" />
          {/* Rounded central core island */}
          <rect x="31" y="20" width="38" height="38" rx="9" fill="none" />
          {/* Subtle upper-left and lower-right contact notches */}
          <path d="M31 39H40M60 39H69" opacity="0.65" />
        </g>

        {/* Micro inner highlight along central island */}
        <rect
          x="32.8"
          y="21.8"
          width="34.4"
          height="34.4"
          rx="7.5"
          stroke="rgba(255,248,214,0.45)"
          strokeWidth="0.9"
        />
      </svg>
    </div>
  );
}

/** Brushed metallic contactless NFC wave emblem */
function ContactlessIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="w-[5.2cqw] h-[5.2cqw] opacity-85"
    >
      <defs>
        <linearGradient id="viq-nfc-grad" x1="4" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E9ECF0" />
          <stop offset="55%" stopColor="#D8C293" />
          <stop offset="100%" stopColor="#9E9EA6" />
        </linearGradient>
      </defs>
      <path
        d="M8.8 10.6C10.5 12.6 10.5 15.4 8.8 17.4"
        stroke="url(#viq-nfc-grad)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M12.7 8.1C15.8 11.4 15.8 16.6 12.7 19.9"
        stroke="url(#viq-nfc-grad)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M16.7 5.6C21.2 10.2 21.2 17.8 16.7 22.4"
        stroke="url(#viq-nfc-grad)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Layered curved dark obsidian waves & refined metallic gold ribbons (front artwork) */
function FrontWaveArtwork() {
  return (
    <svg
      viewBox="0 0 856 540"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    >
      <defs>
        <linearGradient id="viq-dark-wave-1" x1="0" y1="0" x2="540" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A2E35" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#17191D" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#090A0C" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="viq-dark-wave-2" x1="200" y1="540" x2="856" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#14161A" stopOpacity="0.72" />
          <stop offset="52%" stopColor="#23262D" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#0F1013" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id="viq-gold-hero" x1="190" y1="520" x2="856" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6E4E16" stopOpacity="0.1" />
          <stop offset="18%" stopColor="#C49234" stopOpacity="0.88" />
          <stop offset="46%" stopColor="#FAE8B2" />
          <stop offset="70%" stopColor="#CE9B3C" />
          <stop offset="88%" stopColor="#F4DC94" />
          <stop offset="100%" stopColor="#8E641C" />
        </linearGradient>
        <linearGradient id="viq-gold-thin" x1="0" y1="385" x2="856" y2="265" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3DA94" stopOpacity="0.95" />
          <stop offset="28%" stopColor="#C79638" stopOpacity="0.62" />
          <stop offset="62%" stopColor="#F8E7B4" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#A97924" stopOpacity="0.48" />
        </linearGradient>
        <linearGradient id="viq-gold-deep" x1="480" y1="540" x2="856" y2="335" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8F6720" stopOpacity="0" />
          <stop offset="35%" stopColor="#D6A84C" stopOpacity="0.85" />
          <stop offset="68%" stopColor="#FBF0CB" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#A87A24" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id="viq-gold-ribbon-fill" x1="250" y1="540" x2="856" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A67622" stopOpacity="0.12" />
          <stop offset="38%" stopColor="#E4BA61" stopOpacity="0.95" />
          <stop offset="56%" stopColor="#FFF0C4" stopOpacity="0.98" />
          <stop offset="78%" stopColor="#C49133" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#7C5616" stopOpacity="0.35" />
        </linearGradient>
        <filter id="viq-gold-soft-glow" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Architectural layered dark curved surfaces */}
      <path
        d="M0 0H465C392 98 308 168 186 196C98 216 42 252 0 294V0Z"
        fill="url(#viq-dark-wave-1)"
      />
      <path
        d="M0 370C178 398 338 342 478 260C604 186 728 158 856 184V540H0V370Z"
        fill="url(#viq-dark-wave-2)"
      />
      <path
        d="M276 540C374 446 502 362 666 346C744 338 806 348 856 368V540H276Z"
        fill="rgba(8,9,11,0.68)"
      />

      {/* Subtle top-edge tonal curve lip */}
      <path
        d="M0 292C44 250 100 215 188 195C310 167 394 97 466 0"
        stroke="rgba(255,255,255,0.065)"
        strokeWidth="1.2"
      />

      {/* Sweeping fine champagne-gold contour hairlines */}
      <path
        d="M-6 378C164 422 332 396 474 304C608 216 742 192 864 258"
        stroke="url(#viq-gold-thin)"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.78"
      />
      <path
        d="M174 548C338 424 494 316 668 292C746 281 810 296 864 328"
        stroke="url(#viq-gold-hero)"
        strokeWidth="1.7"
        opacity="0.72"
      />

      {/* Signature sculpted brushed-gold wave ribbon */}
      <path
        d="M262 544C368 468 492 384 636 370C728 361 804 388 864 426L864 446C798 404 720 382 630 392C504 406 394 478 296 544Z"
        fill="url(#viq-gold-ribbon-fill)"
        filter="url(#viq-gold-soft-glow)"
        opacity="0.92"
      />
      {/* Crisp inner specular filament along the hero ribbon */}
      <path
        d="M286 542C388 470 502 392 636 380C724 372 798 396 862 434"
        stroke="#FFF6D8"
        strokeWidth="1.35"
        opacity="0.75"
      />

      {/* Secondary sweeping metallic ribbon crossing lower-right corner */}
      <path
        d="M524 546C578 466 648 398 734 366C784 348 826 346 864 352L864 362C824 356 786 359 740 378C662 410 598 474 552 546Z"
        fill="url(#viq-gold-deep)"
        opacity="0.9"
      />

      {/* Fine grounding hairline across far bottom-right */}
      <path
        d="M642 544C696 476 768 432 862 420"
        stroke="url(#viq-gold-thin)"
        strokeWidth="1.25"
        opacity="0.58"
      />

      {/* Dark scrim near left-bottom typography zone to ensure crisp legibility */}
      <path
        d="M0 300H380V540H0V300Z"
        fill="url(#viq-dark-wave-1)"
        opacity="0.22"
      />
    </svg>
  );
}

/** Subtle dark curved continuation + gold micro-accent for the back face */
function BackWaveArtwork() {
  return (
    <svg
      viewBox="0 0 856 540"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    >
      <defs>
        <linearGradient id="viq-back-wave" x1="856" y1="0" x2="120" y2="540" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#262A31" stopOpacity="0.46" />
          <stop offset="55%" stopColor="#121418" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#090A0C" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="viq-back-gold-line" x1="0" y1="504" x2="856" y2="480" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A97A24" stopOpacity="0" />
          <stop offset="32%" stopColor="#D7AA4E" stopOpacity="0.52" />
          <stop offset="68%" stopColor="#F4DE9A" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#8E641C" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <path
        d="M856 180C710 218 594 316 498 422C450 474 402 512 344 540H856V180Z"
        fill="url(#viq-back-wave)"
      />
      <path
        d="M0 492C210 510 476 472 856 410"
        stroke="url(#viq-back-gold-line)"
        strokeWidth="1.2"
        opacity="0.72"
      />
    </svg>
  );
}

/**
 * Reusable interactive 3D VENTUREIQ credit card component.
 *
 * Transform architecture (strictly decoupled to prevent conflicting transforms):
 *   Stage (perspective + pointer handlers + synchronized ambient shadow)
 *     └── Float layer (pure CSS vertical breathing keyframes)
 *           └── Tilt layer (rAF-lerped rotateX / rotateY + subtle scale)
 *                 └── Flip rotor (CSS 3D rotateY 0° ↔ 180°)
 *                       ├── Front face (translateZ +2.2px, backface-visibility hidden)
 *                       ├── 3 core milled edge slabs (translateZ +1.1 / 0 / -1.1px)
 *                       └── Back face (rotateY 180° translateZ +2.2px, backface-visibility hidden)
 */
export function VentureIQCard({
  cardholderName = 'STARTUP FOUNDER',
  maskedNumber = '••••  ••••  ••••  4829',
  expiryDate = '09/29',
  className = '',
  onFlipChange,
  onCardClick,
  isTransforming = false,
}: VentureIQCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [flipPulseKey, setFlipPulseKey] = useState(0);
  const [lastFlipDir, setLastFlipDir] = useState<'to-back' | 'to-front' | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const shadowShiftRef = useRef<HTMLDivElement>(null);
  const frontShineRef = useRef<HTMLDivElement>(null);
  const backShineRef = useRef<HTMLDivElement>(null);
  const hologramRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const isHoveringRef = useRef(false);
  const prefersReducedMotionRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  // Target & current interpolated motion values (kept in refs to avoid re-renders on pointermove)
  const motionRef = useRef({
    targetTiltX: 0,
    targetTiltY: 0,
    currentTiltX: 0,
    currentTiltY: 0,
    targetScale: 1,
    currentScale: 1,
    targetShineX: 28,
    targetShineY: 22,
    currentShineX: 28,
    currentShineY: 22,
    targetShineOpacity: 0.56,
    currentShineOpacity: 0.56,
    targetShadowX: 0,
    targetShadowY: 0,
    currentShadowX: 0,
    currentShadowY: 0,
  });

  const updateFlipped = useCallback(
    (next: boolean) => {
      setIsFlipped((prev) => {
        if (prev === next) return prev;
        setLastFlipDir(next ? 'to-back' : 'to-front');
        setFlipPulseKey((k) => k + 1);
        onFlipChange?.(next);
        return next;
      });
    },
    [onFlipChange],
  );

  // Track reduced-motion setting dynamically
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      prefersReducedMotionRef.current = mq.matches;
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Apply interpolated CSS variables directly to DOM nodes
  const applyMotionVars = useCallback(() => {
    const m = motionRef.current;
    const tiltEl = tiltRef.current;
    if (tiltEl) {
      tiltEl.style.setProperty('--tilt-x', `${m.currentTiltX.toFixed(3)}deg`);
      tiltEl.style.setProperty('--tilt-y', `${m.currentTiltY.toFixed(3)}deg`);
      tiltEl.style.setProperty('--card-scale', m.currentScale.toFixed(4));
    }

    const shadowEl = shadowShiftRef.current;
    if (shadowEl) {
      shadowEl.style.setProperty('--shadow-x', `${m.currentShadowX.toFixed(2)}px`);
      shadowEl.style.setProperty('--shadow-y', `${m.currentShadowY.toFixed(2)}px`);
    }

    const shineX = `${m.currentShineX.toFixed(2)}%`;
    const shineY = `${m.currentShineY.toFixed(2)}%`;
    const normX = ((m.currentShineX - 50) / 50).toFixed(3);

    if (frontShineRef.current) {
      frontShineRef.current.style.setProperty('--shine-x', shineX);
      frontShineRef.current.style.setProperty('--shine-y', shineY);
      frontShineRef.current.style.setProperty('--shine-opacity', m.currentShineOpacity.toFixed(3));
    }

    if (backShineRef.current) {
      backShineRef.current.style.setProperty('--shine-x', shineX);
      backShineRef.current.style.setProperty('--shine-y', shineY);
      backShineRef.current.style.setProperty('--shine-opacity', m.currentShineOpacity.toFixed(3));
    }

    if (hologramRef.current) {
      hologramRef.current.style.setProperty('--shine-x', shineX);
      hologramRef.current.style.setProperty('--shine-y', shineY);
    }

    if (glareRef.current) {
      glareRef.current.style.setProperty('--shine-norm-x', normX);
    }
  }, []);

  const stepAnimation = useCallback(() => {
    const m = motionRef.current;
    const ease = 0.11;

    m.currentTiltX += (m.targetTiltX - m.currentTiltX) * ease;
    m.currentTiltY += (m.targetTiltY - m.currentTiltY) * ease;
    m.currentScale += (m.targetScale - m.currentScale) * ease;
    m.currentShineX += (m.targetShineX - m.currentShineX) * ease;
    m.currentShineY += (m.targetShineY - m.currentShineY) * ease;
    m.currentShineOpacity += (m.targetShineOpacity - m.currentShineOpacity) * ease;
    m.currentShadowX += (m.targetShadowX - m.currentShadowX) * ease;
    m.currentShadowY += (m.targetShadowY - m.currentShadowY) * ease;

    applyMotionVars();

    const delta =
      Math.abs(m.targetTiltX - m.currentTiltX) +
      Math.abs(m.targetTiltY - m.currentTiltY) +
      Math.abs(m.targetScale - m.currentScale) +
      Math.abs(m.targetShineX - m.currentShineX) +
      Math.abs(m.targetShineY - m.currentShineY) +
      Math.abs(m.targetShineOpacity - m.currentShineOpacity);

    if (delta > 0.015 || isHoveringRef.current) {
      rafRef.current = window.requestAnimationFrame(stepAnimation);
    } else {
      m.currentTiltX = m.targetTiltX;
      m.currentTiltY = m.targetTiltY;
      m.currentScale = m.targetScale;
      m.currentShineX = m.targetShineX;
      m.currentShineY = m.targetShineY;
      m.currentShineOpacity = m.targetShineOpacity;
      m.currentShadowX = m.targetShadowX;
      m.currentShadowY = m.targetShadowY;
      applyMotionVars();
      rafRef.current = null;
    }
  }, [applyMotionVars]);

  const ensureLoop = useCallback(() => {
    if (prefersReducedMotionRef.current) return;
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(stepAnimation);
    }
  }, [stepAnimation]);

  useEffect(() => {
    applyMotionVars();
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [applyMotionVars]);

  const resetTargets = useCallback(() => {
    const m = motionRef.current;
    m.targetTiltX = 0;
    m.targetTiltY = 0;
    m.targetScale = 1;
    m.targetShineX = 28;
    m.targetShineY = 22;
    m.targetShineOpacity = 0.56;
    m.targetShadowX = 0;
    m.targetShadowY = 0;
    ensureLoop();
  }, [ensureLoop]);

  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    isHoveringRef.current = true;
    motionRef.current.targetScale = prefersReducedMotionRef.current ? 1 : 1.022;
    motionRef.current.targetShineOpacity = 0.9;
    updateFlipped(true);
    ensureLoop();
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotionRef.current) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;

    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    const nx = px * 2 - 1; // -1 (left) to +1 (right)
    const ny = py * 2 - 1; // -1 (top) to +1 (bottom)

    const m = motionRef.current;
    m.targetTiltX = -ny * 10.5;
    m.targetTiltY = nx * 12;
    m.targetScale = 1.022;
    m.targetShineX = px * 100;
    m.targetShineY = py * 100;
    m.targetShineOpacity = 0.92;
    // Shadow shifts subtly away from cursor tilt
    m.targetShadowX = -nx * 16;
    m.targetShadowY = -ny * 6;
    ensureLoop();
  };

  const handlePointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    isHoveringRef.current = false;
    updateFlipped(false);
    resetTargets();
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    // Touch and pen devices keep tap-to-flip interaction untouched
    if (e.pointerType === 'touch' || e.pointerType === 'pen') {
      updateFlipped(!isFlipped);
      return;
    }
    // Desktop click triggers optional card-to-dashboard transformation while hover stays flip
    if (e.pointerType === 'mouse' && e.button === 0 && onCardClick) {
      onCardClick();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (onCardClick) {
        onCardClick();
      } else {
        updateFlipped(!isFlipped);
      }
    }
  };

  const shadowPulseClass =
    lastFlipDir === 'to-back'
      ? 'viq-shadow-pulse-to-back'
      : lastFlipDir === 'to-front'
        ? 'viq-shadow-pulse-to-front'
        : '';

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      {/* Layer 1: Perspective Stage & Accessible Trigger */}
      <div
        ref={stageRef}
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={
          onCardClick
            ? 'VENTUREIQ interactive 3D credit card. Hover to flip between front and back, click or press Enter to expand into the financial control centre.'
            : 'VENTUREIQ interactive 3D credit card. Hover on desktop, tap on touch devices, or press Enter to flip between front and back.'
        }
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerUp={handlePointerUp}
        onKeyDown={handleKeyDown}
        className={`viq-stage-perspective viq-card-trigger relative w-[min(90vw,500px)] aspect-[1.5858/1] cursor-pointer touch-manipulation transition-transform duration-300 ease-out ${
          isTransforming ? 'viq-card-transforming' : ''
        }`}
      >
        {/* Subtle accessible focus halo */}
        <div
          aria-hidden="true"
          className="viq-card-focus-halo pointer-events-none absolute -inset-3 rounded-[26px] opacity-0 transition-opacity duration-200 ring-2 ring-[#16181d]/25 ring-offset-4 ring-offset-transparent"
        />

        {/* Layer 2: Gentle Floating Container */}
        <div className="viq-float-layer w-full h-full">
          {/* Layer 3: Inertial Mouse Tilt Container */}
          <div ref={tiltRef} className="viq-tilt-layer w-full h-full">
            {/* Layer 4: True 3D Flip Rotor */}
            <div className="viq-flip-rotor" data-flipped={isFlipped ? 'true' : 'false'}>
              {/* Inner milled-metal thickness slabs visible at 90deg mid-flip */}
              <div aria-hidden="true" className="viq-card-edge viq-card-edge-1" />
              <div aria-hidden="true" className="viq-card-edge viq-card-edge-2" />
              <div aria-hidden="true" className="viq-card-edge viq-card-edge-3" />

              {/* ==================== FRONT FACE ==================== */}
              <div
                aria-hidden={isFlipped}
                className="viq-card-face viq-card-front viq-obsidian-surface"
              >
                {/* Brushed metal micro-grain */}
                <div className="viq-brushed-grain absolute inset-0 pointer-events-none" />

                {/* Layered curved dark waves & gold metallic ribbons */}
                <FrontWaveArtwork />

                {/* Ambient angled glass reflection */}
                <div ref={glareRef} className="viq-ambient-glare absolute inset-0 pointer-events-none" />

                {/* Cursor-reactive specular highlight */}
                <div ref={frontShineRef} className="viq-shine-front absolute inset-0 pointer-events-none" />

                {/* Crisp outer chamfer micro-bevel */}
                <div
                  className="absolute inset-0 rounded-[inherit] pointer-events-none"
                  style={{
                    boxShadow:
                      'inset 0 0 0 1px rgba(255, 255, 255, 0.13), inset 0 1px 0 rgba(255, 250, 232, 0.24)',
                  }}
                />

                {/* Front card typography & hardware layout */}
                <div className="relative z-10 flex flex-col justify-between h-full p-[6.4cqw]">
                  {/* Top row: VENTUREIQ mark + wordmark | contactless icon */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-[2.1cqw]">
                      <VentureIQMark sizeClass="w-[6.3cqw] h-[6.3cqw]" />
                      <div className="flex flex-col leading-none">
                        <span className="text-[3.55cqw] font-semibold tracking-[0.19em] text-[#F1F2F4] viq-etched-text whitespace-nowrap">
                          VENTURE<span className="viq-gold-text font-semibold">IQ</span>
                        </span>
                        <span className="mt-[0.75cqw] text-[1.48cqw] font-medium tracking-[0.26em] text-[#A2A8B3]/80 whitespace-nowrap">
                          VIRTUAL CFO
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-[1.6cqw] pt-[0.5cqw]">
                      <ContactlessIcon />
                    </div>
                  </div>

                  {/* Center-left: Realistic golden EMV chip */}
                  <div className="flex items-center gap-[4.2cqw] -mt-[0.8cqw]">
                    <EmvChip />
                  </div>

                  {/* Fictional masked card number */}
                  <div className="space-y-[2.6cqw]">
                    <p
                      className="text-[4.15cqw] font-normal tracking-[0.12em] text-[#E9ECF0] viq-etched-text tabular-nums whitespace-nowrap"
                      style={{ fontFamily: 'var(--font-mono-card)' }}
                    >
                      {maskedNumber}
                    </p>

                    {/* Bottom metadata row (left-anchored so gold waves breathe cleanly on right) */}
                    <div className="flex items-end gap-[7.8cqw]">
                      <div className="min-w-0">
                        <p className="text-[1.45cqw] font-medium tracking-[0.18em] text-[#8E95A2] leading-none mb-[1.15cqw] whitespace-nowrap">
                          CARDHOLDER
                        </p>
                        <p className="text-[2.65cqw] font-semibold tracking-[0.12em] text-[#F3F4F6] viq-etched-text leading-none whitespace-nowrap">
                          {cardholderName}
                        </p>
                      </div>

                      <div className="shrink-0">
                        <p className="text-[1.45cqw] font-medium tracking-[0.18em] text-[#8E95A2] leading-none mb-[1.15cqw] whitespace-nowrap">
                          VALID THRU
                        </p>
                        <p
                          className="text-[2.65cqw] font-medium tracking-[0.1em] text-[#ECEEF2] viq-etched-text tabular-nums leading-none whitespace-nowrap"
                          style={{ fontFamily: 'var(--font-mono-card)' }}
                        >
                          {expiryDate}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ==================== BACK FACE ==================== */}
              <div
                aria-hidden={!isFlipped}
                className="viq-card-face viq-card-back viq-obsidian-surface"
              >
                {/* Brushed metal micro-grain */}
                <div className="viq-brushed-grain absolute inset-0 pointer-events-none" />

                {/* Subtle continuation of curved obsidian waves + delicate gold accent */}
                <BackWaveArtwork />

                {/* Mirrored specular lighting locked to studio lamp */}
                <div ref={backShineRef} className="viq-shine-back absolute inset-0 pointer-events-none" />

                {/* Outer chamfer micro-bevel */}
                <div
                  className="absolute inset-0 rounded-[inherit] pointer-events-none"
                  style={{
                    boxShadow:
                      'inset 0 0 0 1px rgba(255, 255, 255, 0.12), inset 0 1px 0 rgba(255, 250, 232, 0.18)',
                  }}
                />

                {/* Back card hardware layout */}
                <div className="relative z-10 flex flex-col justify-between h-full">
                  {/* Top fine issuer micro-copy */}
                  <div className="px-[5.5cqw] pt-[3.6cqw] pb-[2.2cqw] flex items-center justify-between">
                    <span className="text-[1.32cqw] tracking-[0.06em] text-[#8B929E]/85 whitespace-nowrap">
                      VentureIQ Financial Systems · Fictional Concept Card
                    </span>
                    <span className="text-[1.28cqw] tracking-[0.14em] text-[#9A9DA6]/70 whitespace-nowrap">
                      NOT FOR PAYMENT
                    </span>
                  </div>

                  {/* Full-bleed satin black HiCo magnetic stripe */}
                  <div className="viq-mag-stripe w-full h-[18cqw] shrink-0" />

                  {/* Signature strip + masked CVC box + security hologram */}
                  <div className="flex-1 flex flex-col justify-between px-[5.8cqw] pt-[4.6cqw] pb-[5.2cqw]">
                    <div className="flex items-center gap-[2.8cqw]">
                      {/* Brushed pearl-silver guilloche signature panel */}
                      <div className="flex flex-col w-[58%] shrink-0">
                        <div className="viq-signature-strip relative h-[8.8cqw] rounded-[0.6cqw] flex items-center px-[2.4cqw] overflow-hidden">
                          <span
                            className="text-[2.1cqw] italic tracking-[0.08em] text-[#5B626E]/65 whitespace-nowrap"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            Authorized Signature
                          </span>
                        </div>
                      </div>

                      {/* Masked fictional CVC box */}
                      <div
                        className="h-[8.8cqw] px-[2.6cqw] rounded-[0.6cqw] flex flex-col items-center justify-center shrink-0"
                        style={{
                          background: 'linear-gradient(180deg, #16181c 0%, #0f1114 100%)',
                          boxShadow:
                            'inset 0 1px 2px rgba(0,0,0,0.65), 0 0 0 1px rgba(215,170,78,0.28)',
                        }}
                      >
                        <span className="text-[1.25cqw] tracking-[0.2em] text-[#9DA3AE] leading-none mb-[0.9cqw]">
                          CVC
                        </span>
                        <span
                          className="text-[2.75cqw] font-medium tracking-[0.18em] text-[#F1F2F4] tabular-nums leading-none"
                          style={{ fontFamily: 'var(--font-mono-card)' }}
                        >
                          •••
                        </span>
                      </div>

                      {/* Subtle iridescent metallic hologram foil emblem */}
                      <div
                        ref={hologramRef}
                        className="viq-hologram-foil ml-auto w-[10.8cqw] h-[6.8cqw] rounded-[1.2cqw] flex items-center justify-center shrink-0 opacity-90"
                        aria-hidden="true"
                      >
                        <span className="text-[1.55cqw] font-bold tracking-[0.18em] text-[#17191D]/72">
                          VIQ
                        </span>
                      </div>
                    </div>

                    {/* Lower row: fictional reference copy & subtle VENTUREIQ brand signature */}
                    <div className="flex items-end justify-between gap-[4cqw]">
                      <div className="space-y-[0.9cqw] min-w-0">
                        <p
                          className="text-[1.55cqw] tracking-[0.1em] text-[#A2A8B3]/85 tabular-nums whitespace-nowrap"
                          style={{ fontFamily: 'var(--font-mono-card)' }}
                        >
                          REF VQ-••••-4829
                        </p>
                        <p className="text-[1.42cqw] tracking-[0.04em] text-[#7D8490]/90 leading-snug">
                          AI Virtual CFO for Startups · Preview Artifact
                        </p>
                      </div>

                      <div className="flex items-center gap-[1.5cqw] shrink-0 opacity-90">
                        <VentureIQMark sizeClass="w-[4.1cqw] h-[4.1cqw]" />
                        <span className="text-[2.55cqw] font-semibold tracking-[0.18em] text-[#D8DCE2] viq-etched-text whitespace-nowrap">
                          VENTURE<span className="viq-gold-text">IQ</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Synchronized dynamic floor ambient & contact shadows */}
      <div
        aria-hidden="true"
        className="relative w-[min(86vw,470px)] h-12 mt-5 sm:mt-7 pointer-events-none flex items-center justify-center"
      >
        <div ref={shadowShiftRef} className="viq-shadow-shift relative w-full h-full flex items-center justify-center">
          <div
            key={flipPulseKey}
            className={`relative w-full h-full flex items-center justify-center ${shadowPulseClass}`}
          >
            <div className="viq-ambient-shadow absolute w-[96%] h-[28px] rounded-full" />
            <div className="viq-contact-shadow absolute w-[68%] h-[14px] rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default VentureIQCard;
