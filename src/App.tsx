/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { AiTechSection } from './components/AiTechSection';
import { Projects } from './components/Projects';
import { EducationCertifications } from './components/EducationCertifications';
import { ResumeCTA } from './components/ResumeCTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        return savedTheme === 'dark';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [isResumeModalOpen, setIsResumeModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-cyan-50/60 to-blue-50/80 dark:from-[#051626] dark:via-[#09223b] dark:to-[#041c30] text-sky-950 dark:text-cyan-50 transition-colors duration-300 font-sans relative overflow-x-hidden">
      {/* Dynamic Ambient Blue & Cyan Background Lighting */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[650px] h-[650px] bg-cyan-400/15 dark:bg-cyan-500/10 rounded-full blur-3xl animate-pulse-subtle" />
        <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] bg-blue-500/15 dark:bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-1/4 w-[550px] h-[550px] bg-cyan-300/15 dark:bg-cyan-600/10 rounded-full blur-3xl animate-pulse-subtle" />
      </div>

      {/* Navigation Bar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenResume={() => setIsResumeModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main id="main-content" className="relative z-10">
        <Hero onOpenResume={() => setIsResumeModalOpen(true)} />
        <About />
        <Experience />
        <Skills />
        <AiTechSection />
        <Projects />
        <EducationCertifications />
        <ResumeCTA onOpenResume={() => setIsResumeModalOpen(true)} />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Resume View & Print Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  );
}
