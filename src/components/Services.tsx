import React from 'react';

const services = [
  {
    id: 's1',
    title: 'Frontend Development',
    description: 'Responsive, accessible UI with React, TypeScript, and Tailwind CSS.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M3 5.25A2.25 2.25 0 0 1 5.25 3h13.5A2.25 2.25 0 0 1 21 5.25v13.5A2.25 2.25 0 0 1 18.75 21H5.25A2.25 2.25 0 0 1 3 18.75V5.25Zm3 3A.75.75 0 0 0 5.25 9v6a.75.75 0 0 0 1.5 0V9A.75.75 0 0 0 6 8.25ZM18 9.75a.75.75 0 0 0-1.06-1.06l-3.97 3.97 3.97 3.97A.75.75 0 0 0 18 15.56l-2.94-2.94L18 9.75Z" />
      </svg>
    )
  },
  {
    id: 's2',
    title: 'Backend APIs',
    description: 'RESTful endpoints, auth, and integrations with Node.js and Express.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path fillRule="evenodd" d="M12 2.25a4.5 4.5 0 0 0-4.5 4.5v2.036c0 .426-.172.835-.479 1.137L5.3 11.1a3 3 0 0 0-.883 2.136V16.5A3.75 3.75 0 0 0 8.167 20.25h7.666A3.75 3.75 0 0 0 19.583 16.5v-3.264a3 3 0 0 0-.883-2.136l-1.721-1.177a1.61 1.61 0 0 1-.479-1.137V6.75a4.5 4.5 0 0 0-4.5-4.5Zm0 19.5a2.25 2.25 0 0 1-2.25-2.25h4.5A2.25 2.25 0 0 1 12 21.75Z" clipRule="evenodd" />
      </svg>
    )
  },
  {
    id: 's3',
    title: 'Performance & SEO',
    description: 'Lighthouse audits, Core Web Vitals, and semantic best practices.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M2.25 13.5a8.25 8.25 0 1 1 16.5 0V18a2.25 2.25 0 0 0 2.25 2.25H3.75A1.5 1.5 0 0 1 2.25 18v-4.5Z" />
      </svg>
    )
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <div key={s.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-gray-700 text-primary-600 dark:text-primary-300 flex items-center justify-center mb-4">
                {s.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{s.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
