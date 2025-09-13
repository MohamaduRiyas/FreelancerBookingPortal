
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const CheckCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);


const ConfirmationPage: React.FC = () => {
  const location = useLocation();
  const formData = location.state?.formData as { name: string; email: string; dateTime: string } | undefined;

  if (!formData) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">No Booking Information Found</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">Please go back to the home page to book a meeting.</p>
        <Link to="/" className="inline-block bg-primary-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-600 transition-colors">
          Back to Home
        </Link>
      </div>
    );
  }

  const formattedDate = new Date(formData.dateTime).toLocaleString(undefined, {
    dateStyle: 'full',
    timeStyle: 'short',
  });

  return (
    <div className="max-w-2xl mx-auto py-12">
      <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-8 text-center transform hover:scale-105 transition-transform duration-300">
        <CheckCircleIcon className="w-20 h-20 text-green-500 mx-auto mb-6"/>
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">Booking Confirmed!</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-2">
          Thank you, <span className="font-semibold text-primary-500 dark:text-primary-400">{formData.name}</span>!
        </p>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Your meeting is scheduled for <span className="font-semibold">{formattedDate}</span>. A confirmation email has been sent to <span className="font-semibold">{formData.email}</span>.
        </p>
        <Link to="/" className="inline-block bg-primary-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-primary-600 transition-colors shadow-lg">
          Book Another Meeting
        </Link>
      </div>
    </div>
  );
};

export default ConfirmationPage;
