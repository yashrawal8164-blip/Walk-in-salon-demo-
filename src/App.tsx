import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  return (
    <div className="min-h-screen bg-[#EADFD2] text-[#171717]">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ServicesSection onSelectService={setSelectedService} />
        <GallerySection />
        <WhyChooseUsSection />
        <AppointmentSection selectedService={selectedService} />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
