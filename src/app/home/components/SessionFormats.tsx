'use client';

import React, { useState } from 'react';

interface SessionFormatsProps {
  onMatchClick: () => void;
}

const FORMATS = [
  {
    id: 'one-on-one',
    label: 'Private Mentoring',
    duration: '60 or 90 min',
    price: 'From $95/session',
    description: 'Personalized sessions tailored to your specific goals. Your mentor reviews your portfolio or work samples beforehand and arrives with a targeted development plan.',
    bestFor: 'Skill gaps, interview prep, portfolio review',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    id: 'group-review',
    label: 'Cohort Sessions',
    duration: '90 min · 4–6 analysts',
    price: 'From $35/session',
    description: 'Small group sessions organized by skill level. Work through real datasets together with a mentor moderating and providing feedback. Weekly schedule.',
    bestFor: 'Collaborative learning, peer networking, practice problems',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: 'exam-cram',
    label: 'Interview Intensive',
    duration: '3-hour deep dive',
    price: 'From $245/block',
    description: 'Scheduled 2-3 days before your interview. Targeted practice with SQL challenges, case studies, and portfolio presentation. Mock interviews included.',
    bestFor: 'Final interview prep, technical assessment review',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

export default function SessionFormats({ onMatchClick }: SessionFormatsProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [leadEmail, setLeadEmail] = useState('');
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Backend integration point — connect to CRM/email service here
    setSubmitted(true);
  };

  const handleLeadMagnet = (e: React.FormEvent) => {
    e.preventDefault();
    // Backend integration point — connect to email nurture sequence here
    setLeadSubmitted(true);
  };

  return (
    <section id="sessions" className="py-24 px-4 sm:px-6 lg:px-10" style={{ background: '#f5f5f4' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 reveal visible">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8" style={{ background: 'rgba(30,27,75,0.12)' }} />
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#e85d4c', letterSpacing: '0.16em' }}>
              Mentoring Programs
            </span>
            <div className="h-px w-8" style={{ background: 'rgba(30,27,75,0.12)' }} />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4" style={{ color: '#1e1b4b', fontFamily: 'Playfair Display, serif' }}>
            Three ways to accelerate your growth
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: '#64748b' }}>
            Choose the format that fits your schedule. Switch between them anytime.
          </p>
        </div>

        {/* Format Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {FORMATS.map((fmt, i) => (
            <button
              key={fmt.id}
              onClick={() => setSelected(fmt.id)}
              className={`format-card text-left reveal visible reveal-delay-${i + 1}`}
            >
              <div className="flex items-start justify-between mb-5">
              <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ background: selected === fmt.id ? 'rgba(232,93,76,0.1)' : 'rgba(30,27,75,0.05)', color: selected === fmt.id ? '#e85d4c' : '#1e1b4b' }}
                >
                  {fmt.icon}
                </div>
                <div className={`format-check ${selected === fmt.id ? 'selected' : ''}`}>
                  {selected === fmt.id && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-bold mb-1" style={{ color: '#1e1b4b' }}>{fmt.label}</h3>
              <p className="text-xs mb-1" style={{ color: '#e85d4c', fontWeight: 600 }}>{fmt.duration}</p>
              <p className="text-xs mb-4" style={{ color: '#94a3b8' }}>{fmt.price}</p>
              <p className="text-sm leading-relaxed mb-5" style={{ color: '#64748b' }}>{fmt.description}</p>
              <div className="field-divider mb-4" />
              <div className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e85d4c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span className="text-xs font-medium" style={{ color: '#64748b' }}>Best for: {fmt.bestFor}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Lead Capture Form */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Main form */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border reveal visible" style={{ borderColor: 'rgba(30,27,75,0.08)' }}>
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: 'rgba(30,27,75,0.06)' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1e1b4b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3" style={{ color: '#1e1b4b', fontFamily: 'Playfair Display, serif' }}>You&apos;re on the list.</h3>
                <p className="text-sm" style={{ color: '#64748b' }}>
                  We&apos;ll match you with the right mentor within 2 hours and send a calendar link to {email}.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold mb-2" style={{ color: '#1e1b4b', fontFamily: 'Playfair Display, serif' }}>Find Your Mentor</h3>
                <p className="text-sm mb-8" style={{ color: '#64748b' }}>
                  Tell us about your goals. We&apos;ll match you with the perfect mentor.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: '#1e1b4b' }}>Full name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: '#1e1b4b' }}>Email address</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: '#1e1b4b' }}>Current role or goal</label>
                    <input
                      type="text"
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      placeholder="e.g. Transition to data analytics, Senior analyst role, SQL mastery"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-3" style={{ color: '#1e1b4b' }}>Preferred mentoring format</label>
                    <div className="grid grid-cols-3 gap-2">
                      {FORMATS.map((fmt) => (
                        <button
                          key={fmt.id}
                          type="button"
                          onClick={() => setSelected(fmt.id)}
                          className="py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all duration-200"
                          style={{
                            background: selected === fmt.id ? 'rgba(232,93,76,0.08)' : 'white',
                            borderColor: selected === fmt.id ? '#e85d4c' : 'rgba(30,27,75,0.1)',
                            color: selected === fmt.id ? '#e85d4c' : '#64748b',
                          }}
                        >
                          {fmt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button type="submit" className="btn-coral w-full justify-center text-base mt-2">
                    Find My Mentor
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>

                  <p className="text-center text-xs" style={{ color: '#94a3b8' }}>
                    No commitment required. We&apos;ll match you within 2 hours.
                  </p>
                </form>
              </>
            )}
          </div>

          {/* Lead magnet */}
          <div className="lead-magnet-banner p-8 sm:p-10 reveal visible reveal-delay-2" style={{ background: '#1e1b4b', borderRadius: '1.5rem' }}>
            <div className="relative z-10">
              <span className="tag-pill mb-5 inline-block" style={{ background: 'rgba(232,93,76,0.15)', color: '#f07568', fontSize: '0.65rem' }}>
                Free Resource
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3" style={{ color: 'white', fontFamily: 'Playfair Display, serif' }}>
                The Data Analyst Roadmap
              </h3>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>
                A comprehensive 15-page guide mapping every skill you need from beginner to senior analyst. Self-assess your current level and get a personalized learning path.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  'SQL progression: Basic queries to window functions',
                  'Python for analysis: Pandas, NumPy, visualization',
                  'Statistics guide: From descriptive to predictive modeling',
                  'Portfolio projects: 5 real datasets to showcase skills',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e85d4c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-0.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>{item}</span>
                  </div>
                ))}
              </div>

              {leadSubmitted ? (
                <div className="bg-white/10 rounded-2xl p-5 text-center">
                  <p className="font-bold text-white mb-1">Check your inbox.</p>
                  <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                    Your roadmap is on its way.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleLeadMagnet} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="form-input flex-1"
                    style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.12)', color: 'white' }}
                  />
                  <button type="submit" className="btn-coral whitespace-nowrap">
                    Get the Roadmap
                  </button>
                </form>
              )}
              <p className="text-xs mt-3" style={{ color: 'rgba(255,255,255,0.35)' }}>
                Just an email. No spam. Unsubscribe any time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}