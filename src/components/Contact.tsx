import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Copy,
  Check,
  Send,
  ExternalLink,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { contactData } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [inquirySubject, setInquirySubject] = useState('');
  const [inquiryBody, setInquiryBody] = useState('');

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  const handleSendDraft = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = inquirySubject ? encodeURIComponent(inquirySubject) : encodeURIComponent('Opportunity Inquiry - Balbir Singh');
    const body = inquiryBody ? encodeURIComponent(inquiryBody) : encodeURIComponent('Hello Balbir,\n\nI reviewed your portfolio and would like to connect regarding an opportunity.');
    window.location.href = `mailto:${contactData.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 bg-sky-100/30 dark:bg-[#071c31]/50 border-t border-sky-200/70 dark:border-cyan-900/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-sky-950 dark:text-white tracking-tight">
            Contact Information
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-sky-900/80 dark:text-cyan-100/80">
            Feel free to reach out directly via email, phone, or LinkedIn to discuss roles or professional collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start max-w-5xl mx-auto">
          {/* Direct Contact Details Card (Col 6) */}
          <div className="lg:col-span-6 bg-white/90 dark:bg-[#08223e]/90 rounded-2xl border border-sky-200/80 dark:border-cyan-900/60 p-6 sm:p-8 shadow-xs space-y-6 backdrop-blur-sm">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-1">
                Professional Details
              </div>
              <h3 className="text-2xl font-bold text-sky-950 dark:text-white tracking-tight">
                {contactData.name}
              </h3>
              <p className="text-xs sm:text-sm font-bold text-cyan-600 dark:text-cyan-400 mt-0.5">
                {contactData.roleTitle}
              </p>
            </div>

            {/* Contact Channels List */}
            <div className="space-y-3.5 pt-2">
              {/* Email */}
              <div className="p-4 rounded-xl bg-sky-50/70 dark:bg-[#0b2847]/70 border border-sky-200/70 dark:border-cyan-900/50 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-500/15 to-cyan-400/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0 border border-cyan-400/30">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-sky-600/80 dark:text-cyan-400/80">
                      Email
                    </div>
                    <a
                      href={`mailto:${contactData.email}`}
                      className="text-xs sm:text-sm font-bold text-sky-950 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors truncate block"
                    >
                      {contactData.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => copyToClipboard(contactData.email, 'email')}
                  title="Copy email address"
                  className="p-2 rounded-lg bg-white dark:bg-cyan-950/80 text-sky-700 dark:text-cyan-200 hover:text-cyan-600 dark:hover:text-white border border-sky-200/70 dark:border-cyan-800/60 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="p-4 rounded-xl bg-sky-50/70 dark:bg-[#0b2847]/70 border border-sky-200/70 dark:border-cyan-900/50 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-500/15 to-cyan-400/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0 border border-cyan-400/30">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-sky-600/80 dark:text-cyan-400/80">
                      Phone
                    </div>
                    <a
                      href={`tel:${contactData.phoneDisplay}`}
                      className="text-xs sm:text-sm font-bold text-sky-950 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors block"
                    >
                      {contactData.phoneDisplay}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => copyToClipboard(contactData.phoneDisplay, 'phone')}
                  title="Copy phone number"
                  className="p-2 rounded-lg bg-white dark:bg-cyan-950/80 text-sky-700 dark:text-cyan-200 hover:text-cyan-600 dark:hover:text-white border border-sky-200/70 dark:border-cyan-800/60 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="p-4 rounded-xl bg-sky-50/70 dark:bg-[#0b2847]/70 border border-sky-200/70 dark:border-cyan-900/50 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-500/15 to-cyan-400/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0 border border-cyan-400/30">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-sky-600/80 dark:text-cyan-400/80">
                    Location
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-sky-950 dark:text-white">
                    {contactData.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons: Email Me, LinkedIn, Call Me */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
              <a
                id="contact-email-btn"
                href={`mailto:${contactData.email}`}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-xs transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email Me</span>
              </a>

              <a
                id="contact-linkedin-btn"
                href={contactData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#0A66C2] hover:bg-[#004182] text-white shadow-xs transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>

              <a
                id="contact-call-btn"
                href={`tel:${contactData.phoneDisplay}`}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-cyan-600 hover:bg-cyan-700 text-white shadow-xs transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Me</span>
              </a>
            </div>
          </div>

          {/* Quick Direct Message Composer (Col 6) */}
          <div className="lg:col-span-6 bg-white/90 dark:bg-[#08223e]/90 rounded-2xl border border-sky-200/80 dark:border-cyan-900/60 p-6 sm:p-8 shadow-xs backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-500/15 to-cyan-400/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center border border-cyan-400/30">
                <MessageSquare className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-sky-950 dark:text-white">
                Send Direct Email
              </h3>
            </div>
            <p className="text-xs text-sky-900/80 dark:text-cyan-100/80 mb-5">
              Draft your note below to launch your default email client with Balbir's address pre-filled.
            </p>

            <form onSubmit={handleSendDraft} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-cyan-300 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="e.g. Operations Analyst Opportunity / Discussion"
                  value={inquirySubject}
                  onChange={(e) => setInquirySubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-sky-50/70 dark:bg-[#0b2847] border border-sky-200 dark:border-cyan-900 text-xs sm:text-sm text-sky-950 dark:text-white placeholder:text-sky-400 dark:placeholder:text-cyan-500/60 focus:outline-hidden focus:ring-2 focus:ring-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-cyan-300 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Hi Balbir, I would like to discuss..."
                  value={inquiryBody}
                  onChange={(e) => setInquiryBody(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-sky-50/70 dark:bg-[#0b2847] border border-sky-200 dark:border-cyan-900 text-xs sm:text-sm text-sky-950 dark:text-white placeholder:text-sky-400 dark:placeholder:text-cyan-500/60 focus:outline-hidden focus:ring-2 focus:ring-cyan-500 resize-none"
                />
              </div>

              <button
                id="contact-send-draft-btn"
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-xs transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Launch Email in Mail Client</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
