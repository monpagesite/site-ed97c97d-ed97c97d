import { useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function BookingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to a backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        preferredDate: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const { booking } = siteContent;

  return (
    <section
      id="booking"
      ref={sectionRef}
      className="py-16 md:py-28 bg-[#F5F3EF] relative overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at bottom left, rgba(201,169,97,0.08) 0%, #F5F3EF 50%)',
      }}
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h2
            data-reveal
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] mb-4 tracking-tight opacity-0 translate-y-8 transition-all duration-800"
          >
            {booking.heading}
          </h2>
          <p
            data-reveal
            className="text-[#1A1A1A] opacity-70 text-lg max-w-2xl mx-auto opacity-0 translate-y-8 transition-all duration-800"
          >
            {booking.subtext}
          </p>
        </div>

        {/* Form */}
        <div
          data-reveal
          className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.1)] p-8 md:p-12 opacity-0 translate-y-8 transition-all duration-800"
        >
          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-[#4CAF50] rounded-full flex items-center justify-center mx-auto mb-4">
                <Send className="text-white" size={32} />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#1A1A1A] mb-2">
                送信完了
              </h3>
              <p className="text-[#1A1A1A] opacity-70">
                ご予約を受け付けました。24時間以内にご連絡いたします。
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-[#1A1A1A] font-medium mb-2"
                >
                  {booking.formLabels.name}
                  <span className="text-[#C9A961]"> *</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={booking.formPlaceholders.name}
                  className="w-full px-4 py-3 border-2 border-[#E5E3DF] rounded-xl focus:border-[#C9A961] focus:outline-none transition-colors text-[#1A1A1A]"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-[#1A1A1A] font-medium mb-2"
                >
                  {booking.formLabels.email}
                  <span className="text-[#C9A961]"> *</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={booking.formPlaceholders.email}
                  className="w-full px-4 py-3 border-2 border-[#E5E3DF] rounded-xl focus:border-[#C9A961] focus:outline-none transition-colors text-[#1A1A1A]"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-[#1A1A1A] font-medium mb-2"
                >
                  {booking.formLabels.phone}
                  <span className="text-[#C9A961]"> *</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={booking.formPlaceholders.phone}
                  className="w-full px-4 py-3 border-2 border-[#E5E3DF] rounded-xl focus:border-[#C9A961] focus:outline-none transition-colors text-[#1A1A1A]"
                />
              </div>

              {/* Preferred Date */}
              <div>
                <label
                  htmlFor="preferredDate"
                  className="block text-[#1A1A1A] font-medium mb-2"
                >
                  {booking.formLabels.preferredDate}
                  <span className="text-[#C9A961]"> *</span>
                </label>
                <input
                  type="text"
                  id="preferredDate"
                  name="preferredDate"
                  required
                  value={formData.preferredDate}
                  onChange={handleChange}
                  placeholder={booking.formPlaceholders.preferredDate}
                  className="w-full px-4 py-3 border-2 border-[#E5E3DF] rounded-xl focus:border-[#C9A961] focus:outline-none transition-colors text-[#1A1A1A]"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-[#1A1A1A] font-medium mb-2"
                >
                  {booking.formLabels.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={booking.formPlaceholders.message}
                  className="w-full px-4 py-3 border-2 border-[#E5E3DF] rounded-xl focus:border-[#C9A961] focus:outline-none transition-colors text-[#1A1A1A] resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#C9A961] text-[#1A1A1A] px-8 py-4 rounded-full font-semibold text-lg hover:shadow-[0_0_30px_rgba(201,169,97,0.4)] transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Send size={20} />
                {booking.formLabels.submit}
              </button>

              <p className="text-center text-sm text-[#1A1A1A] opacity-60">
                送信後、24時間以内にご連絡いたします
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
