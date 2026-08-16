import React from 'react';
import {
  GraduationCap,
  Award,
  Languages as LanguagesIcon,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { educationList, languages, certifications } from '../data/portfolioData';

export const EducationCertifications: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-sky-100/30 dark:bg-[#071c31]/50 border-t border-b border-sky-200/70 dark:border-cyan-900/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
            Credentials & Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-sky-950 dark:text-white tracking-tight">
            Education & Certifications
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-sky-900/80 dark:text-cyan-100/80">
            Academic foundations, specialized workshops, and multilingual capabilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Education Timeline (Col 7) */}
          <div className="lg:col-span-7 bg-white/90 dark:bg-[#08223e]/90 rounded-2xl border border-sky-200/80 dark:border-cyan-900/60 p-6 sm:p-8 shadow-xs backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-sky-100 dark:border-cyan-900/50">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500/15 to-cyan-400/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold border border-cyan-400/30">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-sky-950 dark:text-white">
                  Academic Background
                </h3>
                <p className="text-xs text-sky-700/80 dark:text-cyan-200/70">
                  Institutional qualifications
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {educationList.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-sky-50/70 dark:bg-[#0b2847]/70 border border-sky-200/70 dark:border-cyan-900/50"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400">
                      {edu.degree}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-sky-700/80 dark:text-cyan-200/80">
                      <Calendar className="w-3 h-3 text-cyan-500" />
                      {edu.period}
                    </span>
                  </div>

                  <h4 className="text-sm sm:text-base font-bold text-sky-950 dark:text-white mb-1">
                    {edu.institution}
                  </h4>

                  {edu.location && (
                    <div className="inline-flex items-center gap-1 text-xs text-sky-700/80 dark:text-cyan-200/80">
                      <MapPin className="w-3 h-3 text-cyan-500" />
                      {edu.location}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Certifications + Languages (Col 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Certifications Card */}
            <div className="bg-white/90 dark:bg-[#08223e]/90 rounded-2xl border border-sky-200/80 dark:border-cyan-900/60 p-6 sm:p-7 shadow-xs backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-5 pb-3 border-b border-sky-100 dark:border-cyan-900/50">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500/15 to-cyan-400/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold border border-cyan-400/30">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-sky-950 dark:text-white">
                    Certifications & Workshops
                  </h3>
                  <p className="text-xs text-sky-700/80 dark:text-cyan-200/70">
                    Professional development
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {certifications.map((cert, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-sky-50/70 dark:bg-[#0b2847]/70 border border-sky-200/70 dark:border-cyan-900/50 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-2 h-2 rounded-full bg-cyan-500" />
                      <span className="text-sm font-bold text-sky-950 dark:text-white">
                        {cert.title}
                      </span>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-sky-100/70 dark:bg-cyan-950/60 text-sky-900 dark:text-cyan-200 border border-sky-200/50 dark:border-cyan-800/50">
                      {cert.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages Card */}
            <div className="bg-white/90 dark:bg-[#08223e]/90 rounded-2xl border border-sky-200/80 dark:border-cyan-900/60 p-6 sm:p-7 shadow-xs backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-5 pb-3 border-b border-sky-100 dark:border-cyan-900/50">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500/15 to-cyan-400/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold border border-cyan-400/30">
                  <LanguagesIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-sky-950 dark:text-white">
                    Languages
                  </h3>
                  <p className="text-xs text-sky-700/80 dark:text-cyan-200/70">
                    Multilingual communication
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {languages.map((lang) => (
                  <div
                    key={lang}
                    className="p-3 rounded-xl bg-sky-50/70 dark:bg-[#0b2847]/70 border border-sky-200/70 dark:border-cyan-900/50 text-center"
                  >
                    <div className="text-sm font-bold text-sky-950 dark:text-white">
                      {lang}
                    </div>
                    <div className="text-[11px] font-bold text-cyan-600 dark:text-cyan-400 mt-0.5">
                      Fluent
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
