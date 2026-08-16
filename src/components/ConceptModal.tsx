import React from 'react';
import { X, Sparkles, Workflow, MessageSquare, CheckCircle, Tag, Lightbulb, Target } from 'lucide-react';
import { ProjectConcept } from '../types';

interface ConceptModalProps {
  concept: ProjectConcept | null;
  onClose: () => void;
}

export const ConceptModal: React.FC<ConceptModalProps> = ({ concept, onClose }) => {
  if (!concept) return null;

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
    <div
      id="concept-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-sky-950/80 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="concept-modal-content"
        className="bg-white dark:bg-[#08223e] w-full max-w-2xl rounded-2xl border border-sky-200 dark:border-cyan-900 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 sm:p-7 border-b border-sky-100 dark:border-cyan-900/50 flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-500/15 to-cyan-400/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0 border border-cyan-400/30">
              {getIcon(concept.iconName)}
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-sky-100/70 dark:bg-cyan-950/60 text-sky-900 dark:text-cyan-200 text-xs font-semibold mb-1.5 border border-sky-200/50 dark:border-cyan-800/50">
                {concept.badge}
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-sky-950 dark:text-white tracking-tight">
                {concept.title}
              </h3>
            </div>
          </div>

          <button
            id="close-concept-modal-btn"
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg text-sky-600 hover:text-sky-950 dark:text-cyan-400 dark:hover:text-white hover:bg-sky-100 dark:hover:bg-cyan-950/80 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-7 max-h-[70vh] overflow-y-auto space-y-6">
          {/* Summary */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-2">
              Concept Overview
            </h4>
            <p className="text-sm sm:text-base text-sky-900/90 dark:text-cyan-100/90 leading-relaxed">
              {concept.summary}
            </p>
          </div>

          {/* Problem Statement */}
          <div className="p-4 rounded-xl bg-sky-50/70 dark:bg-[#0b2847]/70 border border-sky-200/70 dark:border-cyan-900/50">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 mb-1.5">
              <Target className="w-3.5 h-3.5" />
              <span>Problem Addressed</span>
            </div>
            <p className="text-xs sm:text-sm text-sky-900/80 dark:text-cyan-100/80 leading-relaxed">
              {concept.problemStatement}
            </p>
          </div>

          {/* Exploration Approach */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-2 flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Exploration & Methodology</span>
            </h4>
            <p className="text-xs sm:text-sm text-sky-900/80 dark:text-cyan-100/80 leading-relaxed">
              {concept.explorationApproach}
            </p>
          </div>

          {/* Key Outcomes / Deliverables */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-3">
              Key Conceptual Outcomes
            </h4>
            <ul className="space-y-2">
              {concept.keyOutcomes.map((outcome, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-sky-900/90 dark:text-cyan-100/90"
                >
                  <CheckCircle className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div className="pt-4 border-t border-sky-100 dark:border-cyan-900/50 flex flex-wrap items-center gap-2">
            <span className="text-xs text-sky-600 dark:text-cyan-400 font-semibold">Keywords:</span>
            {concept.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md bg-sky-100/70 dark:bg-cyan-950/60 text-sky-900 dark:text-cyan-200 text-xs font-semibold border border-sky-200/50 dark:border-cyan-800/50"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 bg-sky-50/50 dark:bg-[#071c31] border-t border-sky-100 dark:border-cyan-900/50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-xs transition-colors cursor-pointer"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
