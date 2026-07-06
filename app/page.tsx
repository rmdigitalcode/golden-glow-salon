import WhatsAppButton from "@/components/ui/WhatsAppButton";
import LoadingScreen from "@/components/ui/LoadingScreen";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import WhyChoose from "@/components/about/WhyChoose";
import About from "@/components/about/About";
import Services from "@/components/services/Services";
import Gallery from "@/components/gallery/Gallery";
import Testimonials from "@/components/testimonials/Testimonials";
import BookingCTA from "@/components/booking/BookingCTA";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <WhyChoose />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <BookingCTA />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </>
  );
}