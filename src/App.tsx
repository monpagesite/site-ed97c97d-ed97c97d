import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TrainerProfileSection from './components/TrainerProfileSection';
import SessionOfferingsSection from './components/SessionOfferingsSection';
import PricingSection from './components/PricingSection';
import TestimonialsSection from './components/TestimonialsSection';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#1A1A1A]">
      <Header />
      <main>
        <HeroSection />
        <TrainerProfileSection />
        <SessionOfferingsSection />
        <PricingSection />
        <TestimonialsSection />
        <BookingSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
