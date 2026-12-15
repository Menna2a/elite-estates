import { useState } from 'react';
import Hero from '../components/Hero.jsx';
import Marquee from '../components/Marquee.jsx';
import Listings from '../components/Listings.jsx';
import WhyUs from '../components/WhyUs.jsx';
import Invest from '../components/Invest.jsx';
import RoiCalculator from '../components/RoiCalculator.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Faq from '../components/Faq.jsx';
import Contact from '../components/Contact.jsx';

export default function Home() {
  // Shared between the hero search and the listings grid, so searching
  // in the hero actually filters the properties below.
  const [filter, setFilter] = useState({ type: 'All', query: '' });

  return (
    <>
      <Hero onSearch={setFilter} />
      <Marquee />
      <Listings filter={filter} onFilterChange={setFilter} />
      <WhyUs />
      <Invest />
      <RoiCalculator />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}
