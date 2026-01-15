/**
 * Wave Divider - Organic Wellness Minimalism
 * 
 * Design Notes:
 * - Organic, flowing SVG curves for section transitions
 * - Soft color palette with beige and teal tones
 * - Creates visual flow and depth between sections
 */

interface WaveDividerProps {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
}

export default function WaveDivider({
  topColor = "#FAFAF8",
  bottomColor = "#F5EFE7",
  flip = false,
}: WaveDividerProps) {
  return (
    <svg
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      className={`w-full h-24 md:h-32 ${flip ? "transform scale-y-[-1]" : ""}`}
    >
      <defs>
        <linearGradient id="waveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={topColor} />
          <stop offset="100%" stopColor={bottomColor} />
        </linearGradient>
      </defs>
      <path
        d="M 0,40 Q 300,80 600,40 T 1200,40 L 1200,120 L 0,120 Z"
        fill={bottomColor}
      />
      <path
        d="M 0,60 Q 300,20 600,60 T 1200,60 L 1200,120 L 0,120 Z"
        fill={topColor}
        opacity="0.5"
      />
    </svg>
  );
}
