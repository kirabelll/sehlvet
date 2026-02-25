'use client';

import { useEffect } from 'react';

export function useScrollAnimations() {
  useEffect(() => {
    // Intersection Observer for Reveal Animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-up, .reveal-scale').forEach(el => observer.observe(el));

    // Magnetic Buttons
    const magnets = document.querySelectorAll('.magnetic-wrap');

    magnets.forEach((magnet) => {
      const handleMouseMove = (e: Event) => {
        const mouseEvent = e as MouseEvent;
        const bounding = magnet.getBoundingClientRect();
        const magnetsStrength = 20;
        const magnetButtonArea = magnet.querySelector('a');

        if (magnetButtonArea) {
          const newX = ((mouseEvent.clientX - bounding.left) / magnet.clientWidth) - 0.5;
          const newY = ((mouseEvent.clientY - bounding.top) / magnet.clientHeight) - 0.5;

          (magnetButtonArea as HTMLElement).style.transform = 
            `translate(${newX * magnetsStrength}px, ${newY * magnetsStrength}px)`;
        }
      };

      const handleMouseLeave = () => {
        const magnetButtonArea = magnet.querySelector('a');
        if (magnetButtonArea) {
          (magnetButtonArea as HTMLElement).style.transform = 'translate(0px, 0px)';
        }
      };

      magnet.addEventListener('mousemove', handleMouseMove);
      magnet.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        magnet.removeEventListener('mousemove', handleMouseMove);
        magnet.removeEventListener('mouseleave', handleMouseLeave);
      };
    });

    return () => {
      observer.disconnect();
    };
  }, []);
}