import React from 'react';
import Hero from '../components/Hero';
import BookingForm from '../components/BookingForm';
import Portfolio from '../components/Portfolio';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-16 md:space-y-24">
      <Hero />
      <Portfolio />
      <BookingForm />
    </div>
  );
};

export default HomePage;