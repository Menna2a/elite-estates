import Hero from '../components/Hero.jsx';
import Listings from '../components/Listings.jsx';
import WhyUs from '../components/WhyUs.jsx';
import Invest from '../components/Invest.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Contact from '../components/Contact.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <Listings />
      <WhyUs />
      <Invest />
      <Testimonials />
      <Contact />
    </>
  );
}
