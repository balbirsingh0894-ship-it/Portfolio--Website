import React, { useRef } from 'react';
import { X, Download, Printer, Copy, Check, FileText, Building2, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { contactData, experiences, skillCategories, educationList, certifications, languages } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopySummary = () => {
    const text = `${contactData.name} - ${contactData.roleTitle}
Email: ${contactData.email} | Phone: ${contactData.phoneDisplay} | Location: ${contactData.location}

PROFILE:
Operations Analyst with experience in U.S. Life Insurance, Customer Service, Telecom Support, Hospitality, AI Tools, Prompt Engineering and Data Management.

EXPERIENCE:
${experiences
  .map(
    (e) => `• ${e.company} - ${e.role} (${e.period})
  ${e.responsibilities ? e.responsibilities.map((r) => `  - ${r}`).join('\n') : ''}`
  )
  .join('\n')}

EDUCATION:
${educationList.map((ed) => `• ${ed.institution} - ${ed.degree} (${ed.period})`).join('\n')}

CERTIFICATIONS:
${certifications.map((c) => `• ${c.title}`).join('\n')}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id="resume-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-sky-950/80 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="resume-modal-container"
        className="bg-white dark:bg-[#08223e] w-full max-w-4xl max-h-[92vh] rounded-2xl border border-sky-200 dark:border-cyan-900 shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar with Action Controls */}
        <div className="p-4 sm:p-5 border-b border-sky-200/80 dark:border-cyan-900/60 flex items-center justify-between gap-3 bg-sky-50/70 dark:bg-[#071c31]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center font-bold text-xs shadow-xs">
              PDF
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-sky-950 dark:text-white">
                Balbir Singh — Resume
              </h3>
              <p className="text-[11px] text-sky-700/80 dark:text-cyan-200/70">
                Print-ready & formatted curriculum vitae
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-cyan-950 text-sky-900 dark:text-cyan-200 border border-sky-200 dark:border-cyan-800 hover:bg-sky-100 dark:hover:bg-cyan-900 transition-colors cursor-pointer"
              title="Copy formatted text"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-cyan-950 text-sky-900 dark:text-cyan-200 border border-sky-200 dark:border-cyan-800 hover:bg-sky-100 dark:hover:bg-cyan-900 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>

            <a
              id="resume-modal-download-link"
              href="/resume.pdf"
              download="Balbir_Singh_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-xs transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-sky-600 hover:text-sky-950 dark:text-cyan-400 dark:hover:text-white hover:bg-sky-100 dark:hover:bg-cyan-950 transition-colors ml-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Formatted Resume Body */}
        <div className="p-6 sm:p-10 overflow-y-auto bg-white text-sky-950 dark:bg-[#08223e] dark:text-cyan-100 space-y-8 font-sans">
          {/* Resume Header */}
          <div className="border-b border-sky-200 dark:border-cyan-900/60 pb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-sky-950 dark:text-white">
              {contactData.name}
            </h1>
            <p className="text-sm sm:text-base font-bold text-cyan-600 dark:text-cyan-400 mt-1">
              Operations Analyst | AI & Automation Enthusiast
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-xs sm:text-sm text-sky-800 dark:text-cyan-200">
              <span><strong>Email:</strong> {contactData.email}</span>
              <span>•</span>
              <span><strong>Phone:</strong> {contactData.phoneDisplay}</span>
              <span>•</span>
              <span><strong>Location:</strong> {contactData.location}</span>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-2 border-b border-sky-200 dark:border-cyan-900/60 pb-1">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-sky-900/90 dark:text-cyan-100/90 leading-relaxed">
              Operations Analyst with hands-on experience in U.S. Life Insurance backend operations, high-volume customer service, U.S. Telecom support, and hospitality operations. Demonstrated proficiency in maintaining strict SLA/TAT requirements, regulatory compliance, quality governance, and meticulous data management. Strong focus on applied Prompt Engineering and AI tools for workflow efficiency and operational optimization.
            </p>
          </div>

          {/* Core Competencies */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-2.5 border-b border-sky-200 dark:border-cyan-900/60 pb-1">
              Key Competencies
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-sky-900/90 dark:text-cyan-100/90">
              <div>• U.S. Life Insurance Operations</div>
              <div>• SLA & TAT Management</div>
              <div>• Regulatory Compliance</div>
              <div>• Prompt Engineering</div>
              <div>• AI Productivity Tools</div>
              <div>• Workflow Optimization</div>
              <div>• Telecom Customer Support</div>
              <div>• Technical Troubleshooting</div>
              <div>• Production Data Tracking</div>
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-4 border-b border-sky-200 dark:border-cyan-900/60 pb-1">
              Work Experience
            </h2>

            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                    <span className="text-sm font-bold text-sky-950 dark:text-white">
                      {exp.role} — <span className="text-cyan-600 dark:text-cyan-400">{exp.company}</span>
                    </span>
                    <span className="text-xs text-sky-700 dark:text-cyan-300 font-medium">
                      {exp.period} {exp.location ? `| ${exp.location}` : ''}
                    </span>
                  </div>

                  {exp.responsibilities && exp.responsibilities.length > 0 && (
                    <ul className="mt-2 space-y-1">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="text-xs text-sky-900/80 dark:text-cyan-100/80 flex items-start gap-2">
                          <span className="text-cyan-500 font-bold">•</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-2 border-b border-sky-200 dark:border-cyan-900/60 pb-1">
                Education
              </h2>
              <div className="space-y-3">
                {educationList.map((edu, idx) => (
                  <div key={idx} className="text-xs">
                    <div className="font-bold text-sky-950 dark:text-white">{edu.degree}</div>
                    <div className="text-sky-800 dark:text-cyan-200">{edu.institution} ({edu.period})</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-2 border-b border-sky-200 dark:border-cyan-900/60 pb-1">
                Certifications & Languages
              </h2>
              <div className="text-xs space-y-2 text-sky-900 dark:text-cyan-100">
                <div>
                  <strong>Certifications:</strong> {certifications.map((c) => c.title).join(', ')}
                </div>
                <div>
                  <strong>Languages:</strong> {languages.join(', ')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
