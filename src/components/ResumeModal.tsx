import { X, Printer, Download, Mail, Phone, MapPin, Briefcase, GraduationCap, Award, Info, Globe, Github, Linkedin, Terminal, Sparkles, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, EDUCATION, SKILLS, PROJECTS, CERTIFICATIONS, ACHIEVEMENTS } from '../data';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Dark overlay backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#060608]/90 backdrop-blur-[16px] z-0"
      />

      {/* CV card wrapper */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        className="relative max-w-4xl w-full rounded-3xl bg-[#0e1117] dark:bg-[#0e1117] light:bg-white border border-white/10 dark:border-white/10 light:border-zinc-300 shadow-[0_30px_100px_rgba(0,0,0,0.8)] z-10 flex flex-col max-h-[90vh] overflow-hidden"
      >
        {/* Actions bar top */}
        <div className="sticky top-0 bg-[#0e1117]/95 dark:bg-[#0e1117]/95 light:bg-zinc-100/95 backdrop-blur-md px-7 py-5 border-b border-white/10 dark:border-white/10 light:border-zinc-300 z-20 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <FileText className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <span className="font-mono text-xs font-bold tracking-widest text-cyan-400 block uppercase">
                ATS-SUPPORTIVE RESUME SPECIFICATION
              </span>
              <span className="font-sans text-[11px] text-zinc-400 font-medium">
                Optimized for recruiter ingestion and standard PDF output
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full font-display text-xs font-bold tracking-wider text-black bg-gradient-to-r from-cyan-300 via-sky-300 to-purple-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all cursor-pointer uppercase scale-105"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-zinc-900/80 dark:bg-zinc-900/80 light:bg-zinc-200 border border-white/10 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              title="Close Resume View"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scaled ATS document canvas */}
        <div className="p-4 md:p-8 overflow-y-auto print-area print:p-0 bg-zinc-950/50 dark:bg-zinc-950/50 light:bg-zinc-100">
          <div className="bg-white text-[#1a1a1c] p-6 md:p-10 rounded-xl shadow-2xl max-w-3xl mx-auto space-y-6 select-text font-serif border border-zinc-200">
            {/* Header branding */}
            <div className="border-b border-zinc-800 pb-4 text-center space-y-1">
              <h1 className="font-sans font-bold text-3xl text-zinc-900 tracking-tight">
                {PERSONAL_INFO.name}
              </h1>
              
              {/* Direct print-safe coordinates */}
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-1 text-xs font-sans text-zinc-650">
                <span className="flex items-center gap-1 font-medium hover:underline text-zinc-800">
                  <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>
                </span>
                <span className="text-zinc-400">|</span>
                <span className="flex items-center gap-1 font-medium hover:underline text-zinc-800">
                  <a href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}>{PERSONAL_INFO.phone}</a>
                </span>
                <span className="text-zinc-400">|</span>
                <span className="flex items-center gap-1 font-semibold text-zinc-800 hover:underline">
                  <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer">GitHub</a>
                </span>
                <span className="text-zinc-400">|</span>
                <span className="flex items-center gap-1 font-semibold text-zinc-800 hover:underline">
                  <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                </span>
              </div>
            </div>

            {/* Educational Credentials */}
            <div className="space-y-2">
              <h2 className="font-sans font-bold text-xs uppercase tracking-wider text-zinc-900 border-b-2 border-zinc-800 pb-0.5">
                Education
              </h2>
              <div className="space-y-3">
                {EDUCATION.map((edu) => (
                  <div key={edu.id} className="space-y-1">
                    <div className="flex justify-between items-start text-xs font-sans">
                      <div>
                        <strong className="text-sm font-bold text-zinc-900">{edu.degree}</strong>
                        <p className="text-zinc-700 italic font-medium">{edu.institution}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-zinc-700 font-medium font-sans text-xs">{edu.duration}</span>
                        {edu.grade && <p className="font-bold text-zinc-800 text-xs mt-0.5">{edu.grade}</p>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Technical Skills */}
            <div className="space-y-2">
              <h2 className="font-sans font-bold text-xs uppercase tracking-wider text-zinc-900 border-b-2 border-zinc-800 pb-0.5">
                Technical Skills
              </h2>
              <div className="space-y-1 text-xs font-sans leading-relaxed text-zinc-800">
                <div>
                  <strong className="font-bold text-zinc-900">Languages:</strong>{' '}
                  {SKILLS.filter(s => s.category === 'languages').map(s => s.name).join(', ')}
                </div>
                <div>
                  <strong className="font-bold text-zinc-900">Core CS:</strong>{' '}
                  {SKILLS.filter(s => s.category === 'core-cs').map(s => s.name).join(', ')}
                </div>
                <div>
                  <strong className="font-bold text-zinc-900">AI/ML:</strong>{' '}
                  {SKILLS.filter(s => s.category === 'ai-ml-core').map(s => s.name).join(', ')}
                </div>
                <div>
                  <strong className="font-bold text-zinc-900">Tools:</strong>{' '}
                  {SKILLS.filter(s => s.category === 'tools-frameworks').map(s => s.name).join(', ')}
                </div>
              </div>
            </div>

            {/* Projects portfolio section */}
            <div className="space-y-3">
              <h2 className="font-sans font-bold text-xs uppercase tracking-wider text-zinc-900 border-b-2 border-zinc-800 pb-0.5">
                Projects
              </h2>
              <div className="space-y-3">
                {PROJECTS.map((proj) => (
                  <div key={proj.id} className="space-y-1 text-xs">
                    <div className="flex justify-between items-start font-sans">
                      <strong className="text-[13px] font-bold text-zinc-900">{proj.title}</strong>
                    </div>
                    {/* Italics Tech list */}
                    <p className="font-sans italic text-zinc-650 font-medium">{proj.technologies.join(', ')}</p>
                    {/* Bullet list of accomplishments */}
                    <ul className="list-disc pl-4 leading-relaxed text-zinc-700 font-serif space-y-0.5">
                      {proj.achievements.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Checklist */}
            <div className="space-y-2">
              <h2 className="font-sans font-bold text-xs uppercase tracking-wider text-zinc-900 border-b-2 border-zinc-800 pb-0.5">
                Certifications
              </h2>
              <ul className="list-disc pl-4 text-xs font-sans leading-relaxed text-zinc-700 space-y-0.5">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.id} className="font-sans">
                    <strong className="font-bold text-zinc-900">{cert.name}</strong> &ndash; {cert.issuer} &ndash;{' '}
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#1a56db] dark:text-[#2563eb] hover:underline hover:text-blue-800 font-medium"
                      title={`Verify ${cert.name}`}
                    >
                      certificate
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Achievements */}
            <div className="space-y-2">
              <h2 className="font-sans font-bold text-xs uppercase tracking-wider text-zinc-900 border-b-2 border-zinc-800 pb-0.5">
                Achievements
              </h2>
              <ul className="list-disc pl-4 text-xs font-serif leading-relaxed text-zinc-700 space-y-0.5">
                {ACHIEVEMENTS.map((ach) => (
                  <li key={ach.id}>
                    {ach.description}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
}
