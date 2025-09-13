import React from 'react';
import Hero from '../components/Hero';
import BookingForm from '../components/BookingForm';
import Services from '../components/Services';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-16 md:space-y-24">
      <Hero />
      <Services />
      <BookingForm />
    </div>
  );
};

export default HomePage;