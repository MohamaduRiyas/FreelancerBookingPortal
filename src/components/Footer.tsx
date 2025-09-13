import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-800">
      <div className="container mx-auto px-4 py-8 text-center text-gray-600 dark:text-gray-400">
        <div className="flex justify-center gap-6 mb-4">
          <a href="mailto:riyass@example.com" className="hover:text-primary-600">Email</a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="hover:text-primary-600">LinkedIn</a>
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="hover:text-primary-600">GitHub</a>
        </div>
        <p>&copy; {new Date().getFullYear()} MOHAMADU RIYAS S. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
