import Hero from '../components/Hero';
import EmergencyBanner from '../components/contact/EmergencyBanner';
import TrustIndicators from '../components/TrustIndicators';
import WhyChooseUs from '../components/WhyChooseUs';
import FeaturedTreatments from '../components/FeaturedTreatments';
import MeetYourDoctor from '../components/MeetYourDoctor';
import PatientJourney from '../components/PatientJourney';
import TechnologySterilization from '../components/TechnologySterilization';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <EmergencyBanner />
      <TrustIndicators />
      <WhyChooseUs />
      <FeaturedTreatments />
      <MeetYourDoctor />
      <PatientJourney />
      <TechnologySterilization />
      <FAQ />
      <Contact />
    </>
  );
}
