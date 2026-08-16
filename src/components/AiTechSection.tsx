import React, { useState } from 'react';
import {
  Brain,
  Terminal,
  Wrench,
  TrendingUp,
  Database,
  Cpu,
  Sparkles,
  ArrowRight,
  Lightbulb,
  CheckCircle2,
} from 'lucide-react';
import { aiDigitalSkills } from '../data/portfolioData';

export const AiTechSection: React.FC = () => {
  const [selectedSkillIndex, setSelectedSkillIndex] = useState<number | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain':
        return <Brain className="w-5 h-5" />;
      case 'Terminal':
        return <Terminal className="w-5 h-5" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5" />;
      case 'Database':
        return <Database className="w-5 h-5" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="ai-digital" className="py-20 bg-sky-100/30 dark:bg-[#071c31]/50 border-t border-b border-sky-200/70 dark:border-cyan-900/50 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
            Technology & Innovation
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-sky-950 dark:text-white tracking-tight">
            AI & Digital Skills
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-sky-900/80 dark:text-cyan-100/80">
            Applying practical prompt engineering and intelligent tooling to streamline daily operational throughput.
          </p>
        </div>

        {/* Highlight Quote Callout */}
        <div className="max-w-3xl mx-auto mb-14 p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-blue-900 via-[#0b2b4d] to-cyan-950 text-white shadow-md border border-cyan-500/30 text-center relative overflow-hidden">
          <div className="flex items-center justify-center gap-2 mb-2 text-cyan-300 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Applied Perspective</span>
          </div>
          <p className="text-base sm:text-lg font-medium text-cyan-50 italic leading-relaxed">
            “Exploring how AI can simplify workflows, improve productivity and create better customer experiences.”
          </p>
        </div>

        {/* 6 Interactive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiDigitalSkills.map((item, index) => {
            const isSelected = selectedSkillIndex === index;

            return (
              <div
                key={item.title}
                onClick={() => setSelectedSkillIndex(isSelected ? null : index)}
                className={`group p-6 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between backdrop-blur-sm ${
                  isSelected
                    ? 'bg-white/95 dark:bg-[#08223e]/95 border-cyan-500 shadow-sm ring-2 ring-cyan-500/30'
                    : 'bg-white/90 dark:bg-[#08223e]/90 border-sky-200/80 dark:border-cyan-900/60 hover:border-cyan-400 dark:hover:border-cyan-600 shadow-xs'
                }`}
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-blue-500/15 to-cyan-400/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center group-hover:scale-105 transition-transform border border-cyan-400/30">
                      {getIcon(item.iconName)}
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-sky-100/70 dark:bg-cyan-950/60 text-sky-900 dark:text-cyan-200 border border-sky-200/50 dark:border-cyan-800/50">
                      {item.tag}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-lg font-bold text-sky-950 dark:text-white tracking-tight mb-1">
                    {item.title}
                  </h3>
                  <div className="text-xs font-bold text-cyan-600 dark:text-cyan-400 mb-3">
                    {item.tagline}
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-sky-900/80 dark:text-cyan-100/80 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                {/* Practical Applications */}
                <div className="pt-4 border-t border-sky-100 dark:border-cyan-900/50">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-2 flex items-center gap-1">
                    <Lightbulb className="w-3 h-3 text-cyan-500" />
                    <span>Practical Applications</span>
                  </div>
                  <ul className="space-y-1.5">
                    {item.practicalApplications.map((app, aIdx) => (
                      <li
                        key={aIdx}
                        className="text-xs text-sky-900/80 dark:text-cyan-100/80 flex items-start gap-1.5"
                      >
                        <span className="text-cyan-600 dark:text-cyan-400 font-bold">•</span>
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
