'use client';

import React, { useEffect, useRef } from 'react';

interface HeroSectionProps {
  onScrollDown: () => void;
}

export default function HeroSection({ onScrollDown }: HeroSectionProps) {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (headlineRef.current) {
      headlineRef.current.style.opacity = '1';
      headlineRef.current.style.transform = 'translateY(0)';
    }
  }, []);

  return (
    <section
      className="hero-section min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-10 pt-16"
      id="hero"
    >
      {/* Subtle ambient circles */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(49,46,129,0.15) 0%, transparent 70%)', transform: 'translate(-50%,-50%)' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(232,93,76,0.06) 0%, transparent 70%)', transform: 'translate(50%,50%)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Label */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-px w-12" style={{ background: 'rgba(255,255,255,0.2)' }} />
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '0.16em' }}
          >
            Data Analytics Mentorship
          </span>
          <div className="h-px w-12" style={{ background: 'rgba(255,255,255,0.2)' }} />
        </div>

        {/* Giant Headline */}
        <h1
          ref={headlineRef}
          className="hero-headline"
          style={{
            opacity: 0,
            transform: 'translateY(20px)',
            transition: 'opacity 0.9s cubic-bezier(0.22,1,0.36,1), transform 0.9s cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          What&apos;s the one skill standing between you and your next data role?
        </h1>

        {/* Animated amber underline */}
        <span className="coral-underline" aria-hidden="true" />

        {/* Sub-copy */}
        <p
          className="mt-10 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 400 }}
        >
          SQL, Python, Tableau — it all clicks when you have the right guide. 
          Our mentors help you bridge the gap from tutorials to real-world analysis.
        </p>

        {/* Stats row */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 mt-12">
          {[
            { value: '91%', label: 'land interviews within 8 weeks' },
            { value: '720+', label: 'analysts mentored' },
            { value: '4.8★', label: 'average mentor rating' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold" style={{ color: '#e85d4c', fontFamily: 'Playfair Display, serif' }}>{stat.value}</div>
              <div className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll arrow */}
      <button
        onClick={onScrollDown}
        className="scroll-arrow absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group"
        aria-label="Scroll to assessment"
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
      >
        <span className="text-xs uppercase tracking-widest group-hover:opacity-100 transition-opacity" style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '0.12em' }}>
          Start Assessment
        </span>
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ opacity: 0.45 }}
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </button>
    </section>
  );
}