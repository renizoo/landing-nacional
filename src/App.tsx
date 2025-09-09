import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { FleetSection } from './components/FleetSection';
import { CoverageSection } from './components/CoverageSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { QuoteSection } from './components/QuoteSection';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Fixed Header */}
      <Header />
      
      {/* Main Content */}
      <main>
        {/* Hero Section - Full screen with impactful background */}
        <HeroSection />
        
        {/* About Section - Company story and differentials */}
        <AboutSection />
        
        {/* Services Section - 4 main services with work process */}
        <ServicesSection />
        
        {/* Fleet Section - Interactive gallery with filters */}
        <FleetSection />
        
        {/* Coverage Section - National coverage map */}
        <CoverageSection />
        
        {/* Testimonials Section - Client success stories */}
        <TestimonialsSection />
        
        {/* Quote Section - Lead generation form */}
        <QuoteSection />
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}