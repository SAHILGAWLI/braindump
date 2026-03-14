import Marquee from "react-fast-marquee";

export default function MarqueeSection() {
  return (
    <div
      data-testid="marquee-section"
      className="bg-forest py-6 overflow-hidden"
    >
      <Marquee speed={40} gradient={false} className="overflow-hidden">
        <span className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white/15 mx-8 italic">
          Support for every chapter
        </span>
        <span className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white/15 mx-8">
          /
        </span>
        <span className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white/15 mx-8 italic">
          Support for every chapter
        </span>
        <span className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white/15 mx-8">
          /
        </span>
        <span className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white/15 mx-8 italic">
          Support for every chapter
        </span>
        <span className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white/15 mx-8">
          /
        </span>
      </Marquee>
    </div>
  );
}
