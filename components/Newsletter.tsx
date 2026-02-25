'use client';

import { useState } from 'react';

export default function Newsletter() {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
  };

  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center relative">
        {/* Decorative Elements */}
        <svg className="absolute top-0 left-0 w-12 h-12 text-rose-200 animate-spin" style={{animationDuration: '20s'}} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
        </svg>
        <svg className="absolute bottom-0 right-0 w-16 h-16 text-amber-200 animate-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
          <circle cx="12" cy="12" r="10"></circle>
        </svg>

        <h2 className="text-4xl md:text-5xl font-serif mb-6 reveal-up">
          Join the VIP Club
        </h2>
        <p className="text-gray-500 mb-10 reveal-up">
          Get exclusive access to our Surat showroom events, new arrivals, and
          special discounts delivered to your inbox.
        </p>

        <form className="max-w-md mx-auto relative reveal-up" onSubmit={handleSubmit}>
          <input 
            type="email" 
            placeholder="Your email address" 
            className="w-full pl-6 pr-32 py-4 rounded-full border border-gray-200 bg-white shadow-lg focus:outline-none focus:ring-2 focus:ring-rose-200 transition-all"
            required
          />
          <button 
            type="submit" 
            className="absolute right-1.5 top-1.5 bottom-1.5 px-6 bg-gray-900 text-white rounded-full text-sm font-medium hover:bg-rose-600 transition-colors"
          >
            {isSubscribed ? 'Joined! ❤️' : 'Subscribe'}
          </button>
        </form>
      </div>
    </section>
  );
}