import { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export default function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    const image = imageRef.current;

    if (content && image) {
      const elements = content.querySelectorAll('[data-reveal]');
      
      setTimeout(() => {
        elements.forEach((el, index) => {
          setTimeout(() => {
            el.classList.remove('opacity-0', 'translate-y-8');
            el.classList.add('opacity-100', 'translate-y-0');
          }, index * 200 + 200);
        });
        
        setTimeout(() => {
          image.classList.remove('opacity-0');
          image.classList.add('opacity-100');
        }, 300);
      }, 100);
    }
  }, []);

  const { hero } = siteContent;

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-[#1A1A1A] overflow-hidden"
      style={{
        background: 'radial-gradient(circle at top right, rgba(201,169,97,0.08) 0%, #1A1A1A 50%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 h-full items-center pt-20">
          {/* Content Left */}
          <div ref={contentRef} className="flex flex-col justify-center">
            <span
              data-reveal
              className="inline-block px-4 py-2 rounded-full border border-[#C9A961] text-[#C9A961] text-sm mb-6 w-fit opacity-0 translate-y-8 transition-all duration-800"
            >
              {hero.badge}
            </span>

            <h1
              data-reveal
              className="font-serif text-6xl md:text-7xl lg:text-8xl font-bold text-[#F5F3EF] leading-[1.1] tracking-tight mb-6 opacity-0 translate-y-8 transition-all duration-800"
            >
              {hero.headline.line1}
              <br />
              {hero.headline.line2}
              <br />
              <span className="bg-gradient-to-r from-[#C9A961] to-[#D4B976] bg-clip-text text-transparent">
                {hero.headline.line3}
              </span>
              {hero.headline.line3Suffix}
            </h1>

            <p
              data-reveal
              className="text-lg md:text-xl text-[#A8A8A8] max-w-xl leading-relaxed mb-8 opacity-0 translate-y-8 transition-all duration-800"
            >
              {hero.subtext}
            </p>

            <div
              data-reveal
              className="flex flex-col sm:flex-row gap-4 opacity-0 translate-y-8 transition-all duration-800"
            >
              <a
                href="#booking"
                className="bg-[#C9A961] text-[#1A1A1A] px-8 py-4 rounded-full font-semibold text-center hover:shadow-[0_0_30px_rgba(201,169,97,0.4)] transition-all duration-300"
              >
                {hero.cta.primary}
              </a>
              <a
                href="#sessions"
                className="border-2 border-[#C9A961] text-[#C9A961] px-8 py-4 rounded-full font-semibold text-center hover:bg-[#C9A961] hover:text-[#1A1A1A] transition-all duration-300"
              >
                {hero.cta.secondary}
              </a>
            </div>
          </div>

          {/* Image Right */}
          <div
            ref={imageRef}
            className="relative hidden lg:block h-full opacity-0 transition-opacity duration-1000"
          >
            <div className="relative h-full flex items-center">
              <div className="relative w-full aspect-[3/4] max-h-[80vh] rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
                <img
                  src={hero.image}
                  alt="パーソナルトレーナー"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent opacity-60"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:block">
        <div className="w-6 h-10 border-2 border-[#C9A961] rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-[#C9A961] rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}
