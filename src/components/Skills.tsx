import React, { useState } from 'react';
import {
  ShieldCheck,
  Sparkles,
  Headphones,
  Award,
  Check,
  Zap,
  BookOpen,
  Compass,
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(0);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Headphones':
        return <Headphones className="w-5 h-5" />;
      case 'Award':
        return <Award className="w-5 h-5" />;
      default:
        return <Check className="w-5 h-5" />;
    }
  };

  const getLevelBadgeColor = (level: string) => {
    switch (level) {
      case 'Core Strength':
        return 'bg-blue-100/80 dark:bg-blue-950/70 text-blue-800 dark:text-cyan-300 border-blue-300 dark:border-cyan-700/60';
      case 'Professional Experience':
        return 'bg-cyan-100/80 dark:bg-cyan-950/70 text-cyan-800 dark:text-cyan-200 border-cyan-300 dark:border-cyan-700/60';
      case 'Applied Knowledge':
        return 'bg-sky-100/80 dark:bg-sky-950/70 text-sky-800 dark:text-sky-200 border-sky-300 dark:border-sky-700/60';
      case 'Continuous Exploration':
        return 'bg-teal-100/80 dark:bg-teal-950/70 text-teal-800 dark:text-teal-200 border-teal-300 dark:border-teal-700/60';
      default:
        return 'bg-sky-100/60 dark:bg-[#0b2847] text-sky-900 dark:text-cyan-200 border-sky-200 dark:border-cyan-800/60';
    }
  };

  return (
    <section id="skills" className="py-20 bg-sky-100/30 dark:bg-[#071c31]/50 relative border-t border-b border-sky-200/70 dark:border-cyan-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
            Competency Matrix
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-sky-950 dark:text-white tracking-tight">
            Skills & Core Capabilities
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-sky-900/80 dark:text-cyan-100/80">
            Domain-specific competencies categorized by practical application and professional experience.
          </p>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {skillCategories.map((cat, idx) => {
            const isActive = activeCategoryIndex === idx;
            return (
              <button
                key={cat.title}
                type="button"
                onClick={() => setActiveCategoryIndex(idx)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-xs'
                    : 'bg-white/80 dark:bg-[#08223e]/80 text-sky-900 dark:text-cyan-200 border border-sky-200 dark:border-cyan-900/60 hover:bg-sky-50 dark:hover:bg-[#0d3156]'
                }`}
              >
                {getIcon(cat.iconName)}
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Display */}
        <div className="bg-white/90 dark:bg-[#08223e]/90 rounded-2xl border border-sky-200/80 dark:border-cyan-900/60 p-6 sm:p-8 shadow-xs backdrop-blur-sm">
          {/* Header of Active Category */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-sky-100 dark:border-cyan-900/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500/15 to-cyan-400/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold border border-cyan-400/30">
                {getIcon(skillCategories[activeCategoryIndex].iconName)}
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-sky-950 dark:text-white">
                  {skillCategories[activeCategoryIndex].title}
                </h3>
                <p className="text-xs sm:text-sm text-sky-700/80 dark:text-cyan-200/70">
                  {skillCategories[activeCategoryIndex].description}
                </p>
              </div>
            </div>

            <div className="text-xs font-bold text-cyan-600 dark:text-cyan-400">
              {skillCategories[activeCategoryIndex].skills.length} Specialized Competencies
            </div>
          </div>

          {/* Grid of skills within active category */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skillCategories[activeCategoryIndex].skills.map((skill, sIdx) => (
              <div
                key={sIdx}
                className="p-4 sm:p-5 rounded-xl bg-sky-50/70 dark:bg-[#0b2847]/70 border border-sky-200/70 dark:border-cyan-900/50 hover:border-cyan-400 dark:hover:border-cyan-500 transition-colors"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="text-sm sm:text-base font-bold text-sky-950 dark:text-white">
                    {skill.name}
                  </h4>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border shrink-0 ${getLevelBadgeColor(
                      skill.level
                    )}`}
                  >
                    {skill.level}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-sky-900/80 dark:text-cyan-100/80 leading-relaxed">
                  {skill.focus}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* All Primary Skills Overview Bar */}
        <div className="mt-12 p-6 rounded-2xl bg-white/90 dark:bg-[#08223e]/90 border border-sky-200/80 dark:border-cyan-900/60 shadow-xs backdrop-blur-sm">
          <h4 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-4">
            Core Competencies Roster
          </h4>
          <div className="flex flex-wrap gap-2">
            {[
              'AI Tools',
              'Prompt Engineering',
              'Data Management',
              'SLA/TAT Management',
              'US Life Insurance Ops',
              'Customer Service',
              'Regulatory Compliance',
              'Telecom Customer Support',
              'Technical Troubleshooting',
              'Hospitality Operations',
            ].map((skill, i) => (
              <span
                key={i}
                className="px-3 py-1.5 bg-sky-100/70 dark:bg-cyan-950/60 text-sky-900 dark:text-cyan-200 text-xs font-semibold rounded-lg hover:bg-cyan-500/20 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors border border-sky-200/60 dark:border-cyan-800/60"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
