import React from 'react';
import { ArrowUp, Linkedin, Mail, ShieldCheck } from 'lucide-react';
import { contactData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer id="main-footer" className="bg-white/90 dark:bg-[#071c31] border-t border-sky-200/80 dark:border-cyan-900/60 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Title */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 font-bold text-sky-950 dark:text-white text-base">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center text-xs font-bold shadow-xs">
                BS
              </div>
              <span>{contactData.name}</span>
            </div>
            <p className="text-xs text-sky-700/80 dark:text-cyan-200/70 mt-1">
              Operations Analyst | AI & Automation Enthusiast
            </p>
          </div>

          {/* Social & Contact links */}
          <div className="flex items-center gap-6 text-xs sm:text-sm font-bold text-sky-800 dark:text-cyan-200">
            <a
              id="footer-linkedin-link"
              href={contactData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-600 dark:hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Linkedin className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>LinkedIn</span>
            </a>

            <a
              id="footer-email-link"
              href={`mailto:${contactData.email}`}
              className="hover:text-cyan-600 dark:hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>Email</span>
            </a>

            <button
              id="footer-back-to-top-btn"
              type="button"
              onClick={scrollToTop}
              className="hover:text-cyan-600 dark:hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            </button>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="mt-8 pt-6 border-t border-sky-100 dark:border-cyan-900/50 text-center text-xs text-sky-600/70 dark:text-cyan-400/60 font-medium">
          <p>© 2026 {contactData.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
