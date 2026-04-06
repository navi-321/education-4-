'use client';

import React, { useState, useEffect, useCallback } from 'react';

export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced' | null;
export type SkillArea =
  | 'sql' | 'python' | 'visualization' | 'statistics' | 'machinelearning' | 'reporting'
  | null;

export interface QuizState {
  level: ExperienceLevel;
  topic: SkillArea;
  confidence: number;
  step: number;
}

interface QuizEngineProps {
  onStateChange: (state: QuizState) => void;
  onComplete: () => void;
}

const LEVELS = [
  {
    id: 'beginner' as ExperienceLevel,
    label: 'Getting Started',
    sublabel: 'New to data analytics',
    icon: '🌱',
    description: 'Excel basics, intro to SQL, understanding dashboards',
  },
  {
    id: 'intermediate' as ExperienceLevel,
    label: 'Building Skills',
    sublabel: 'Some experience, seeking growth',
    icon: '�',
    description: 'Advanced SQL, Python, data visualization tools',
  },
  {
    id: 'advanced' as ExperienceLevel,
    label: 'Leveling Up',
    sublabel: 'Experienced, targeting senior roles',
    icon: '�',
    description: 'ML, advanced analytics, leadership, portfolio building',
  },
];

const TOPICS = [
  {
    id: 'sql' as SkillArea,
    label: 'SQL & Databases',
    sublabel: 'Queries, joins, optimization',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 3 4 5 9 5s9-2 9-5V5" />
        <path d="M3 12c0 3 4 5 9 5s9-2 9-5" />
      </svg>
    ),
  },
  {
    id: 'python' as SkillArea,
    label: 'Python',
    sublabel: 'Pandas, NumPy, scripting',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2c-3 0-5 1-5 3v3h7v2H4v7c0 4 3 6 8 6s8-2 8-6V5c0-2-2-3-5-3z" />
        <path d="M12 22c3 0 5-1 5-3v-3h-7v-2h10v-7c0-4-3-6-8-6s-8 2-8 6v12c0 2 2 3 5 3z" />
      </svg>
    ),
  },
  {
    id: 'visualization' as SkillArea,
    label: 'Visualization',
    sublabel: 'Tableau, Power BI, storytelling',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="M18 17V9" />
        <path d="M13 17V5" />
        <path d="M8 17v-3" />
      </svg>
    ),
  },
  {
    id: 'statistics' as SkillArea,
    label: 'Statistics',
    sublabel: 'Hypothesis testing, distributions',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 20V10" />
        <path d="M12 20V4" />
        <path d="M6 20v-6" />
        <circle cx="12" cy="4" r="2" />
        <circle cx="18" cy="10" r="2" />
        <circle cx="6" cy="14" r="2" />
      </svg>
    ),
  },
  {
    id: 'machinelearning' as SkillArea,
    label: 'Machine Learning',
    sublabel: 'Modeling, scikit-learn, MLops',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    id: 'reporting' as SkillArea,
    label: 'Reporting',
    sublabel: 'Dashboards, stakeholder comms',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
];

const CONFIDENCE_LABELS = [
  'Just starting out',
  'Need significant help',
  'Getting the basics',
  'Comfortable with most topics',
  'Ready for advanced work',
];

export default function QuizEngine({ onStateChange, onComplete }: QuizEngineProps) {
  const [step, setStep] = useState(1);
  const [level, setLevel] = useState<ExperienceLevel>(null);
  const [topic, setTopic] = useState<SkillArea>(null);
  const [confidence, setConfidence] = useState(2);

  const updateSliderBg = useCallback((value: number) => {
    const pct = ((value - 1) / 4) * 100;
    const sliders = document.querySelectorAll<HTMLInputElement>('.confidence-slider');
    sliders.forEach((s) => s.style.setProperty('--slider-pct', `${pct}%`));
  }, []);

  useEffect(() => {
    updateSliderBg(confidence);
  }, [confidence, updateSliderBg]);

  useEffect(() => {
    onStateChange({ level, topic, confidence, step });
  }, [level, topic, confidence, step, onStateChange]);

  const progressPct = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <section id="quiz" className="quiz-section py-24 px-4 sm:px-6 lg:px-10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14 reveal visible">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10" style={{ background: 'rgba(30,27,75,0.12)' }} />
            <span
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: '#e85d4c', letterSpacing: '0.16em' }}
            >
              3-Step Assessment
            </span>
            <div className="h-px w-10" style={{ background: 'rgba(30,27,75,0.12)' }} />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight" style={{ color: '#1e1b4b', fontFamily: 'Playfair Display, serif' }}>
            Discover where to focus
          </h2>
          <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: '#64748b' }}>
            Three quick questions. Your path forward reveals itself based on your answers.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-3">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`step-indicator ${step === s ? 'active' : step > s ? 'done' : ''}`}>
                  {step > s ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : s}
                </div>
                <span className="text-xs font-medium hidden sm:block" style={{ color: step >= s ? '#1e1b4b' : '#94a3b8' }}>
                  {s === 1 ? 'Experience' : s === 2 ? 'Focus Area' : 'Confidence'}
                </span>
              </div>
            ))}
          </div>
          <div className="quiz-progress-bar" style={{ background: 'rgba(30,27,75,0.08)' }}>
            <div className="quiz-progress-fill" style={{ width: `${progressPct}%`, background: '#e85d4c' }} />
          </div>
        </div>

        {/* Step 1: Experience Level */}
        {step === 1 && (
          <div className="reveal visible">
            <h3 className="text-xl font-bold mb-6" style={{ color: '#1e1b4b', fontFamily: 'Playfair Display, serif' }}>
              Where are you in your analytics journey?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {LEVELS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => {
                    setLevel(l.id);
                    setTimeout(() => setStep(2), 280);
                  }}
                  className={`level-card text-left ${level === l.id ? 'selected' : ''}`}
                >
                  <div className="text-3xl mb-3">{l.icon}</div>
                  <div className="font-bold text-base mb-1" style={{ color: '#1e1b4b' }}>{l.label}</div>
                  <div className="text-xs mb-3" style={{ color: '#64748b' }}>{l.sublabel}</div>
                  <div className="text-xs" style={{ color: '#94a3b8' }}>{l.description}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Topic Selection */}
        {step === 2 && (
          <div className="reveal visible">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold" style={{ color: '#1e1b4b', fontFamily: 'Playfair Display, serif' }}>
                What area needs the most attention?
              </h3>
              <button
                onClick={() => setStep(1)}
                className="text-xs font-medium flex items-center gap-1 transition-opacity hover:opacity-100"
                style={{ color: '#94a3b8' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
                Back
              </button>
            </div>
            <div className="spoke-grid">
              {TOPICS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTopic(t.id);
                    setTimeout(() => setStep(3), 280);
                  }}
                  className={`spoke-node ${topic === t.id ? 'selected' : ''}`}
                >
                  <div className="spoke-icon-bg">{t.icon}</div>
                  <div className="font-bold text-xs mt-1" style={{ color: '#1e1b4b', lineHeight: 1.3 }}>{t.label}</div>
                  <div className="text-[10px] leading-tight" style={{ color: '#94a3b8' }}>{t.sublabel}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Confidence Slider */}
        {step === 3 && (
          <div className="reveal visible">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold" style={{ color: '#1e1b4b', fontFamily: 'Playfair Display, serif' }}>
                How would you rate your confidence?
              </h3>
              <button
                onClick={() => setStep(2)}
                className="text-xs font-medium flex items-center gap-1 transition-opacity hover:opacity-100"
                style={{ color: '#94a3b8' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
                Back
              </button>
            </div>

            <div className="bg-white rounded-3xl p-8 sm:p-10 border" style={{ borderColor: 'rgba(30,27,75,0.08)' }}>
              {/* Selection summary */}
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="tag-pill">
                  {LEVELS.find((l) => l.id === level)?.label}
                </span>
                <span className="tag-pill coral">
                  {TOPICS.find((t) => t.id === topic)?.label}
                </span>
              </div>

              <div className="mb-8">
                <div className="flex justify-between mb-3">
                  <span className="text-sm" style={{ color: '#64748b' }}>Current confidence level:</span>
                  <span className="font-bold text-sm" style={{ color: '#e85d4c' }}>
                    {CONFIDENCE_LABELS[confidence - 1]}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={confidence}
                  onChange={(e) => setConfidence(Number(e.target.value))}
                  className="confidence-slider"
                  aria-label="Confidence level"
                />
                <div className="flex justify-between mt-2">
                  <span className="text-xs" style={{ color: '#94a3b8' }}>Beginner</span>
                  <span className="text-xs" style={{ color: '#94a3b8' }}>Expert</span>
                </div>
              </div>

              <button
                onClick={onComplete}
                className="btn-coral w-full justify-center text-base"
              >
                See my matches
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}