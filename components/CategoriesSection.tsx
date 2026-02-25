'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const categories = [
  {
    title: 'Festive Wear',
    image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg',
    delay: '100ms'
  },
  {
    title: 'Ready to Wear',
    image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg',
    delay: '200ms'
  },
  {
    title: 'Modern Sarees',
    image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c543a9e1-f226-4ced-80b0-feb8445a75b9_1600w.jpg',
    delay: '300ms'
  },
  {
    title: 'Jewelry & Acc.',
    image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5bab247f-35d9-400d-a82b-fd87cfe913d2_1600w.webp',
    delay: '400ms'
  }
];

export default function CategoriesSection() {
  return (
    <section className="py-24 max-w-[95%] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 px-4 reveal-up">
        <div>
          <span className="text-rose-500 font-medium tracking-wider text-sm uppercase">
            Curated For You
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mt-2 text-gray-900">
            Shop by Category
          </h2>
        </div>
        <div className="hidden md:flex gap-2">
          <button className="p-3 border rounded-full hover:bg-gray-100 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button className="p-3 border rounded-full hover:bg-gray-100 transition-colors">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
        {categories.map((category, index) => (
          <div 
            key={index}
            className="group relative aspect-[4/5] overflow-hidden rounded-2xl cursor-pointer reveal-up" 
            style={{transitionDelay: category.delay}}
          >
            <div className="absolute inset-0 bg-gray-200 img-container h-full w-full">
              <Image 
                src={category.image} 
                className="w-full h-full object-cover" 
                alt={category.title}
                fill
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-serif">{category.title}</h3>
              <p className="text-sm text-white/80 mt-1 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                Explore Collection →
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}