import React, { useState, FormEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormData, FormErrors, NotificationState } from '../types';
import Notification from './Notification';

// Inform TypeScript that emailjs is available on the window object after including the script in index.html
declare const emailjs: {
  send: (serviceID: string, templateID: string, templateParams: Record<string, unknown>, publicKey: string) => Promise<{ status: number, text: string }>;
};

const CalendarDays: React.FC<{ bookedSlots: string[] }> = ({ bookedSlots }) => {
    const today = new Date();
    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).getDay();
    
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    return (
        <div className="grid grid-cols-7 gap-2 text-center text-sm">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => <div key={day} className="font-bold text-gray-500 dark:text-gray-400">{day}</div>)}
            {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`}></div>)}
            {days.map(day => {
                const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const isBooked = bookedSlots.includes(dateStr);
                const isPast = day < today.getDate() && today.getMonth() === new Date().getMonth();
                return (
                    <div key={day} className={`p-2 rounded-full ${isBooked ? 'bg-red-200 text-red-700 dark:bg-red-800 dark:text-red-200 line-through' : isPast ? 'text-gray-400 dark:text-gray-600' : 'bg-gray-100 dark:bg-gray-700'}`}>
                        {day}
                    </div>
                );
            })}
        </div>
    );
};

const BookingForm: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    dateTime: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<NotificationState>({ show: false, message: '', type: 'success' });

  const bookedSlots = ['2024-07-25', '2024-07-28']; // Mock data

  useEffect(() => {
    if (notification.show) {
      const timer = setTimeout(() => setNotification({ ...notification, show: false }), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.dateTime) {
      newErrors.dateTime = 'Date and time are required';
    } else {
        const selectedDate = new Date(formData.dateTime);
        const selectedDateStr = formData.dateTime.slice(0, 10); // Extracts 'YYYY-MM-DD'
        
        if (selectedDate < new Date()) {
            newErrors.dateTime = 'Cannot book a time in the past. Please select a future date.';
        } else if (bookedSlots.includes(selectedDateStr)) {
            newErrors.dateTime = 'This date is already booked. Please choose another day.';
        }
    }

    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    return newErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      setNotification({ show: false, message: '', type: 'success' });
      
      const serviceID = 'service_i9wc13w';
      const templateID = 'template_ag8ehab';
      const publicKey = 'GkZn_MpuwENFwMgOv';

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        to_name: 'MOHAMADU RIYAS S',
        message: formData.message,
        date_time: new Date(formData.dateTime).toLocaleString(),
      };

      emailjs.send(serviceID, templateID, templateParams, publicKey)
        .then((response) => {
          console.log('SUCCESS!', response.status, response.text);
          setIsSubmitting(false);
          setNotification({ show: true, message: 'Booking successful! Redirecting...', type: 'success' });
          setTimeout(() => navigate('/confirmation', { state: { formData } }), 1500);
        })
        .catch((err) => {
          console.error('EMAILJS FAILED...', err);
          setIsSubmitting(false);
          // Provide a more specific error message from the EmailJS response
          const errorMessage = `Booking failed: ${err.text || 'Please check your EmailJS configuration or try again later.'}`;
          setNotification({ show: true, message: errorMessage, type: 'error' });
        });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const getMinDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  };

  return (
    <section id="book" className="py-16">
      <Notification {...notification} onClose={() => setNotification({ ...notification, show: false })} />
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">Book a Meeting</h2>
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-2xl">
            <form onSubmit={handleSubmit} noValidate>
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                  <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className={`mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border ${errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500`} />
                  {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                  <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className={`mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border ${errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500`} />
                  {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="dateTime" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Preferred Date & Time</label>
                  <input type="datetime-local" name="dateTime" id="dateTime" value={formData.dateTime} onChange={handleChange} min={getMinDateTime()} className={`mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border ${errors.dateTime ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 dark:[color-scheme:dark]`} />
                  {errors.dateTime && <p className="mt-1 text-sm text-red-500">{errors.dateTime}</p>}
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                  <textarea name="message" id="message" rows={4} value={formData.message} onChange={handleChange} className={`mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border ${errors.message ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500`}></textarea>
                  {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
                </div>
              </div>
              <button type="submit" disabled={isSubmitting} className="mt-8 w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-primary-500 hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-primary-300 dark:disabled:bg-primary-800 disabled:cursor-not-allowed transition-colors">
                {isSubmitting ? 'Sending...' : 'Request Meeting'}
              </button>
            </form>
          </div>
          <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-2xl">
            <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">My Availability</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">This calendar shows my booked slots for the current month. Feel free to pick any other time.</p>
            <CalendarDays bookedSlots={bookedSlots} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
