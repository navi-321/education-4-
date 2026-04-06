'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import type { QuizState } from './QuizEngine';

interface TestimonialsSectionProps {
  quizState: QuizState;
}

const ALL_TESTIMONIALS = [
{
  id: 1,
  name: 'Amanda Chen',
  role: 'Data Analyst, Tech Startup',
  school: 'Career changer from marketing',
  score: 'Landed role in 6 weeks',
  quote: 'I was overwhelmed by SQL at first. My mentor broke down complex queries into manageable pieces, and within three sessions I was writing window functions confidently. Got hired as a junior analyst at a fintech startup.',
  image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
  imageAlt: 'Young professional woman smiling',
  levels: ['beginner'],
  topics: ['sql'],
  highlight: '6 weeks to hired'
},
{
  id: 2,
  name: 'Marcus Johnson',
  role: 'Senior Business Analyst',
  school: 'Promoted at Fortune 500',
  score: 'Promoted, 40% salary increase',
  quote: 'My Python skills were holding me back from senior roles. Six weeks with my mentor and I was automating reports that used to take days. Got promoted with a significant raise. The ROI was immediate.',
  image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
  imageAlt: 'Professional man in office',
  levels: ['intermediate'],
  topics: ['python'],
  highlight: '40% salary bump'
},
{
  id: 3,
  name: 'Dr. Sophia Martinez',
  role: 'Principal Data Scientist',
  school: 'Transitioned from academia',
  score: 'First DS role at unicorn startup',
  quote: 'Coming from academia, I knew the theory but lacked industry application. My mentor helped me build a portfolio that actually impressed hiring managers. Landed my dream role within two months.',
  image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
  imageAlt: 'Professional woman in tech',
  levels: ['advanced'],
  topics: ['machinelearning'],
  highlight: 'Unicorn startup hire'
},
{
  id: 4,
  name: 'James Wilson',
  role: 'Analytics Engineer',
  school: 'Former financial analyst',
  score: 'Transitioned to tech, 50% raise',
  quote: 'I thought I knew Excel until my mentor showed me what real data analysis looks like. Six months later I am building ETL pipelines at a SaaS company. Completely transformed my career trajectory.',
  image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
  imageAlt: 'Professional man in casual office',
  levels: ['beginner', 'intermediate'],
  topics: ['sql', 'python'],
  highlight: 'Tech transition'
},
{
  id: 5,
  name: 'Priya Patel',
  role: 'Product Analyst, E-commerce',
  school: 'Bootcamp graduate',
  score: '3 offers within 8 weeks',
  quote: 'After my bootcamp I still felt unprepared for real interviews. My mentor conducted mock technical interviews that were harder than the actual ones. When the real interviews came, I was ready. Three offers in hand.',
  image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
  imageAlt: 'Young professional woman',
  levels: ['beginner', 'intermediate'],
  topics: ['statistics', 'reporting'],
  highlight: '3 offers, 8 weeks'
},
{
  id: 6,
  name: 'David Kim',
  role: 'BI Developer, Healthcare',
  school: 'Self-taught to professional',
  score: 'First job, $85K starting',
  quote: 'I spent a year learning Tableau on my own but could not get interviews. My mentor helped me build a portfolio with real healthcare datasets. Within a month I had my first BI role at a major hospital network.',
  image: "https://images.unsplash.com/photo-1507591064340-37f27bcbb24a",
  imageAlt: 'Young professional man',
  levels: ['beginner', 'intermediate'],
  topics: ['visualization', 'reporting'],
  highlight: '$85K first role'
}];


export default function TestimonialsSection({ quizState }: TestimonialsSectionProps) {
  const { level, topic } = quizState;
  const [activeIdx, setActiveIdx] = useState(0);

  const filtered = ALL_TESTIMONIALS.filter((t) => {
    const lMatch = !level || t.levels.includes(level);
    const tMatch = !topic || t.topics.includes(topic);
    return lMatch && tMatch;
  });

  const display = filtered.length >= 2 ? filtered : ALL_TESTIMONIALS;
  const featured = display[activeIdx % display.length];

  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-10" style={{ backgroundColor: '#fafaf9' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 reveal visible">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8" style={{ background: 'rgba(30,27,75,0.12)' }} />
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#e85d4c', letterSpacing: '0.16em' }}>
              Success Stories
            </span>
            <div className="h-px w-8" style={{ background: 'rgba(30,27,75,0.12)' }} />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4" style={{ color: '#1e1b4b', fontFamily: 'Playfair Display, serif' }}>
            When everything clicks
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: '#64748b' }}>
            Real career transformations from professionals who started exactly where you are.
          </p>
        </div>

        {/* Featured testimonial */}
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-7 reveal visible">
            <div className="testimonial-card" style={{ border: '1px solid rgba(30,27,75,0.08)', background: 'white', borderRadius: '1.5rem', padding: '2.5rem', position: 'relative' }}>
              {/* Quote mark */}
              <div className="absolute top-5 right-6 text-7xl font-bold leading-none" style={{ color: '#e85d4c', opacity: 0.1, fontFamily: 'Playfair Display, serif' }}>&ldquo;</div>

              {/* Highlight badge */}
              <span className="tag-pill coral mb-6 inline-block">{featured.highlight}</span>

              <p className="text-lg leading-relaxed mb-8" style={{ color: '#1e1b4b', fontStyle: 'italic', fontWeight: 400 }}>
                &ldquo;{featured.quote}&rdquo;
              </p>

              <div className="field-divider mb-6" />

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border-2" style={{ borderColor: 'rgba(232,93,76,0.15)' }}>
                  <AppImage src={featured.image} alt={featured.imageAlt} width={48} height={48} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="font-bold text-sm" style={{ color: '#1e1b4b' }}>{featured.name}</div>
                  <div className="text-xs" style={{ color: '#e85d4c', fontWeight: 600 }}>{featured.role}</div>
                  <div className="text-xs" style={{ color: '#94a3b8' }}>{featured.school}</div>
                </div>
                <div className="ml-auto text-right hidden sm:block">
                  <div className="text-xs font-semibold" style={{ color: '#312e81' }}>{featured.score}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Side stack */}
          <div className="lg:col-span-5 space-y-3 reveal visible reveal-delay-2">
            {display.slice(0, 4).map((t, i) =>
            <button
              key={t.id}
              onClick={() => setActiveIdx(i)}
              className="w-full text-left p-4 rounded-2xl border transition-all duration-250"
              style={{
                background: activeIdx === i ? 'white' : 'rgba(255,255,255,0.6)',
                borderColor: activeIdx === i ? '#e85d4c' : 'rgba(30,27,75,0.06)',
                boxShadow: activeIdx === i ? '0 4px 16px rgba(232,93,76,0.08)' : 'none'
              }}>
              
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0">
                    <AppImage src={t.image} alt={t.imageAlt} width={36} height={36} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-xs truncate" style={{ color: '#1e1b4b' }}>{t.name}</div>
                    <div className="text-xs truncate" style={{ color: '#94a3b8' }}>{t.role}</div>
                  </div>
                  <span className="tag-pill coral flex-shrink-0" style={{ fontSize: '0.6rem' }}>{t.highlight}</span>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 reveal visible">
          {[
          { value: '91%', label: 'land a new role or promotion within 8 weeks' },
          { value: '720+', label: 'career transformations since 2022' },
          { value: '4.8', label: 'average mentor rating from mentees' },
          { value: '10 hrs', label: 'average to first interview invitation' }].
          map((stat) =>
          <div
            key={stat.value}
            className="bg-white rounded-2xl p-5 text-center border"
            style={{ borderColor: 'rgba(30,27,75,0.06)' }}>
            
              <div className="text-3xl font-bold" style={{ color: '#e85d4c', fontFamily: 'Playfair Display, serif' }}>{stat.value}</div>
              <div className="text-xs mt-1.5 leading-snug" style={{ color: '#64748b' }}>{stat.label}</div>
            </div>
          )}
        </div>
      </div>
    </section>);

}