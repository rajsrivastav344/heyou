import React from 'react';
import Hero         from '../components/Hero/Hero';
import Work         from '../components/Work/Work';
import Clients      from '../components/Clients/Clients';
import Services     from '../components/Services/Services';
import Testimonials from '../components/Testimonials/Testimonials';
import Journal      from '../components/Journal/Journal';
import CTA          from '../components/CTA/CTA';

export default function Home() {
  return (
    <main>
      <Hero />
      <Work limit={6} />
      <Clients />
      <Services />
      <Testimonials />
      <Journal limit={4} />
      <CTA />
    </main>
  );
}
