import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../data/siteConfig';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Tutorial Suggestion');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message before submitting.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      <SeoHead
        title="Contact Us — RajFitBox.info | RajToolBox Network"
        description="Contact RajFitBox.info with fitness tool tutorial requests, feedback, or editorial corrections."
        canonicalPath="/contact"
        breadcrumbs={[
          { name: 'Home', url: `${SITE_CONFIG.siteUrl}/` },
          { name: 'Contact Us', url: `${SITE_CONFIG.siteUrl}/contact` },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
          Contact Us
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4B5563] dark:text-[#A3B9AD] max-w-2xl">
          Have a suggestion for a fitness tool tutorial, spotted an inaccuracy in a guide, or want
          to share feedback about {SITE_CONFIG.siteName}? Send us a message below.
        </p>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-2xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-6 space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#15803D] dark:text-[#A7F3D0]" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-[#1F2937] dark:text-[#ECF5F0]">
                  Message Recorded
                </h2>
                <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#B4C9BE]">
                  Thank you, {name}. Your inquiry under <strong>{topic}</strong> has been prepared
                  for the {SITE_CONFIG.siteName} editorial team.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#059669] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-sm text-red-700 dark:text-red-300"
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#1F2937] dark:text-[#ECF5F0] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#F4FAF6] dark:bg-[#101A16] border border-[#CBE2D3] dark:border-[#243A30] text-sm text-[#1F2937] dark:text-[#ECF5F0] focus:outline-none focus:ring-2 focus:ring-[#15803D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#1F2937] dark:text-[#ECF5F0] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#F4FAF6] dark:bg-[#101A16] border border-[#CBE2D3] dark:border-[#243A30] text-sm text-[#1F2937] dark:text-[#ECF5F0] focus:outline-none focus:ring-2 focus:ring-[#15803D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-sm font-medium text-[#1F2937] dark:text-[#ECF5F0] mb-1.5"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg bg-[#F4FAF6] dark:bg-[#101A16] border border-[#CBE2D3] dark:border-[#243A30] text-sm text-[#1F2937] dark:text-[#ECF5F0] focus:outline-none focus:ring-2 focus:ring-[#15803D]"
                  >
                    <option value="Tutorial Suggestion">Tutorial Suggestion</option>
                    <option value="Editorial Correction">Editorial Correction</option>
                    <option value="General Website Feedback">General Website Feedback</option>
                    <option value="RajToolBox Network Inquiry">RajToolBox Network Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#1F2937] dark:text-[#ECF5F0] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us which fitness tool tutorial or feedback you are writing about..."
                    className="w-full p-3.5 rounded-lg bg-[#F4FAF6] dark:bg-[#101A16] border border-[#CBE2D3] dark:border-[#243A30] text-sm text-[#1F2937] dark:text-[#ECF5F0] focus:outline-none focus:ring-2 focus:ring-[#15803D]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#059669] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-5">
            <div className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-2xl p-6 space-y-3">
              <h2 className="font-display text-lg font-semibold text-[#1F2937] dark:text-[#ECF5F0]">
                Editorial Ownership
              </h2>
              <p className="text-sm text-[#4B5563] dark:text-[#A3B9AD]">
                <strong>Website:</strong> {SITE_CONFIG.siteName}
              </p>
              <p className="text-sm text-[#4B5563] dark:text-[#A3B9AD]">
                <strong>Owner / Founder:</strong> {SITE_CONFIG.founder}
              </p>
              <p className="text-sm text-[#4B5563] dark:text-[#A3B9AD]">
                <strong>Parent Brand:</strong> {SITE_CONFIG.parentBrand}
              </p>
            </div>

            <div className="bg-white dark:bg-[#14221C] border border-[#DCEBE1] dark:border-[#21362C] rounded-2xl p-6 space-y-3">
              <h2 className="font-display text-lg font-semibold text-[#1F2937] dark:text-[#ECF5F0]">
                Looking for Fitness Calculators?
              </h2>
              <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#A3B9AD]">
                Please note that we cannot provide personalized medical or clinical advice. To run
                interactive fitness tools directly, visit {SITE_CONFIG.relatedToolsSite.name}.
              </p>
              <a
                href={SITE_CONFIG.relatedToolsSite.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#A7F3D0] hover:underline"
              >
                <span>Open RajFitBox.online</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
