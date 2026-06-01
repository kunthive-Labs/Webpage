import React from "react";

export default function MargaIllustration() {
  return (
    <div className="w-full bg-black p-8">
      <svg viewBox="0 0 1200 900" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <style>{`
            .wire{fill:none;stroke:#52525b;stroke-width:1;stroke-linecap:round;stroke-linejoin:round;}
            .soft{opacity:.35;}
            .packet{fill:#71717a;}
          `}</style>
        </defs>

        <polygon className="wire" points="180,180 250,140 320,180 250,220" />
        <polygon className="wire" points="180,180 180,280 250,320 250,220" />
        <polygon className="wire" points="250,220 250,320 320,280 320,180" />

        <polygon className="wire" points="530,90 600,50 670,90 600,130" />
        <polygon className="wire" points="530,90 530,190 600,230 600,130" />
        <polygon className="wire" points="600,130 600,230 670,190 670,90" />

        <polygon className="wire" points="880,180 950,140 1020,180 950,220" />
        <polygon className="wire" points="880,180 880,280 950,320 950,220" />
        <polygon className="wire" points="950,220 950,320 1020,280 1020,180" />

        <polygon className="wire" points="480,380 600,310 720,380 600,450" />
        <polygon className="wire" points="480,380 480,520 600,590 600,450" />
        <polygon className="wire" points="600,450 600,590 720,520 720,380" />

        <path className="wire" d="M250 300 C330 340 420 360 480 430" />
        <path className="wire" d="M600 230 C600 280 600 320 600 380" />
        <path className="wire" d="M950 300 C870 340 780 360 720 430" />

        <rect x="420" y="700" width="360" height="140" rx="12" className="wire" />
        <rect x="440" y="720" width="320" height="100" rx="8" className="wire" />
      </svg>
    </div>
  );
}
