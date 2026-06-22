import { MapPin, Phone, Mail, Clock, Instagram, Twitter } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Footer() {
  const { footer } = siteContent;

  return (
    <footer className="bg-[#1A1A1A] border-t border-[#3A3A3A]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#F5F3EF] mb-4">
              ジムトレーナー
            </h3>
            <p className="text-[#A8A8A8] text-sm leading-relaxed">
              プロフェッショナルなパーソナルトレーニングで、あなたの目標達成をサポートします。
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-[#F5F3EF] font-semibold mb-4 uppercase text-sm tracking-wider">
              Contact
            </h4>
            <div className="space-y-3">
              <a
                href={`tel:${footer.contactInfo.phone}`}
                className="flex items-start gap-3 text-[#A8A8A8] hover:text-[#C9A961] transition-colors group"
              >
                <Phone size={18} className="flex-shrink-0 mt-0.5" />
                <span className="text-sm">{footer.contactInfo.phone}</span>
              </a>
              <a
                href={`mailto:${footer.contactInfo.email}`}
                className="flex items-start gap-3 text-[#A8A8A8] hover:text-[#C9A961] transition-colors group"
              >
                <Mail size={18} className="flex-shrink-0 mt-0.5" />
                <span className="text-sm">{footer.contactInfo.email}</span>
              </a>
              <div className="flex items-start gap-3 text-[#A8A8A8]">
                <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                <span className="text-sm">{footer.contactInfo.address}</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-[#F5F3EF] font-semibold mb-4 uppercase text-sm tracking-wider">
              {footer.hours.heading}
            </h4>
            <div className="space-y-2">
              <div className="flex items-start gap-3 text-[#A8A8A8]">
                <Clock size={18} className="flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p>{footer.hours.weekday}</p>
                  <p>{footer.hours.weekend}</p>
                  <p className="text-[#C9A961] mt-1">{footer.hours.closed}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social & Links */}
          <div>
            <h4 className="text-[#F5F3EF] font-semibold mb-4 uppercase text-sm tracking-wider">
              Follow Us
            </h4>
            <div className="flex gap-4 mb-6">
              <a
                href={footer.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#3A3A3A] flex items-center justify-center text-[#A8A8A8] hover:border-[#C9A961] hover:text-[#C9A961] transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={footer.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#3A3A3A] flex items-center justify-center text-[#A8A8A8] hover:border-[#C9A961] hover:text-[#C9A961] transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
            </div>
            <a
              href="#booking"
              className="inline-block bg-[#C9A961] text-[#1A1A1A] px-6 py-3 rounded-full font-semibold text-sm hover:shadow-[0_0_30px_rgba(201,169,97,0.4)] transition-all duration-300"
            >
              体験予約
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#3A3A3A]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#A8A8A8] text-sm">{footer.copyright}</p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-[#A8A8A8] hover:text-[#C9A961] text-sm transition-colors"
              >
                プライバシーポリシー
              </a>
              <a
                href="#"
                className="text-[#A8A8A8] hover:text-[#C9A961] text-sm transition-colors"
              >
                利用規約
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
