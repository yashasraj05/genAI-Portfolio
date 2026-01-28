import { TypeAnimation } from 'react-type-animation';

interface GlitchTextProps {
  sequence: (string | number)[];
  className?: string;
}

export function GlitchText({ sequence, className = "" }: GlitchTextProps) {
  return (
    <div className={`font-mono text-primary ${className}`}>
      <span className="mr-2 text-secondary">{">"}</span>
      <TypeAnimation
        sequence={sequence}
        wrapper="span"
        speed={50}
        repeat={Infinity}
        cursor={true}
      />
    </div>
  );
}
