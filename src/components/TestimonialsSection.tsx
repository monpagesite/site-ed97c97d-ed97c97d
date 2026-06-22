import { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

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

  const { testimonials } = siteContent;

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-16 md:py-28 bg-[#1A1A1A] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            data-reveal
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5F3EF] mb-4 tracking-tight opacity-0 translate-y-8 transition-all duration-800"
          >
            {testimonials.heading}
          </h2>
          <p
            data-reveal
            className="text-[#A8A8A8] text-lg opacity-0 translate-y-8 transition-all duration-800"
          >
            {testimonials.subtext}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div
          ref={scrollRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.reviews.map((review, index) => (
            <div
              key={review.id}
              data-reveal
              className="bg-[#2A2A2A] rounded-2xl p-8 border border-[#3A3A3A] hover:shadow-[0_8px_32px_rgba(0,0,0,0.5)] hover:-translate-y-1 transition-all duration-300 opacity-0 translate-y-8"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-[#C9A961] text-[#C9A961]"
                  />
                ))}
              </div>

              {/* Result Badge */}
              <div className="inline-block px-4 py-2 bg-[#C9A961]/10 border border-[#C9A961] rounded-full mb-4">
                <span className="text-[#C9A961] text-sm font-semibold">
                  {review.result}
                </span>
              </div>

              {/* Review Text */}
              <p className="text-[#F5F3EF] leading-relaxed mb-4 text-base">
                「{review.text}」
              </p>

              {/* Author */}
              <p className="text-[#A8A8A8] text-sm font-medium">
                {review.name}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          data-reveal
          className="text-center mt-12 opacity-0 translate-y-8 transition-all duration-800"
        >
          <p className="text-[#A8A8A8] mb-6">
            あなたも結果を出せる。まずは体験から始めましょう。
          </p>
          <a
            href="#booking"
            className="inline-block bg-[#C9A961] text-[#1A1A1A] px-8 py-4 rounded-full font-semibold hover:shadow-[0_0_30px_rgba(201,169,97,0.4)] transition-all duration-300"
          >
            体験セッションを予約
          </a>
        </div>
      </div>
    </section>
  );
}
