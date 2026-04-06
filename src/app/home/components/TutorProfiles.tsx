'use client';

import React from 'react';
import AppImage from '@/components/ui/AppImage';
import type { QuizState } from './QuizEngine';

interface TutorProfilesProps {
  quizState: QuizState;
}

const ALL_TUTORS = [
{
  id: 1,
  name: 'Sarah Chen',
  title: 'Senior Data Analyst, Ex-Meta',
  university: 'Stanford — MS Statistics',
  topics: ['sql', 'python', 'visualization'],
  levels: ['beginner', 'intermediate'],
  image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2",
  imageAlt: 'Professional woman in modern office',
  bio: 'Led analytics for Instagram Stories team. Expert at turning messy data into executive-ready insights. Specializes in SQL optimization and dashboard design.',
  rating: 4.9,
  sessions: 312,
  badge: 'SQL Expert',
  availability: 'Next slot: Tomorrow 2pm'
},
{
  id: 2,
  name: 'Marcus Williams',
  title: 'Analytics Engineer, Spotify',
  university: 'MIT — Computer Science',
  topics: ['python', 'machinelearning', 'statistics'],
  levels: ['intermediate', 'advanced'],
  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
  imageAlt: 'Professional man with laptop',
  bio: 'Built recommendation algorithms at Spotify. Teaches Python for data analysis with real industry datasets. Focus on practical ML applications.',
  rating: 5.0,
  sessions: 487,
  badge: 'ML Specialist',
  availability: 'Next slot: Today 6pm'
},
{
  id: 3,
  name: 'Dr. Priya Sharma',
  title: 'Data Science Lead, Airbnb',
  university: 'CMU — PhD Machine Learning',
  topics: ['statistics', 'machinelearning', 'reporting'],
  levels: ['intermediate', 'advanced'],
  image: "https://images.unsplash.com/photo-1580489944761-15a19d654956",
  imageAlt: 'Professional woman presenting data',
  bio: 'Former professor turned industry leader. Bridges the gap between academic rigor and business impact. Expert in A/B testing and causal inference.',
  rating: 4.8,
  sessions: 229,
  badge: 'Stats Expert',
  availability: 'Next slot: Friday 10am'
},
{
  id: 4,
  name: 'David Park',
  title: 'BI Developer, Netflix',
  university: 'Berkeley — Data Science',
  topics: ['visualization', 'reporting', 'sql'],
  levels: ['beginner', 'intermediate'],
  image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
  imageAlt: 'Professional man in tech workspace',
  bio: 'Creates executive dashboards at Netflix. Masters Tableau and Power BI. Helps learners build portfolio projects that impress hiring managers.',
  rating: 4.9,
  sessions: 156,
  badge: 'Viz Specialist',
  availability: 'Next slot: Monday 11am'
},
{
  id: 5,
  name: 'Elena Rodriguez',
  title: 'Analytics Manager, Uber',
  university: 'Columbia — Applied Mathematics',
  topics: ['reporting', 'statistics', 'sql'],
  levels: ['beginner', 'intermediate', 'advanced'],
  image: "https://images.unsplash.com/photo-1598550874175-4d0ef436c909",
  imageAlt: 'Professional woman in leadership role',
  bio: 'Manages team of 8 analysts at Uber. Focuses on stakeholder communication and translating technical findings to business recommendations.',
  rating: 4.7,
  sessions: 198,
  badge: 'Leadership',
  availability: 'Next slot: Wednesday 3pm'
},
{
  id: 6,
  name: 'James Nakamura',
  title: 'Data Engineer, Snowflake',
  university: 'UW — Information Systems',
  topics: ['sql', 'python', 'machinelearning'],
  levels: ['beginner', 'intermediate'],
  image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7",
  imageAlt: 'Professional man in data center',
  bio: 'Database architecture expert. Makes complex SQL concepts accessible. 95% of his mentees pass technical interviews within 6 weeks.',
  rating: 4.9,
  sessions: 341,
  badge: 'Database Expert',
  availability: 'Next slot: Today 4pm'
}];


function StarRating({ rating }: {rating: number;}) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) =>
      <svg
        key={star}
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill={star <= Math.round(rating) ? '#e85d4c' : 'none'}
        stroke="#e85d4c"
        strokeWidth="2">
        
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      )}
      <span className="text-xs font-bold ml-1" style={{ color: '#e85d4c' }}>{rating.toFixed(1)}</span>
    </div>);

}

export default function TutorProfiles({ quizState }: TutorProfilesProps) {
  const { level, topic, step } = quizState;

  const filtered = ALL_TUTORS.filter((t) => {
    const levelMatch = !level || t.levels.includes(level);
    const topicMatch = !topic || t.topics.includes(topic);
    return levelMatch && topicMatch;
  }).slice(0, 3);

  const displayTutors = filtered.length >= 2 ? filtered : ALL_TUTORS.slice(0, 3);
  const isPersonalized = step >= 3 && (level || topic);

  return (
    <section id="tutors" className="py-24 px-4 sm:px-6 lg:px-10" style={{ background: '#f5f5f4' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 reveal visible">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px w-8" style={{ background: 'rgba(30,27,75,0.12)' }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#e85d4c', letterSpacing: '0.16em' }}>
                {isPersonalized ? 'Recommended Mentors' : 'Our Mentors'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: '#1e1b4b', fontFamily: 'Playfair Display, serif' }}>
              {isPersonalized ?
              `Mentors specializing in ${topic ? topic.charAt(0).toUpperCase() + topic.slice(1) : 'your focus area'}` :
              'Industry experts who love to teach'}
            </h2>
            {isPersonalized &&
            <p className="mt-2 text-sm" style={{ color: '#64748b' }}>
                Personalized based on your assessment — {ALL_TUTORS.length - displayTutors.length} other mentors available
              </p>
            }
          </div>
          <a href="#sessions" className="btn-coral text-sm self-start sm:self-auto whitespace-nowrap">
            Find My Mentor
          </a>
        </div>

        {/* Tutor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayTutors.map((tutor, i) =>
          <div
            key={tutor.id}
            className="tutor-card reveal visible"
            style={{ transitionDelay: `${i * 0.1}s` }}>
            
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <AppImage
                src={tutor.image}
                alt={tutor.imageAlt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105" />
              
                <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to bottom, transparent 50%, rgba(30,27,75,0.6) 100%)' }} />
              
                <div className="absolute bottom-3 left-3">
                  <span className="tag-pill" style={{ background: 'rgba(250,250,249,0.95)', color: '#e85d4c', fontSize: '0.65rem' }}>
                    {tutor.badge}
                  </span>
                </div>
                <div className="absolute top-3 right-3 bg-white/95 rounded-full px-2.5 py-1 flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full" style={{ background: '#312e81' }} />
                  <span className="text-xs font-bold" style={{ color: '#1e1b4b', fontSize: '0.65rem' }}>Available</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="text-lg font-bold" style={{ color: '#1e1b4b' }}>{tutor.name}</h3>
                  <StarRating rating={tutor.rating} />
                </div>
                <p className="text-xs mb-1" style={{ color: '#e85d4c', fontWeight: 600 }}>{tutor.title}</p>
                <p className="text-xs mb-4" style={{ color: '#94a3b8' }}>{tutor.university}</p>
                <p className="text-sm leading-relaxed mb-5" style={{ color: '#64748b' }}>{tutor.bio}</p>

                <div className="field-divider mb-4" />

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs" style={{ color: '#94a3b8' }}>{tutor.sessions} sessions completed</span>
                    <p className="text-xs font-semibold mt-0.5" style={{ color: '#312e81' }}>{tutor.availability}</p>
                  </div>
                  <button className="btn-coral text-xs py-2 px-4">Book Session</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}