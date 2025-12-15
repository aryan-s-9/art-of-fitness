import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Certifications } from './components/Certifications';
import { Transformations } from './components/Transformations';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Services />
      <Certifications />
      <Transformations />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
