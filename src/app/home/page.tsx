'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import QuizEngine, { QuizState } from './components/QuizEngine';
import TutorProfiles from './components/TutorProfiles';
import TestimonialsSection from './components/TestimonialsSection';
import SessionFormats from './components/SessionFormats';

const DEFAULT_QUIZ_STATE: QuizState = {
  level: null,
  topic: null,
  confidence: 2,
  step: 1,
};

export default function HomePage() {
  const [quizState, setQuizState] = useState<QuizState>(DEFAULT_QUIZ_STATE);
  const quizRef = useRef<HTMLDivElement>(null);
  const sessionsRef = useRef<HTMLDivElement>(null);

  const handleScrollDown = useCallback(() => {
    quizRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleMatchClick = useCallback(() => {
    sessionsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleQuizComplete = useCallback(() => {
    // Small delay to let state update, then scroll to tutors
    setTimeout(() => {
      document.getElementById('tutors')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
  }, []);

  // Intersection Observer for reveal animations
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [quizState]);

  return (
    <div style={{ backgroundColor: '#fafaf9', minHeight: '100vh' }}>
      <Header onMatchClick={handleMatchClick} />

      {/* Hero */}
      <div>
        <HeroSection onScrollDown={handleScrollDown} />
      </div>

      {/* Quiz Engine */}
      <div ref={quizRef}>
        <QuizEngine onStateChange={setQuizState} onComplete={handleQuizComplete} />
      </div>

      {/* Tutor Profiles — personalized by quiz */}
      <TutorProfiles quizState={quizState} />

      {/* Testimonials — personalized by quiz */}
      <TestimonialsSection quizState={quizState} />

      {/* Session Formats + Lead Capture */}
      <div ref={sessionsRef}>
        <SessionFormats onMatchClick={handleMatchClick} />
      </div>

      <Footer />
    </div>
  );
}