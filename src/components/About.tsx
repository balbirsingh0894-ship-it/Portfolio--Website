import React from 'react';
import { Layers, Sparkles, Headphones, CheckCircle2, ShieldCheck, FileCheck, ArrowUpRight } from 'lucide-react';
import { aboutHighlights, contactData } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-sky-100/30 dark:bg-[#071c31]/50 relative border-t border-b border-sky-200/70 dark:border-cyan-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
            Professional Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-sky-950 dark:text-white tracking-tight">
            About Balbir Singh
          </h2>
        </div>

        {/* Narrative & Focus */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-16">
          {/* Main Professional Bio */}
          <div className="lg:col-span-7 bg-white/90 dark:bg-[#08223e]/90 p-8 sm:p-9 rounded-2xl border border-sky-200/80 dark:border-cyan-900/60 shadow-xs relative backdrop-blur-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-sky-950 dark:text-white tracking-tight mb-4 leading-snug">
              Operations professional with a focus on compliance, precision, and emerging technology.
            </h3>

            <div className="space-y-4 text-sky-900/80 dark:text-cyan-100/80 text-sm sm:text-base leading-relaxed">
              <p>
                I am an Operations Analyst with extensive hands-on experience in <strong>U.S. Life Insurance backend operations</strong>, 
                high-volume <strong>customer service</strong>, <strong>U.S. Telecom support</strong>, and foundational <strong>hospitality experience</strong>.
              </p>
              <p>
                Throughout my career at organizations including DXC Technology, Concentrix, and Amazon Development Center, 
                my work has centered on maintaining meticulous <strong>data management</strong>, adhering strictly to <strong>regulatory compliance</strong>, 
                and delivering process accuracy under rigorous SLA and TAT standards.
              </p>
              <p>
                I hold a keen active interest in <strong>Artificial Intelligence</strong>, <strong>Prompt Engineering</strong>, and 
                modern <strong>AI tools</strong>—continuously exploring how intelligent automation concepts can streamline 
                repetitive operational tasks and optimize overall <strong>workflow efficiency</strong>.
              </p>
            </div>

            {/* Quick Badges */}
            <div className="mt-8 pt-6 border-t border-sky-100 dark:border-cyan-900/50 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-100/70 dark:bg-cyan-950/60 text-sky-900 dark:text-cyan-200 text-xs font-semibold border border-sky-200/60 dark:border-cyan-800/60">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                U.S. Life Insurance Backend
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-100/70 dark:bg-cyan-950/60 text-sky-900 dark:text-cyan-200 text-xs font-semibold border border-sky-200/60 dark:border-cyan-800/60">
                <FileCheck className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                SLA & TAT Management
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-100/70 dark:bg-cyan-950/60 text-sky-900 dark:text-cyan-200 text-xs font-semibold border border-sky-200/60 dark:border-cyan-800/60">
                <Sparkles className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                Prompt Engineering & AI Tools
              </span>
            </div>
          </div>

          {/* Quick Info & Location Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white/90 dark:bg-[#08223e]/90 p-6 sm:p-7 rounded-2xl border border-sky-200/80 dark:border-cyan-900/60 shadow-xs backdrop-blur-sm">
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-4">
                Core Profile Snapshot
              </h4>

              <div className="space-y-3.5 text-sm">
                <div className="flex justify-between py-2 border-b border-sky-100 dark:border-cyan-900/40">
                  <span className="text-sky-800/70 dark:text-cyan-200/70 font-medium">Name</span>
                  <span className="font-bold text-sky-950 dark:text-white">{contactData.name}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-sky-100 dark:border-cyan-900/40">
                  <span className="text-sky-800/70 dark:text-cyan-200/70 font-medium">Primary Role</span>
                  <span className="font-bold text-sky-950 dark:text-white">Operations Analyst</span>
                </div>
                <div className="flex justify-between py-2 border-b border-sky-100 dark:border-cyan-900/40">
                  <span className="text-sky-800/70 dark:text-cyan-200/70 font-medium">Location</span>
                  <span className="font-bold text-sky-950 dark:text-white">{contactData.location}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-sky-100 dark:border-cyan-900/40">
                  <span className="text-sky-800/70 dark:text-cyan-200/70 font-medium">Core Industry</span>
                  <span className="font-bold text-sky-950 dark:text-white text-right">U.S. Life Insurance & Support</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-sky-800/70 dark:text-cyan-200/70 font-medium">Special Interest</span>
                  <span className="font-bold text-cyan-600 dark:text-cyan-400 text-right">AI & Workflow Optimization</span>
                </div>
              </div>
            </div>

            {/* Blue & Cyan Callout Card */}
            <div className="bg-gradient-to-br from-blue-900 via-[#0b2b4d] to-cyan-950 p-6 sm:p-7 rounded-2xl text-white shadow-md border border-cyan-500/30">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-300 mb-2">
                Operational Philosophy
              </p>
              <p className="text-base font-medium italic leading-relaxed text-cyan-50">
                “Combining disciplined process compliance with modern digital tools to achieve dependable execution and high-standard customer service.”
              </p>
            </div>
          </div>
        </div>

        {/* 3 Highlight Cards */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-sky-950 dark:text-white tracking-tight">
              Three Pillars of Capability
            </h3>
            <p className="text-xs sm:text-sm text-sky-700/80 dark:text-cyan-200/70 mt-1">
              Foundational domains built across career tenure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Operations */}
            <div className="group bg-white/90 dark:bg-[#08223e]/90 p-7 rounded-2xl border border-sky-200/80 dark:border-cyan-900/60 shadow-xs hover:shadow-md hover:border-cyan-400 dark:hover:border-cyan-500 transition-all duration-200 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-500/15 to-cyan-400/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform border border-cyan-400/20">
                <Layers className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-sky-950 dark:text-white tracking-tight mb-2">
                Operations
              </h4>
              <p className="text-sm text-sky-900/80 dark:text-cyan-100/80 leading-relaxed">
                Process accuracy, SLA/TAT management, and workflow execution.
              </p>
            </div>

            {/* Card 2: AI & Technology */}
            <div className="group bg-white/90 dark:bg-[#08223e]/90 p-7 rounded-2xl border border-sky-200/80 dark:border-cyan-900/60 shadow-xs hover:shadow-md hover:border-cyan-400 dark:hover:border-cyan-500 transition-all duration-200 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-500/15 to-cyan-400/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform border border-cyan-400/20">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-sky-950 dark:text-white tracking-tight mb-2">
                AI & Technology
              </h4>
              <p className="text-sm text-sky-900/80 dark:text-cyan-100/80 leading-relaxed">
                Artificial Intelligence, AI tools, and Prompt Engineering.
              </p>
            </div>

            {/* Card 3: Customer Experience */}
            <div className="group bg-white/90 dark:bg-[#08223e]/90 p-7 rounded-2xl border border-sky-200/80 dark:border-cyan-900/60 shadow-xs hover:shadow-md hover:border-cyan-400 dark:hover:border-cyan-500 transition-all duration-200 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-500/15 to-cyan-400/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform border border-cyan-400/20">
                <Headphones className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-sky-950 dark:text-white tracking-tight mb-2">
                Customer Experience
              </h4>
              <p className="text-sm text-sky-900/80 dark:text-cyan-100/80 leading-relaxed">
                Customer support, troubleshooting, and service operations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
