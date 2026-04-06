import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t py-10 px-4 sm:px-6 lg:px-10" style={{ borderColor: 'rgba(30,27,75,0.08)', backgroundColor: '#fafaf9' }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <AppLogo text="DataMentor" iconName="ChartBarIcon" size={28} />

        <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
          {['How It Works', 'Mentors', 'Programs', 'Success Stories', 'Privacy', 'Terms']?.map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: '#64748b' }}
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {[
            { label: 'Twitter', icon: 'M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z' },
            { label: 'LinkedIn', icon: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z' },
            { label: 'Instagram', icon: 'M21 2H3C2.4 2 2 2.4 2 3v18c0 .6.4 1 1 1h18c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1zM12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm6.5-11a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z' },
          ]?.map((social) => (
            <a
              key={social?.label}
              href="#"
              aria-label={social?.label}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{ background: 'rgba(30,27,75,0.06)', color: '#64748b' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={social?.icon} />
              </svg>
            </a>
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-6 text-center">
        <p className="text-xs" style={{ color: '#94a3b8' }}>
          © 2026 DataMentor. All rights reserved.
        </p>
      </div>
    </footer>
  );
}