import { About } from './components/About';
import { Contact } from './components/Contact';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { BookingBanner } from './components/BookingBanner';
import { Services } from './components/Services';
import { SkinCare } from './components/SkinCare';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <SkinCare />
        <BookingBanner />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
