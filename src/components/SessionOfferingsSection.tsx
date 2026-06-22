import { useEffect, useRef } from 'react';
import { Clock, Check, Sparkles } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function SessionOfferingsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = section.querySelectorAll('[data-reveal]');
            elements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.remove('opacity-0', 'translate-y-8');
                el.classList.add('opacity-100', 'translate-y-0');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const { sessions } = siteContent;

  return (
    <section
      id="sessions"
      ref={sectionRef}
      className="py-16 md:py-28 bg-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            data-reveal
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5F3EF] mb-4 tracking-tight opacity-0 translate-y-8 transition-all duration-800"
          >
            {sessions.heading}
          </h2>
          <p
            data-reveal
            className="text-[#A8A8A8] text-lg opacity-0 translate-y-8 transition-all duration-800"
          >
            {sessions.subtext}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-6 gap-6 auto-rows-[280px]">
          {sessions.offerings.map((offering, index) => (
            <div
              key={offering.id}
              data-reveal
              className={`
                bg-[#2A2A2A] rounded-2xl p-8 border border-[#3A3A3A]
                hover:shadow-[0_8px_32px_rgba(0,0,0,0.5)] hover:-translate-y-1
                transition-all duration-300 group relative overflow-hidden
                opacity-0 translate-y-8
                ${
                  offering.featured
                    ? 'col-span-6 md:col-span-3 md:row-span-2'
                    : index === 1 || index === 2
                    ? 'col-span-6 md:col-span-3'
                    : 'col-span-6 md:col-span-2'
                }
              `}
            >
              {offering.featured && (
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#C9A961] text-[#1A1A1A] text-xs font-semibold rounded-full">
                    <Sparkles size={12} />
                    おすすめ
                  </span>
                </div>
              )}

              <div className="flex flex-col h-full">
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#F5F3EF] mb-3 tracking-tight">
                  {offering.title}
                </h3>

                <p className="text-[#A8A8A8] text-base leading-relaxed mb-4 flex-grow">
                  {offering.description}
                </p>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl font-bold text-[#C9A961]">
                      {offering.price}
                    </span>
                    <div className="flex items-center gap-2 text-[#A8A8A8] text-sm">
                      <Clock size={16} />
                      <span>{offering.duration}</span>
                    </div>
                  </div>

                  {offering.features && offering.features.length > 0 && (
                    <ul className="space-y-2">
                      {offering.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-2 text-[#F5F3EF] text-sm"
                        >
                          <Check size={16} className="text-[#C9A961] flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <a
                  href="#booking"
                  className={`
                    inline-block text-center px-6 py-3 rounded-full font-semibold text-sm
                    transition-all duration-300 mt-auto
                    ${
                      offering.featured
                        ? 'bg-[#C9A961] text-[#1A1A1A] hover:shadow-[0_0_30px_rgba(201,169,97,0.4)]'
                        : 'border-2 border-[#C9A961] text-[#C9A961] hover:bg-[#C9A961] hover:text-[#1A1A1A]'
                    }
                  `}
                >
                  予約する
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
