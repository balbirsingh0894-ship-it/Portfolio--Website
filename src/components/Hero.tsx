import React from 'react';
import { ArrowDown, Briefcase, Mail, ShieldCheck, Sparkles, ChevronRight, Activity } from 'lucide-react';
import { contactData } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Dynamic Background Atmosphere */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-blue-500/10 to-cyan-400/15 dark:from-blue-600/20 dark:to-cyan-400/20 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
          style={{
            backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 dark:bg-[#0b2644]/90 border border-sky-200 dark:border-cyan-800/60 shadow-2xs mb-6">
          <span className="text-[10px] uppercase font-bold text-sky-600 dark:text-cyan-400 tracking-wider">
            Availability
          </span>
          <span className="w-1 h-1 rounded-full bg-sky-300 dark:bg-cyan-700" />
          <div className="flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <span className="w-2 h-2 bg-emerald-500 rounded-full mr-1.5 animate-pulse" />
            Open to Opportunities
          </div>
        </div>

        {/* Person Name Eyebrow */}
        <div className="text-xs font-bold tracking-widest uppercase text-cyan-600 dark:text-cyan-400 mb-3">
          Balbir Singh • Operations Analyst
        </div>

        {/* Headline */}
        <h1
          id="hero-headline"
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-sky-950 dark:text-white leading-[1.12] mb-6"
        >
          Operations Analyst |{' '}
          <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-sky-500 dark:from-cyan-400 dark:via-sky-300 dark:to-blue-400 bg-clip-text text-transparent">
            AI & Automation
          </span>{' '}
          Enthusiast
        </h1>

        {/* Supporting text */}
        <p
          id="hero-supporting-text"
          className="max-w-2xl mx-auto text-base sm:text-lg text-sky-900/80 dark:text-cyan-100/80 leading-relaxed mb-9"
        >
          Driving accuracy, efficiency, and better customer experiences through operations,
          data management, and emerging AI technologies.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-14">
          <button
            id="hero-view-experience-btn"
            type="button"
            onClick={() => scrollToSection('experience')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-bold bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-xs transition-all cursor-pointer"
          >
            <Briefcase className="w-4 h-4" />
            <span>View My Experience</span>
          </button>

          <button
            id="hero-contact-me-btn"
            type="button"
            onClick={() => scrollToSection('contact')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-white/90 dark:bg-[#0b2644]/90 hover:bg-sky-50 dark:hover:bg-[#103358] text-sky-900 dark:text-cyan-100 border border-sky-200 dark:border-cyan-800/60 shadow-2xs transition-colors cursor-pointer"
          >
            <Mail className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>Contact Me</span>
          </button>
        </div>

        {/* Key Domain Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto pt-6 border-t border-sky-200/80 dark:border-cyan-900/50 text-left">
          <div className="p-4 rounded-xl bg-white/80 dark:bg-[#08223e]/80 border border-sky-200/80 dark:border-cyan-900/50 shadow-2xs">
            <div className="text-[10px] font-bold text-sky-600/80 dark:text-cyan-400/80 uppercase tracking-widest mb-1">
              Core Industry
            </div>
            <div className="text-xs font-bold text-sky-950 dark:text-cyan-100">
              U.S. Life Insurance
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/80 dark:bg-[#08223e]/80 border border-sky-200/80 dark:border-cyan-900/50 shadow-2xs">
            <div className="text-[10px] font-bold text-sky-600/80 dark:text-cyan-400/80 uppercase tracking-widest mb-1">
              Operational Focus
            </div>
            <div className="text-xs font-bold text-sky-950 dark:text-cyan-100">
              SLA & TAT Governance
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/80 dark:bg-[#08223e]/80 border border-sky-200/80 dark:border-cyan-900/50 shadow-2xs">
            <div className="text-[10px] font-bold text-sky-600/80 dark:text-cyan-400/80 uppercase tracking-widest mb-1">
              Customer Support
            </div>
            <div className="text-xs font-bold text-sky-950 dark:text-cyan-100">
              U.S. Telecom & Chat
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/80 dark:bg-[#08223e]/80 border border-sky-200/80 dark:border-cyan-900/50 shadow-2xs">
            <div className="text-[10px] font-bold text-sky-600/80 dark:text-cyan-400/80 uppercase tracking-widest mb-1">
              Emerging Stack
            </div>
            <div className="text-xs font-bold text-sky-950 dark:text-cyan-100">
              Prompt & AI Tooling
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex flex-col items-center justify-center">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            aria-label="Scroll to About section"
            className="group flex flex-col items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors cursor-pointer"
          >
            <span>Explore Portfolio</span>
            <div className="w-7 h-7 rounded-full border border-sky-300 dark:border-cyan-700 flex items-center justify-center group-hover:border-cyan-500 transition-colors">
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
