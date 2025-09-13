import React from 'react';

const projects = [
  {
    id: 1,
    title: 'E-commerce Platform',
    description: 'A full-featured e-commerce website with a modern UI, product management, and a secure checkout process.',
    imageUrl: 'https://picsum.photos/seed/project1/500/350',
    tags: ['React', 'Node.js', 'Tailwind CSS', 'Stripe'],
  },
  {
    id: 2,
    title: 'Data Analytics Dashboard',
    description: 'An interactive dashboard for visualizing complex datasets, providing real-time insights and reporting tools.',
    imageUrl: 'https://picsum.photos/seed/project2/500/350',
    tags: ['Vue.js', 'D3.js', 'Python', 'Flask'],
  },
  {
    id: 3,
    title: 'Mobile Banking App',
    description: 'A secure and user-friendly mobile application for personal banking, featuring transfers, and bill payments.',
    imageUrl: 'https://picsum.photos/seed/project3/500/350',
    tags: ['React Native', 'Firebase', 'TypeScript'],
  },
];

const Portfolio: React.FC = () => {
  return (
    <section id="projects" className="py-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl overflow-hidden transform hover:-translate-y-2 transition-transform duration-300"
            >
              <img src={project.imageUrl} alt={project.title} className="w-full h-56 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200 text-xs font-semibold px-2.5 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
