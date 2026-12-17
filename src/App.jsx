import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TheEdge from './components/TheEdge';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import Tutors from './components/Tutors';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

export default function App() {
  return (
    <main className="bg-white min-h-screen text-ink overflow-x-hidden">
      <Navbar />
      <Hero />
      <TheEdge />
      <Services />
      <HowItWorks />
      <Tutors />
      <Testimonials />
      <Contact />
      <Analytics />
    </main>
  );
}
