import React from 'react';
import { FileText, ArrowRight, Sparkles, Send } from 'lucide-react';

interface ResumeCTAProps {
  onOpenResume: () => void;
}

export const ResumeCTA: React.FC<ResumeCTAProps> = ({ onOpenResume }) => {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 text-white p-8 sm:p-12 md:p-14 shadow-xl border border-cyan-400/40 text-center">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-80 h-80 bg-blue-300/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-200 mb-4">
              Career Opportunities
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-4 leading-tight">
              Let's Build Better Experiences Through Technology & Operations
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-cyan-50 leading-relaxed mb-8 max-w-2xl mx-auto">
              Interested in opportunities involving operations, customer experience, AI tools, and process improvement?
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <button
                id="cta-download-resume-btn"
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold bg-white text-sky-950 hover:bg-cyan-50 shadow-md transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-cyan-600" />
                <span>Download Resume</span>
              </button>

              <button
                id="cta-get-in-touch-btn"
                type="button"
                onClick={scrollToContact}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold bg-sky-950/80 hover:bg-sky-950 text-white shadow-md border border-cyan-400/40 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4 text-cyan-400" />
                <span>Get In Touch</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
