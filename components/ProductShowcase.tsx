'use client';

import { Heart, Eye, ShoppingBag } from 'lucide-react';
import Image from 'next/image';

const products = [
  {
    title: 'Embroidered Sharara Set',
    image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/30104e3c-5eea-4b93-93e9-5313698a7156_1600w.webp',
    originalPrice: '₹4,999',
    salePrice: '₹3,499',
    badge: 'Bestseller',
    badgeColor: 'bg-rose-500',
    delay: '100ms'
  },
  {
    title: 'Banarasi Silk Drape',
    image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg',
    salePrice: '₹8,999',
    badge: 'New',
    badgeColor: 'bg-amber-500',
    delay: '200ms'
  },
  {
    title: 'Indo-Western Gown',
    image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/30104e3c-5eea-4b93-93e9-5313698a7156_1600w.webp',
    salePrice: '₹6,250',
    delay: '300ms'
  }
];

export default function ProductShowcase() {
  return (
    <section id="collections" className="py-12 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent"></div>

      <div className="max-w-[95%] mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal-up">
          <h2 className="text-4xl md:text-5xl font-serif mb-4 text-gray-900">
            This Month&apos;s Favorites
          </h2>
          <p className="text-gray-500 font-light">
            Handpicked styles that are trending in Surat this season. Designed
            for the modern woman who values tradition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {products.map((product, index) => (
            <div key={index} className="group reveal-up" style={{transitionDelay: product.delay}}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-gray-100 shine-hover">
                <Image 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  fill
                />

                {/* Badges */}
                {product.badge && (
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className={`${product.badgeColor} text-white text-[10px] font-bold px-2 py-1 rounded tracking-wide uppercase`}>
                      {product.badge}
                    </span>
                  </div>
                )}

                {/* Actions */}
                <div className="absolute right-4 top-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                  <button className="bg-white text-gray-900 p-2.5 rounded-full shadow-lg hover:bg-rose-500 hover:text-white transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                  <button className="bg-white text-gray-900 p-2.5 rounded-full shadow-lg hover:bg-rose-500 hover:text-white transition-colors" style={{transitionDelay: '50ms'}}>
                    <Eye className="w-4 h-4" />
                  </button>
                </div>

                {/* Quick Add */}
                <button className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] bg-white/90 backdrop-blur text-gray-900 py-3 rounded-xl font-medium shadow-lg translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-2 hover:bg-rose-500 hover:text-white">
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
              <div className="mt-4 text-center">
                <h3 className="font-serif text-xl text-gray-900 group-hover:text-rose-600 transition-colors">
                  {product.title}
                </h3>
                <div className="flex items-center justify-center gap-2 mt-1">
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">{product.originalPrice}</span>
                  )}
                  <span className="text-lg font-medium text-rose-600">{product.salePrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}