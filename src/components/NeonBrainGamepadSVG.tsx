import React from "react";

interface NeonBrainGamepadSVGProps {
  outerGlowColor: string;
  innerGlowColor: string;
  strokeWidth: number;
  glowIntensity: number;
  pulseEnabled: boolean;
  pulseDuration: number;
  showDetails: boolean;
  className?: string;
}

export const NeonBrainGamepadSVG: React.FC<NeonBrainGamepadSVGProps> = ({
  outerGlowColor,
  innerGlowColor,
  strokeWidth,
  glowIntensity,
  pulseEnabled,
  pulseDuration,
  showDetails = true,
  className = "",
}) => {
  // Compute animation speeds based on pulseDuration (in seconds)
  const animationStyle = pulseEnabled
    ? {
        animation: `neonPulse ${pulseDuration}s ease-in-out infinite alternate`,
      }
    : undefined;

  return (
    <div className={`relative w-full h-full flex items-center justify-center ${className}`}>
      {/* Dynamic Keyframes for the neon pulse effect */}
      <style>{`
        @keyframes neonPulse {
          0% {
            opacity: 0.75;
            filter: drop-shadow(0 0 ${glowIntensity * 0.4}px ${outerGlowColor});
          }
          100% {
            opacity: 1;
            filter: drop-shadow(0 0 ${glowIntensity * 1.5}px ${outerGlowColor});
          }
        }
      `}</style>

      <svg
        id="neon-brain-gamepad-svg"
        viewBox="0 0 512 512"
        width="100%"
        height="100%"
        style={animationStyle}
        xmlns="http://www.w3.org/2000/svg"
        className="max-w-full max-h-full transition-all duration-300"
      >
        <defs>
          {/* Neon Glow Filter using Gaussian Blur */}
          <filter id="neon-filter" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation={glowIntensity * 1.6} result="blur1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation={glowIntensity * 0.8} result="blur2" />
            <feGaussianBlur in="SourceGraphic" stdDeviation={glowIntensity * 0.2} result="blur3" />
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 2 -0.1" result="boost" />
            <feMerge>
              <feMergeNode in="blur1" />
              <feMergeNode in="blur2" />
              <feMergeNode in="blur3" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Core glow for high fidelity neon lines */}
          <linearGradient id="brain-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={innerGlowColor} />
            <stop offset="50%" stopColor={outerGlowColor} />
            <stop offset="100%" stopColor={innerGlowColor} />
          </linearGradient>
        </defs>

        {/* Ambient Darkened Underlay/Shadow */}
        <g opacity="0.3" filter="blur(15px)">
          <path
            d="M 256,120 C 190,120 180,100 130,130 C 80,160 70,220 80,280 C 70,320 70,380 80,410 C 90,430 130,440 160,410 C 190,340 322,340 352,410 C 382,440 422,430 432,410 C 442,380 442,320 432,280 C 442,220 432,160 382,130 C 332,100 322,120 256,120 Z"
            fill={outerGlowColor}
          />
        </g>

        {/* --- MAIN STRUCTURE (GAMEPAD OUTLINE & CHASSIS) --- */}
        <g
          stroke="url(#brain-grad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          filter="url(#neon-filter)"
          className="transition-all duration-300"
        >
          {/* Top Left and Right Shoulder Triggers */}
          <path d="M 130,126 Q 160,111 200,116" strokeWidth={strokeWidth * 1.25} />
          <path d="M 382,126 Q 352,111 312,116" strokeWidth={strokeWidth * 1.25} />

          {/* Left Grip & Controller Body Outer Lower boundary */}
          <path d="M 100,240 C 90,265 82,300 81,340 C 80,380 75,410 88,422 C 103,435 125,432 145,415 C 163,398 178,368 185,328 C 190,325 210,318 256,318 C 302,318 322,325 327,328 C 334,368 349,398 367,415 C 387,432 409,435 424,422 C 437,410 432,380 431,340 C 430,300 422,265 412,240" />

          {/* Left Brain Hemisphere (Top-Left contours replacing the casing) */}
          <path d="M 256,120 C 242,95 210,90 195,105 C 180,95 155,100 145,115 C 130,105 110,120 110,140 C 95,145 90,165 95,185 C 80,195 82,220 95,235 C 100,240 102,245 102,250" />

          {/* Right Brain Hemisphere (Top-Right contours - symmetric) */}
          <path d="M 256,120 C 270,95 302,90 317,105 C 332,95 357,100 367,115 C 382,105 402,120 402,140 C 417,145 422,165 417,185 C 432,195 430,220 417,235 C 412,240 410,245 410,250" />

          {/* Central Cerebral Fissure (Separating the brain lobes down the center) */}
          <path d="M 256,120 C 251,145 261,165 256,185 C 251,205 261,225 256,245 C 251,265 261,285 256,315" />

          {/* --- INTERNAL BRAIN SULCI / LOBES LINES (For highly detailed folds) --- */}
          {showDetails && (
            <g opacity="0.85" strokeWidth={strokeWidth * 0.75}>
              {/* Left Hemisphere Folds */}
              <path d="M 230,125 C 215,130 205,115 180,125 C 165,130 160,145 170,155" />
              <path d="M 195,140 C 180,145 175,165 190,175 C 205,180 215,160 220,175" />
              <path d="M 210,185 C 190,190 185,210 195,225 C 205,230 225,220 235,235" />
              <path d="M 240,150 C 235,165 238,180 230,195" />
              <path d="M 175,170 C 150,170 145,190 155,205 C 165,210 170,195 185,195" />
              <path d="M 150,215 C 130,220 125,240 140,255 C 150,260 165,245 175,255" />
              <path d="M 120,165 C 110,175 115,195 125,200" />
              <path d="M 125,230 C 115,240 118,260 135,265" strokeWidth={strokeWidth * 0.7} />

              {/* Right Hemisphere Folds */}
              <path d="M 282,125 C 297,130 307,115 332,125 C 347,130 352,145 342,155" />
              <path d="M 317,140 C 332,145 337,165 322,175 C 307,180 297,160 292,175" />
              <path d="M 302,185 C 322,190 327,210 317,225 C 307,230 287,220 277,235" />
              <path d="M 272,150 C 277,165 274,180 282,195" />
              <path d="M 337,170 C 362,170 367,190 357,205 C 347,210 342,195 327,195" />
              <path d="M 362,215 C 382,220 387,240 372,255 C 362,260 347,245 337,255" />
              <path d="M 392,165 C 402,175 397,195 387,200" />
              <path d="M 387,230 C 397,240 394,260 377,265" strokeWidth={strokeWidth * 0.7} />
            </g>
          )}

          {/* --- GAME CONTROLLER INTERNALS --- */}

          {/* Left Side: D-Pad Outline */}
          <path
            d="M 152,170 H 168 V 186 H 184 V 202 H 168 V 218 H 152 V 202 H 136 V 186 H 152 Z"
            strokeWidth={strokeWidth * 1.1}
            fill={innerGlowColor}
            fillOpacity="0.15"
          />

          {/* Right Side: Action Buttons in Diamond layout */}
          {/* Top Button */}
          <circle cx="360" cy="175" r="9" strokeWidth={strokeWidth} fill={innerGlowColor} fillOpacity="0.3" />
          {/* Right Button */}
          <circle cx="385" cy="200" r="9" strokeWidth={strokeWidth} fill={innerGlowColor} fillOpacity="0.3" />
          {/* Left Button */}
          <circle cx="335" cy="200" r="9" strokeWidth={strokeWidth} fill={innerGlowColor} fillOpacity="0.3" />
          {/* Bottom Button */}
          <circle cx="360" cy="225" r="9" strokeWidth={strokeWidth} fill={innerGlowColor} fillOpacity="0.3" />

          {/* Center Column: Hollow Analog Stick / Joysticks */}
          <circle
            cx="200"
            cy="275"
            r="16"
            strokeWidth={strokeWidth * 1.1}
            fill={outerGlowColor}
            fillOpacity="0.05"
          />
          <circle
            cx="312"
            cy="275"
            r="16"
            strokeWidth={strokeWidth * 1.1}
            fill={outerGlowColor}
            fillOpacity="0.05"
          />

          {/* Center Start & Select Accents */}
          <path d="M 230,235 L 242,231" strokeWidth={strokeWidth * 1.25} />
          <path d="M 282,235 L 270,231" strokeWidth={strokeWidth * 1.25} />

          {/* Curved handles details (lower-left and lower-right ergonomic lines) */}
          <path d="M 115,310 C 105,330 102,365 114,385" opacity="0.75" />
          <path d="M 397,310 C 407,330 410,365 398,385" opacity="0.75" strokeWidth={strokeWidth * 0.9} />
        </g>
      </svg>
    </div>
  );
};
