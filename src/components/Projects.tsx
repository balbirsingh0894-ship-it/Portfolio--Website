import React, { useState } from 'react';
import { Sparkles, Workflow, MessageSquare, ArrowUpRight, Compass } from 'lucide-react';
import { projectConcepts } from '../data/portfolioData';
import { ProjectConcept } from '../types';
import { ConceptModal } from './ConceptModal';

export const Projects: React.FC = () => {
  const [selectedConcept, setSelectedConcept] = useState<ProjectConcept | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      case 'Workflow':
        return <Workflow className="w-6 h-6" />;
      case 'MessageSquare':
        return <MessageSquare className="w-6 h-6" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
            Exploration & Concepts
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-sky-950 dark:text-white tracking-tight">
            Projects & Conceptual Case Studies
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-sky-900/80 dark:text-cyan-100/80">
            Applied problem-solving frameworks focused on operational productivity, process design, and customer support enhancements.
          </p>
        </div>

        {/* 3 Project / Concept Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projectConcepts.map((concept) => (
            <div
              key={concept.id}
              className="group bg-white/90 dark:bg-[#08223e]/90 rounded-2xl border border-sky-200/80 dark:border-cyan-900/60 p-7 shadow-xs hover:shadow-md hover:border-cyan-400 dark:hover:border-cyan-500 transition-all duration-200 flex flex-col justify-between backdrop-blur-sm"
            >
              <div>
                {/* Top Badge & Icon */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-500/15 to-cyan-400/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center group-hover:scale-105 transition-transform border border-cyan-400/30">
                    {getIcon(concept.iconName)}
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-sky-100/70 dark:bg-cyan-950/60 text-sky-900 dark:text-cyan-200 border border-sky-200/50 dark:border-cyan-800/50">
                    {concept.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-sky-950 dark:text-white tracking-tight mb-2.5 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {concept.title}
                </h3>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-sky-900/80 dark:text-cyan-100/80 leading-relaxed mb-6">
                  {concept.summary}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {concept.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md bg-sky-100/70 dark:bg-cyan-950/60 text-sky-900 dark:text-cyan-200 text-xs font-semibold border border-sky-200/50 dark:border-cyan-800/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* View Concept Button */}
              <button
                id={`view-concept-${concept.id}-btn`}
                type="button"
                onClick={() => setSelectedConcept(concept)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-sky-100/80 hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-600 hover:text-white dark:bg-cyan-950/80 dark:hover:bg-cyan-600 text-sky-900 dark:text-cyan-200 dark:hover:text-white border border-sky-200/70 dark:border-cyan-800/60 transition-all cursor-pointer"
              >
                <span>View Concept</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Dialog */}
      <ConceptModal concept={selectedConcept} onClose={() => setSelectedConcept(null)} />
    </section>
  );
};
