'use client';

import { useEffect } from 'react';
import CustomCursor from '@/components/CustomCursor';
import ScrollProgress from '@/components/ScrollProgress';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CategoriesSection from '@/components/CategoriesSection';
import ProductShowcase from '@/components/ProductShowcase';
import BrandStory from '@/components/BrandStory';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import { useScrollAnimations } from '@/hooks/useScrollAnimations';

export default function Home() {
  useScrollAnimations();

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <Header />
      
      <main>
        <HeroSection />
        <CategoriesSection />
        <ProductShowcase />
        <BrandStory />
        <Newsletter />
      </main>
      
      <Footer />
    </>
  );
}