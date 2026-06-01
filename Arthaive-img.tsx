export default function ArthaiveIllustration() {
  return (
    <div className="w-full bg-black">
      <svg viewBox="0 0 1200 900" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <style>{`
            .wire{stroke:#52525b;stroke-width:1;stroke-linecap:round;stroke-linejoin:round;fill:none;}
            .soft{opacity:.35;}
            .packet{fill:#71717a;}
          `}</style>
        </defs>

        <polygon className="wire" points="180,170 250,130 320,170 250,210"/>
        <polygon className="wire" points="180,170 180,260 250,300 250,210"/>
        <polygon className="wire" points="250,210 250,300 320,260 320,170"/>

        <polygon className="wire" points="530,90 600,50 670,90 600,130"/>
        <polygon className="wire" points="530,90 530,180 600,220 600,130"/>
        <polygon className="wire" points="600,130 600,220 670,180 670,90"/>

        <polygon className="wire" points="880,170 950,130 1020,170 950,210"/>
        <polygon className="wire" points="880,170 880,260 950,300 950,210"/>
        <polygon className="wire" points="950,210 950,300 1020,260 1020,170"/>

        <polygon className="wire" points="470,350 600,280 730,350 600,420"/>
        <polygon className="wire" points="470,350 470,500 600,570 600,420"/>
        <polygon className="wire" points="600,420 600,570 730,500 730,350"/>
      </svg>
    </div>
  );
}