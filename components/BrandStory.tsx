'use client';

import { MapPin, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function BrandStory() {
  return (
    <section id="about" className="py-24 px-4 bg-rose-50">
      <div className="max-w-6xl mx-auto bg-white rounded-[3rem] overflow-hidden shadow-2xl shadow-rose-100 p-8 md:p-12 lg:p-0">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col justify-center lg:p-16 space-y-8">
            <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight reveal-up">
              Born in the Textile
              <br />
              <span className="text-rose-600 italic">Heart of India.</span>
            </h2>
            <div className="space-y-4 text-gray-600 font-light text-lg reveal-up" style={{transitionDelay: '100ms'}}>
              <p>
                Located in the vibrant city of Surat, Gujarat, Sehlvet
                represents the pinnacle of textile craftsmanship. We blend the
                city&apos;s rich heritage of fabric making with contemporary
                aesthetics.
              </p>
              <p>
                Every piece is designed to celebrate the modern Indian
                woman—confident, elegant, and rooted in culture.
              </p>
            </div>
            <div className="pt-4 reveal-up" style={{transitionDelay: '200ms'}}>
              <button className="flex items-center gap-2 text-rose-600 font-medium hover:gap-4 transition-all">
                Visit our Boutique in Surat
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="relative h-[400px] lg:h-auto overflow-hidden rounded-3xl lg:rounded-none lg:rounded-l-none">
            <Image 
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg" 
              className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-1000" 
              alt="Textile Work"
              fill
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}