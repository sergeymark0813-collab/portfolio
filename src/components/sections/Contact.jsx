import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import FloatingField from '../ui/FloatingField';
import GlassCard from '../ui/GlassCard';
import Icon from '../ui/Icon';
import MagneticButton from '../ui/MagneticButton';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { site, socials } from '../../data/site';

const EMPTY = { name: '', email: '', subject: '', message: '' };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please tell me your name.';
  if (!values.email.trim()) errors.email = 'An email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email))
    errors.email = 'That email address looks incomplete.';
  if (!values.message.trim()) errors.message = 'Let me know what you need.';
  else if (values.message.trim().length < 12)
    errors.message = 'A little more detail helps me reply properly.';
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setStatus('sending');

    // No backend wired up yet — hand the message to the visitor's mail client.
    // Swap this block for a fetch() to your form endpoint when you have one.
    const body = `${values.message}\n\n— ${values.name} (${values.email})`;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
      values.subject || `New project enquiry from ${values.name}`
    )}&body=${encodeURIComponent(body)}`;

    await new Promise((resolve) => setTimeout(resolve, 900));
    window.location.href = mailto;

    setStatus('sent');
    setValues(EMPTY);
    setTimeout(() => setStatus('idle'), 5000);
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-pad relative"
    >
      <div className="container-page">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact"
          title="Have a project"
          highlight="worth building well?"
          description="Tell me what you’re working on. I reply to every serious enquiry within 24 hours."
        />

        <div className="mt-20 grid gap-8 lg:mt-24 lg:grid-cols-[0.85fr_1.15fr]">
          {/* ---------------- Details ---------------- */}
          <Reveal direction="right" className="flex min-w-0 flex-col gap-6">
            <GlassCard hover={false} className="p-8">
              <h3 className="text-xl font-semibold tracking-[-0.02em] text-white">
                Let’s talk
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Available for freelance projects, contract work and full-time roles.
                Based {site.location.toLowerCase()}.
              </p>

              <ul className="mt-8 space-y-3">
                {socials.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      {...(item.id !== 'email'
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="group flex items-center gap-4 rounded-2xl border border-white/[0.06]
                                 bg-white/[0.02] px-4 py-3.5 transition-all duration-300
                                 hover:translate-x-1 hover:border-accent/30 hover:bg-white/[0.05]"
                    >
                      <span
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl
                                   bg-gradient-to-br from-accent/20 to-accent-2/20 text-white
                                   ring-1 ring-white/10 transition-transform duration-300
                                   group-hover:scale-110"
                      >
                        <Icon name={item.icon} className="h-[1.05rem] w-[1.05rem]" />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-xs tracking-wider text-muted uppercase">
                          {item.label}
                        </span>
                        <span className="block truncate text-sm text-white/90">
                          {item.handle}
                        </span>
                      </span>

                      <Icon
                        name="arrowUpRight"
                        className="h-4 w-4 shrink-0 text-muted transition-all duration-300
                                   group-hover:translate-x-0.5 group-hover:-translate-y-0.5
                                   group-hover:text-accent"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard hover={false} className="p-7">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <p className="text-sm text-white/90">
                  Currently accepting new projects
                </p>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                Typical response time: under 24 hours, Monday to Friday.
              </p>
            </GlassCard>
          </Reveal>

          {/* ---------------- Form ---------------- */}
          <Reveal direction="left">
            <GlassCard hover={false} className="p-8 md:p-10">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <FloatingField
                    label="Your name"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    error={errors.name}
                    autoComplete="name"
                    required
                  />
                  <FloatingField
                    label="Email address"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    error={errors.email}
                    autoComplete="email"
                    required
                  />
                </div>

                <FloatingField
                  label="Subject"
                  name="subject"
                  value={values.subject}
                  onChange={handleChange}
                  error={errors.subject}
                />

                <FloatingField
                  label="Tell me about the project"
                  name="message"
                  as="textarea"
                  rows={6}
                  value={values.message}
                  onChange={handleChange}
                  error={errors.message}
                  required
                />

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <MagneticButton
                    type="submit"
                    size="lg"
                    disabled={status === 'sending'}
                    className={status === 'sending' ? 'cursor-wait opacity-80' : ''}
                    icon={
                      <Icon
                        name="send"
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    }
                  >
                    {status === 'sending' ? 'Sending…' : 'Send Message'}
                  </MagneticButton>

                  <AnimatePresence>
                    {status === 'sent' && (
                      <motion.p
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        role="status"
                        className="flex items-center gap-2 text-sm text-emerald-300"
                      >
                        <Icon name="check" className="h-4 w-4" />
                        Your mail client is opening — thanks for reaching out.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <p className="pt-1 text-xs text-muted">
                  Prefer email? Write to{' '}
                  <a
                    href={`mailto:${site.email}`}
                    className="text-white underline decoration-accent/50 underline-offset-4
                               transition-colors hover:decoration-accent"
                  >
                    {site.email}
                  </a>
                  .
                </p>
              </form>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
