import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="text-center py-16 md:py-24">
      <div className="flex flex-col items-center">
        <img 
          src="/img/profile.jpg" 
          alt="MOHAMADU RIYAS S"
          className="w-32 h-32 rounded-full mb-6 shadow-2xl border-4 border-white dark:border-gray-700"
        />
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-gray-900 dark:text-white">
          Hi, I'm MOHAMADU RIYAS S
        </h1>
        <p className="text-xl md:text-2xl font-medium text-primary-500 dark:text-primary-400 mb-6">
          Computer Science Engineer & Web Developer
        </p>
        <p className="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
          Passionate about creating innovative solutions through code
        </p>
      </div>
    </section>
  );
};

export default Hero;
