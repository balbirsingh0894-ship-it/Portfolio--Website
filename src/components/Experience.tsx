import React, { useState } from 'react';
import {
  Briefcase,
  Calendar,
  MapPin,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  Building2,
  Filter,
  Layers,
  Sparkles,
} from 'lucide-react';
import { experiences } from '../data/portfolioData';

export const Experience: React.FC = () => {
  // Default first 3 expanded
  const [expandedIds, setExpandedIds] = useState<string[]>(['dxc', 'concentrix', 'amazon']);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAll = () => {
    setExpandedIds(experiences.map((e) => e.id));
  };

  const collapseAll = () => {
    setExpandedIds([]);
  };

  const categories = ['All', 'Operations & Insurance', 'Customer Support & Telecom', 'Hospitality & Services'];

  const filteredExperiences =
    selectedCategory === 'All'
      ? experiences
      : experiences.filter((exp) => exp.category === selectedCategory);

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
            Career Journey
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-sky-950 dark:text-white tracking-tight">
            Work Experience Timeline
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-sky-900/80 dark:text-cyan-100/80">
            Verified professional trajectory spanning insurance operations, telecom support, and hospitality.
          </p>
        </div>

        {/* Filter & Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-4 border-b border-sky-200/80 dark:border-cyan-900/50">
          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-xs'
                    : 'bg-white/80 dark:bg-[#08223e]/80 text-sky-900 dark:text-cyan-200 border border-sky-200 dark:border-cyan-900/60 hover:bg-sky-50 dark:hover:bg-[#0d3156]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Quick toggle expand/collapse */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={expandAll}
              className="text-xs font-bold text-sky-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors cursor-pointer"
            >
              Expand All
            </button>
            <span className="text-sky-300 dark:text-cyan-800">•</span>
            <button
              type="button"
              onClick={collapseAll}
              className="text-xs font-bold text-sky-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors cursor-pointer"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Interactive Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-sky-300/70 dark:border-cyan-800/60 space-y-8">
          {filteredExperiences.map((exp, index) => {
            const isExpanded = expandedIds.includes(exp.id);
            const isLatest = index === 0 && selectedCategory === 'All';

            return (
              <div key={exp.id} id={`exp-${exp.id}`} className="relative group">
                {/* Timeline node icon */}
                <div
                  className={`absolute -left-[31px] sm:-left-[39px] top-2 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 ${
                    isLatest
                      ? 'bg-gradient-to-tr from-blue-600 to-cyan-500 text-white ring-4 ring-cyan-100 dark:ring-cyan-950/80 shadow-xs'
                      : 'bg-white dark:bg-[#0b2644] border-2 border-sky-300 dark:border-cyan-700 text-sky-600 group-hover:border-cyan-400'
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      isLatest ? 'bg-white' : 'bg-sky-400 dark:bg-cyan-500 group-hover:bg-cyan-400'
                    }`}
                  />
                </div>

                {/* Experience Card */}
                <div
                  className={`rounded-2xl border transition-all duration-200 backdrop-blur-sm ${
                    isExpanded
                      ? 'bg-white/95 dark:bg-[#08223e]/95 border-sky-200/90 dark:border-cyan-800/70 shadow-sm'
                      : 'bg-white/80 dark:bg-[#08223e]/70 border-sky-200/70 dark:border-cyan-900/50 hover:border-cyan-400 dark:hover:border-cyan-700'
                  }`}
                >
                  {/* Clickable Card Header */}
                  <button
                    type="button"
                    onClick={() => toggleExpand(exp.id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-sky-100/80 dark:bg-cyan-950/60 text-sky-900 dark:text-cyan-300 border border-sky-200/60 dark:border-cyan-800/60">
                          {exp.category}
                        </span>
                        {isLatest && (
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-gradient-to-r from-blue-500/15 to-cyan-500/20 text-cyan-700 dark:text-cyan-300 border border-cyan-400/40">
                            Current / Latest
                          </span>
                        )}
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-sky-950 dark:text-white tracking-tight">
                        {exp.role}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs sm:text-sm text-sky-800/80 dark:text-cyan-200/80 font-medium">
                        <span className="flex items-center gap-1.5 font-bold text-cyan-600 dark:text-cyan-400">
                          <Building2 className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                          {exp.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-sky-500 dark:text-cyan-500" />
                          {exp.period}
                        </span>
                        {exp.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-sky-500 dark:text-cyan-500" />
                            {exp.location}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                      <span className="text-xs font-semibold text-sky-600 dark:text-cyan-400 hidden sm:inline">
                        {isExpanded ? 'Hide Details' : 'View Details'}
                      </span>
                      <div className="w-7 h-7 rounded-lg bg-sky-100/80 dark:bg-cyan-950/60 flex items-center justify-center text-sky-700 dark:text-cyan-300 group-hover:bg-cyan-500/20 group-hover:text-cyan-600 transition-colors">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </div>
                  </button>

                  {/* Expandable Content Details */}
                  {isExpanded && (
                    <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-2 border-t border-sky-100 dark:border-cyan-900/50 animate-in fade-in duration-200">
                      {/* Responsibilities list if available */}
                      {exp.responsibilities && exp.responsibilities.length > 0 && (
                        <div className="mb-4">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-2.5">
                            Key Responsibilities & Deliverables
                          </h4>
                          <ul className="space-y-2">
                            {exp.responsibilities.map((resp, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-sky-900/80 dark:text-cyan-100/80 leading-relaxed"
                              >
                                <CheckCircle className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Highlighted Skills & Competencies Tags */}
                      {exp.skillsHighlighted && exp.skillsHighlighted.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-sky-100 dark:border-cyan-900/40">
                          <h4 className="text-[10px] font-bold uppercase tracking-widest text-sky-600 dark:text-cyan-400 mb-2">
                            Associated Competencies
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {exp.skillsHighlighted.map((skill, sIdx) => (
                              <span
                                key={sIdx}
                                className="px-2.5 py-1 rounded-lg bg-sky-100/70 dark:bg-cyan-950/60 text-sky-900 dark:text-cyan-200 text-xs font-semibold border border-sky-200/50 dark:border-cyan-800/50"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
