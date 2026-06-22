import { useEffect, useRef } from 'react';
import { Award, Target, Heart } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function TrainerProfileSection() {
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
              }, index * 150);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const { trainer } = siteContent;

  const iconMap = {
    award: Award,
    target: Target,
    heart: Heart,
  };

  return (
    <section
      id="trainer"
      ref={sectionRef}
      className="py-16 md:py-28 bg-[#F5F3EF]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-12 lg:gap-16 items-center">
          {/* Photo Left */}
          <div
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-800"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#C9A961] shadow-[0_4px_24px_rgba(0,0,0,0.2)]">
              <img
                src={trainer.image}
                alt="パーソナルトレーナー"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content Right */}
          <div>
            <p
              data-reveal
              className="text-[#C9A961] text-sm uppercase tracking-wider mb-4 opacity-0 translate-y-8 transition-all duration-800"
            >
              {trainer.overline}
            </p>

            <h2
              data-reveal
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] mb-6 tracking-tight opacity-0 translate-y-8 transition-all duration-800"
            >
              {trainer.heading}
            </h2>

            <div className="space-y-4 mb-8">
              {trainer.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  data-reveal
                  className="text-[#1A1A1A] text-lg leading-relaxed opacity-0 translate-y-8 transition-all duration-800"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div
              data-reveal
              className="space-y-3 mt-8 opacity-0 translate-y-8 transition-all duration-800"
            >
              {trainer.credentials.map((credential, index) => {
                const Icon = iconMap[credential.icon as keyof typeof iconMap];
                return (
                  <div key={index} className="flex items-start gap-3">
                    <Icon className="w-5 h-5 text-[#C9A961] flex-shrink-0 mt-1" />
                    <span className="text-[#1A1A1A] text-base font-medium">
                      {credential.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
