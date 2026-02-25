'use client';

import { useEffect, useRef } from 'react';
import { Star, Sparkles } from 'lucide-react';
import Image from 'next/image';

export default function HeroSection() {
  const heroImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (heroImgRef.current && scrollTop < window.innerHeight) {
        heroImgRef.current.style.transform = `translateY(${scrollTop * 0.4}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" className="relative min-h-screen pt-24 pb-12 px-4 md:px-8 flex flex-col justify-center overflow-hidden">
      {/* Background Blob */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-rose-200/40 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-amber-200/30 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="grid lg:grid-cols-12 gap-12 items-center max-w-[95%] mx-auto w-full relative z-10">
        {/* Text Content */}
        <div className="lg:col-span-5 flex flex-col items-start space-y-8 order-2 lg:order-1">
          <div className="reveal-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur border border-rose-100 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
            <span className="text-xs uppercase tracking-widest font-semibold text-rose-800">
              New Festive Collection 2024
            </span>
          </div>

          <h1 className="reveal-up text-5xl md:text-7xl lg:text-8xl font-serif font-light leading-[0.95] tracking-tight text-gray-900" style={{transitionDelay: '100ms'}}>
            Elegant
            <br />
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-amber-500 font-normal">
              Sarees
            </span>
            &
            <br />
            Couture.
          </h1>

          <p className="reveal-up text-lg text-gray-500 font-light max-w-md leading-relaxed" style={{transitionDelay: '200ms'}}>
            Discover the essence of Indian luxury in Surat. Handcrafted
            textiles that blend traditional artistry with modern silhouettes.
          </p>

          <div className="reveal-up flex flex-wrap gap-4 pt-4" style={{transitionDelay: '300ms'}}>
            <a href="#collections" className="magnetic-wrap group relative inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white rounded-full overflow-hidden transition-all hover:shadow-xl hover:shadow-rose-200">
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-rose-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative z-10 font-medium tracking-wide">
                Explore Collection
              </span>
            </a>
            <a href="#about" className="magnetic-wrap px-8 py-4 bg-white border border-gray-200 text-gray-900 rounded-full hover:bg-gray-50 transition-colors font-medium">
              Our Story
            </a>
          </div>

          <div className="reveal-up flex items-center gap-4 pt-8" style={{transitionDelay: '400ms'}}>
            <div className="flex -space-x-3">
              <Image 
                className="w-10 h-10 rounded-full border-2 border-white object-cover" 
                src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg" 
                alt="Client"
                width={40}
                height={40}
              />
              <Image 
                className="w-10 h-10 rounded-full border-2 border-white object-cover" 
                src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg" 
                alt="Client"
                width={40}
                height={40}
              />
              <Image 
                className="w-10 h-10 rounded-full border-2 border-white object-cover" 
                src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c543a9e1-f226-4ced-80b0-feb8445a75b9_1600w.jpg" 
                alt="Client"
                width={40}
                height={40}
              />
            </div>
            <div className="flex flex-col">
              <div className="flex text-amber-400 text-xs">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-current" />
                ))}
              </div>
              <span className="text-xs font-medium text-gray-500">
                Trusted by 2,000+ Women
              </span>
            </div>
          </div>
        </div>

        {/* Parallax Image */}
        <div className="lg:col-span-7 relative h-[60vh] lg:h-[80vh] w-full order-1 lg:order-2">
          <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden reveal-scale shadow-2xl shadow-rose-100/50">
            <Image
              ref={heroImgRef}
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5bab247f-35d9-400d-a82b-fd87cfe913d2_1600w.webp"
              alt="Indian Fashion Model"
              className="w-full h-[120%] object-cover object-top transition-transform duration-100 will-change-transform"
              fill
              priority
            />

            {/* Floating Glass Card */}
            <div className="absolute bottom-8 left-8 bg-white/30 backdrop-blur-md p-4 rounded-2xl border border-white/40 shadow-lg max-w-xs animate-bounce" style={{animationDuration: '3s'}}>
              <div className="flex items-center gap-3">
                <div className="bg-white p-2 rounded-lg">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <p className="text-xs text-white/90 font-medium">
                    Trending Now
                  </p>
                  <p className="text-sm text-white font-bold">
                    Silk Banarasi Edit
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}