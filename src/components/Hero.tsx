import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="text-center py-16 md:py-24">
      <div className="flex flex-col items-center">
        <img
          src="https://picsum.photos/id/237/128/128"
          alt="MOHAMADU RIYAS S"
          className="w-32 h-32 rounded-full mb-6 shadow-2xl border-4 border-white dark:border-gray-700"
        />
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-gray-900 dark:text-white">
          Hi, I'm <span className="bg-gradient-to-r from-primary-500 to-primary-700 dark:from-primary-300 dark:to-primary-500 bg-clip-text text-transparent">MOHAMADU RIYAS S</span>
        </h1>
        <p className="text-xl md:text-2xl font-medium text-primary-500 dark:text-primary-400 mb-6">
          Computer Science Engineer & Web Developer
        </p>
        <p className="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
          Passionate about crafting performant, accessible web apps and delightful user experiences.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <a href="#book" className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary-500 text-white font-semibold shadow-lg hover:bg-primary-600 transition-colors">
            Book a Meeting
          </a>
          <a href="#services" className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-primary-500 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-gray-800 transition-colors">
            View Services
          </a>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-extrabold text-gray-900 dark:text-white">3+</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold text-gray-900 dark:text-white">25+</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Projects Delivered</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold text-gray-900 dark:text-white">24h</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Avg. Response</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
