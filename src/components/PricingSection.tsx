import { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function PricingSection() {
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

  const { pricing } = siteContent;

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="py-16 md:py-28 bg-[#F5F3EF]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            data-reveal
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] mb-4 tracking-tight opacity-0 translate-y-8 transition-all duration-800"
          >
            {pricing.heading}
          </h2>
          <p
            data-reveal
            className="text-[#1A1A1A] opacity-70 text-lg opacity-0 translate-y-8 transition-all duration-800"
          >
            {pricing.subtext}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pricing.plans.map((plan, index) => (
            <div
              key={index}
              data-reveal
              className={`
                relative rounded-2xl p-8 border-2
                transition-all duration-300
                opacity-0 translate-y-8
                ${
                  plan.recommended
                    ? 'bg-[#1A1A1A] border-[#C9A961] shadow-[0_8px_32px_rgba(201,169,97,0.2)] lg:scale-105 lg:-mt-4 lg:mb-4'
                    : 'bg-white border-[#E5E3DF] hover:border-[#C9A961] hover:shadow-[0_4px_24px_rgba(0,0,0,0.1)]'
                }
              `}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="inline-block px-4 py-1 bg-[#C9A961] text-[#1A1A1A] text-xs font-semibold rounded-full">
                    人気No.1
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3
                  className={`font-serif text-2xl font-bold mb-2 ${
                    plan.recommended ? 'text-[#F5F3EF]' : 'text-[#1A1A1A]'
                  }`}
                >
                  {plan.name}
                </h3>
                <div
                  className={`font-serif text-4xl font-bold mb-2 ${
                    plan.recommended ? 'text-[#C9A961]' : 'text-[#1A1A1A]'
                  }`}
                >
                  {plan.price}
                </div>
                <p
                  className={`text-sm ${
                    plan.recommended ? 'text-[#A8A8A8]' : 'text-[#1A1A1A] opacity-70'
                  }`}
                >
                  {plan.sessions} / {plan.duration}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className={`flex items-start gap-3 ${
                      feature === '—' ? 'opacity-30' : ''
                    }`}
                  >
                    <Check
                      size={20}
                      className={`flex-shrink-0 mt-0.5 ${
                        plan.recommended ? 'text-[#C9A961]' : 'text-[#C9A961]'
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        plan.recommended ? 'text-[#F5F3EF]' : 'text-[#1A1A1A]'
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#booking"
                className={`
                  block text-center px-6 py-3 rounded-full font-semibold text-sm
                  transition-all duration-300
                  ${
                    plan.recommended
                      ? 'bg-[#C9A961] text-[#1A1A1A] hover:shadow-[0_0_30px_rgba(201,169,97,0.4)]'
                      : 'border-2 border-[#C9A961] text-[#C9A961] hover:bg-[#C9A961] hover:text-[#1A1A1A]'
                  }
                `}
              >
                このプランを選ぶ
              </a>
            </div>
          ))}
        </div>

        {/* Note */}
        <p
          data-reveal
          className="text-center text-[#1A1A1A] opacity-70 text-sm mt-12 opacity-0 translate-y-8 transition-all duration-800"
        >
          ※ 表示価格は全て税込です。入会金・年会費は不要です。
        </p>
      </div>
    </section>
  );
}
