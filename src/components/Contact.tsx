import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle, Github, Linkedin, Twitter, Terminal, Sparkles, Radio, MessageSquare } from 'lucide-react';
import BorderGlow from './BorderGlow';
import { PERSONAL_INFO } from '../data';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Labels states to track floating effects
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!formData.name.trim()) {
      tempErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      tempErrors.email = 'Please enter your email.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      tempErrors.subject = 'Please enter a subject.';
    }
    if (!formData.message.trim()) {
      tempErrors.message = 'Please enter your message.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when editing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate server ingestion latency
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitSuccess(true);
    setFormData({ name: '', email: '', subject: '', message: '' });

    // Auto dismiss success dialogue
    setTimeout(() => {
      setSubmitSuccess(false);
    }, 4500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">


          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white dark:text-white light:text-zinc-900 tracking-tight"
          >
            Connect &amp; <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">Recruiter Core</span>
          </motion.h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mt-5 rounded-full shadow-[0_0_12px_rgba(34,211,238,0.6)]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
          
          {/* Left Column: Direct info block */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 h-full">
            <div className="space-y-6">


              <p className="font-sans text-sm md:text-base text-zinc-300 dark:text-zinc-300 light:text-zinc-700 leading-relaxed">
                Ready to elevate your engineering capabilities? Initiate a direct transmission or coordinate via professional directories. Highly responsive for architectural consultations.
              </p>

              {/* Specific info nodes */}
              <div className="space-y-4 pt-4">
                <motion.div whileHover={{ x: 6 }} className="h-full">
                  <BorderGlow
                    edgeSensitivity={30}
                    glowColor="40 80 80"
                    backgroundColor="#0e1117"
                    borderRadius={16}
                    glowRadius={40}
                    glowIntensity={1.7}
                    coneSpread={25}
                    animated={true}
                    colors={['#c084fc', '#f472b6', '#38bdf8']}
                    className="h-full w-full"
                  >
                  <div className="p-4 flex items-center gap-4 h-full">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 text-cyan-400 shadow-sm flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-zinc-500 uppercase block tracking-wider font-semibold">
                      RECRUITER EMAIL
                    </span>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="font-sans text-sm sm:text-base font-bold text-white dark:text-white light:text-zinc-900 hover:text-cyan-400 transition-colors"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                  </div>
                  </BorderGlow>
                </motion.div>

                <motion.div whileHover={{ x: 6 }} className="h-full">
                  <BorderGlow
                    edgeSensitivity={30}
                    glowColor="40 80 80"
                    backgroundColor="#0e1117"
                    borderRadius={16}
                    glowRadius={40}
                    glowIntensity={1.7}
                    coneSpread={25}
                    animated={true}
                    colors={['#c084fc', '#f472b6', '#38bdf8']}
                    className="h-full w-full"
                  >
                  <div className="p-4 flex items-center gap-4 h-full">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 text-cyan-400 shadow-sm flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-zinc-500 uppercase block tracking-wider font-semibold">
                      DIRECT CALLBACK
                    </span>
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="font-sans text-sm sm:text-base font-bold text-white dark:text-white light:text-zinc-900 hover:text-cyan-400 transition-colors"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                  </div>
                  </BorderGlow>
                </motion.div>

                <motion.div whileHover={{ x: 6 }} className="h-full">
                  <BorderGlow
                    edgeSensitivity={30}
                    glowColor="40 80 80"
                    backgroundColor="#0e1117"
                    borderRadius={16}
                    glowRadius={40}
                    glowIntensity={1.7}
                    coneSpread={25}
                    animated={true}
                    colors={['#c084fc', '#f472b6', '#38bdf8']}
                    className="h-full w-full"
                  >
                  <div className="p-4 flex items-center gap-4 h-full">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 text-cyan-400 shadow-sm flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-zinc-500 uppercase block tracking-wider font-semibold">
                      LOCATION TARGET
                    </span>
                    <span className="font-sans text-sm sm:text-base font-bold text-white dark:text-white light:text-zinc-900">
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                  </div>
                  </BorderGlow>
                </motion.div>
              </div>
            </div>

            {/* Sub Social links bottom rail */}
            <div className="border-t border-white/10 dark:border-white/10 light:border-zinc-200 pt-6 mt-8">
              <span className="font-mono text-[11px] text-cyan-400 font-bold block uppercase tracking-widest mb-4 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>Global Professional Coordinates</span>
              </span>
              <div className="flex flex-wrap gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 rounded-xl bg-[#0e1117] dark:bg-[#0e1117] light:bg-white border border-white/10 hover:border-cyan-500/40 text-zinc-300 hover:text-white dark:hover:text-white light:hover:text-cyan-700 transition-all inline-flex items-center gap-2 text-xs font-mono font-bold shadow-md uppercase scale-100 hover:scale-105"
                >
                  <Github className="w-4 h-4 text-cyan-400" />
                  GITHUB
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 rounded-xl bg-[#0e1117] dark:bg-[#0e1117] light:bg-white border border-white/10 hover:border-cyan-500/40 text-zinc-300 hover:text-white dark:hover:text-white light:hover:text-cyan-700 transition-all inline-flex items-center gap-2 text-xs font-mono font-bold shadow-md uppercase scale-100 hover:scale-105"
                >
                  <Linkedin className="w-4 h-4 text-cyan-400" />
                  LINKEDIN
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact form with modern floating labels */}
          <div className="lg:col-span-7">
            <BorderGlow
              edgeSensitivity={30}
              glowColor="40 80 80"
              backgroundColor="#0e1117"
              borderRadius={24}
              glowRadius={40}
              glowIntensity={1.7}
              coneSpread={25}
              animated={true}
              colors={['#c084fc', '#f472b6', '#38bdf8']}
              className="h-full"
            >
              <div className="p-7 sm:p-10 h-full relative overflow-hidden flex flex-col">
              
              {/* Subtle cybernetic corner glow */}
              <div className="absolute -top-12 -right-12 w-36 h-36 bg-gradient-to-bl from-cyan-500/15 via-purple-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />

              {/* Success Backdrop Notification inside container */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#060608]/95 backdrop-blur-lg z-30 flex flex-col items-center justify-center text-center p-8"
                  >
                    <motion.div
                      initial={{ scale: 0.8, y: 10 }}
                      animate={{ scale: 1, y: 0 }}
                      className="space-y-4 max-w-sm flex flex-col items-center"
                    >
                      <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-2 shadow-[0_0_30px_rgba(52,211,153,0.3)]">
                        <CheckCircle className="w-10 h-10 text-emerald-400" />
                      </div>
                      <h4 className="font-display font-bold text-2xl text-white">
                        Transmission Complete
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                        Thank you for your connection query. The telemetry node has successfully ingested your parameters. Alexander will reply shortly.
                      </p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="flex items-center justify-between pb-3 border-b border-white/5 dark:border-white/5 light:border-zinc-200 font-mono text-xs">
                  <span className="text-cyan-400 font-bold uppercase tracking-widest flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-purple-400" />
                    <span>Interactive Recruiter Portal</span>
                  </span>
                </div>

                {/* Name fields */}
                <div className="relative">
                  <label htmlFor="name" className="block font-mono text-xs text-zinc-400 mb-2 uppercase tracking-wider font-semibold">
                    Full Name <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full px-4 py-3.5 bg-zinc-950/60 dark:bg-zinc-950/60 light:bg-zinc-50 border rounded-2xl text-xs sm:text-sm transition-all focus:outline-none placeholder-zinc-600 text-white dark:text-white light:text-zinc-900 font-mono ${
                      errors.name
                        ? 'border-red-500/80 focus:border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
                        : 'border-white/10 dark:border-white/10 light:border-zinc-300 focus:border-cyan-400 shadow-inner'
                    }`}
                    placeholder="e.g. Sarah Jenkins (Senior Tech Recruiter)"
                  />
                  {errors.name && (
                    <span className="text-[11px] text-red-400 block mt-1.5 font-mono">{errors.name}</span>
                  )}
                </div>

                {/* Email Address */}
                <div className="relative">
                  <label htmlFor="email" className="block font-mono text-xs text-zinc-400 mb-2 uppercase tracking-wider font-semibold">
                    Email Address <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full px-4 py-3.5 bg-zinc-950/60 dark:bg-zinc-950/60 light:bg-zinc-50 border rounded-2xl text-xs sm:text-sm transition-all focus:outline-none placeholder-zinc-600 text-white dark:text-white light:text-zinc-900 font-mono ${
                      errors.email
                        ? 'border-red-500/80 focus:border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
                        : 'border-white/10 dark:border-white/10 light:border-zinc-300 focus:border-cyan-400 shadow-inner'
                    }`}
                    placeholder="e.g. sarah.j@enterprise-systems.io"
                  />
                  {errors.email && (
                    <span className="text-[11px] text-red-400 block mt-1.5 font-mono">{errors.email}</span>
                  )}
                </div>

                {/* Subject Block */}
                <div className="relative">
                  <label htmlFor="subject" className="block font-mono text-xs text-zinc-400 mb-2 uppercase tracking-wider font-semibold">
                    Subject / Purpose <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('subject')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full px-4 py-3.5 bg-zinc-950/60 dark:bg-zinc-950/60 light:bg-zinc-50 border rounded-2xl text-xs sm:text-sm transition-all focus:outline-none placeholder-zinc-600 text-white dark:text-white light:text-zinc-900 font-mono ${
                      errors.subject
                        ? 'border-red-500/80 focus:border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
                        : 'border-white/10 dark:border-white/10 light:border-zinc-300 focus:border-cyan-400 shadow-inner'
                    }`}
                    placeholder="e.g. Senior AI Engineering Opportunity / Architecture Consultation"
                  />
                  {errors.subject && (
                    <span className="text-[11px] text-red-400 block mt-1.5 font-mono">{errors.subject}</span>
                  )}
                </div>

                {/* Textarea message box */}
                <div className="relative">
                  <label htmlFor="message" className="block font-mono text-xs text-zinc-400 mb-2 uppercase tracking-wider font-semibold">
                    Transmission Content <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full px-4 py-3.5 bg-zinc-950/60 dark:bg-zinc-950/60 light:bg-zinc-50 border rounded-2xl text-xs sm:text-sm transition-all focus:outline-none placeholder-zinc-600 text-white dark:text-white light:text-zinc-900 font-mono resize-none ${
                      errors.message
                        ? 'border-red-500/80 focus:border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
                        : 'border-white/10 dark:border-white/10 light:border-zinc-300 focus:border-cyan-400 shadow-inner'
                    }`}
                    placeholder="Describe project requirements, tech stack parameters, or hiring timelines..."
                  />
                  {errors.message && (
                    <span className="text-[11px] text-red-400 block mt-1.5 font-mono">{errors.message}</span>
                  )}
                </div>

                {/* Sticky Submittal Call button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full px-8 py-4 rounded-full font-display text-xs font-bold tracking-wider uppercase text-black bg-gradient-to-r from-cyan-300 via-sky-300 to-purple-300 hover:scale-[1.01] active:scale-[0.99] shadow-[0_0_25px_rgba(34,211,238,0.35)] flex items-center justify-center gap-2.5 transition-all cursor-pointer mt-2 ${
                    isSubmitting ? 'opacity-85 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Transmitting Telemetry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>
              </form>
              </div>
            </BorderGlow>
          </div>
        </div>
      </div>
    </section>
  );
}
