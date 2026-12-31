import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, Wheat } from 'lucide-react';
import { STORE_INFO } from '../data/bakeryData';
import { loadNewsletterEmail, saveNewsletterEmail } from '../utils/storage';

export function Footer() {
  const [savedEmail, setSavedEmail] = useState<string | null>(() =>
    loadNewsletterEmail()
  );
  const [emailInput, setEmailInput] = useState('');
  const [error, setError] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    const clean = emailInput.trim();
    saveNewsletterEmail(clean);
    setSavedEmail(clean);
    setEmailInput('');
    setError('');
  };

  return (
    <footer className="bg-espresso text-cream pt-14 pb-24 md:pb-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          {/* Brand */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-terracotta text-white flex items-center justify-center">
                <Wheat className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-serif text-xl font-semibold">
                {STORE_INFO.name}
              </span>
            </div>
            <p className="text-sm text-oat leading-relaxed">
              {STORE_INFO.addressLine}
              <br />
              {STORE_INFO.hoursShort}
            </p>
            <p className="text-xs font-mono text-oat/80">
              {STORE_INFO.instagram}
            </p>
          </div>

          {/* Weekly Menu Drop Newsletter */}
          <div className="md:col-span-5 space-y-3">
            <h3 className="font-serif text-lg font-semibold text-cream">
              Weekly Menu Drop
            </h3>
            <p className="text-sm text-oat">
              One Thursday afternoon email with weekend specials and seasonal
              galettes—no spam.
            </p>

            {savedEmail ? (
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sage-solid/30 border border-sage-bg/30 text-sm text-sage-bg">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Subscribed with <strong>{savedEmail}</strong>!
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                <div className="flex flex-col sm:flex-row gap-2">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address for weekly menu drops
                  </label>
                  <div className="relative flex-1">
                    <Mail
                      className="w-4 h-4 text-oat/70 absolute left-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      id="newsletter-email"
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-full bg-white/10 border border-oat/30 text-sm text-cream placeholder:text-oat/60"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-terracotta hover:bg-terracotta-hover text-white text-sm font-medium transition-colors shrink-0 cursor-pointer"
                  >
                    Join List
                  </button>
                </div>
                {error && (
                  <p role="alert" className="text-xs text-amber-200">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-2 text-sm">
            <h3 className="font-serif text-lg font-semibold text-cream">
              Explore
            </h3>
            <ul className="space-y-1.5 text-oat">
              <li>
                <a href="#menu" className="hover:text-white transition-colors">
                  Weekly Bake Menu
                </a>
              </li>
              <li>
                <a href="#preorder" className="hover:text-white transition-colors">
                  Weekend Pre-Order
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-white transition-colors">
                  Our Story &amp; Process
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Store &amp; Product Reviews
                </a>
              </li>
              <li>
                <a href="#wholesale" className="hover:text-white transition-colors">
                  Café Wholesale
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-oat/80">
          <p>
            &copy; {new Date().getFullYear()} Hearth &amp; Grain Micro-Bakery.
            Baked with care in Portland, OR.
          </p>
          <p>418 NE Alder St, Portland, OR &middot; Open Wed–Sun, 7am–2pm</p>
        </div>
      </div>
    </footer>
  );
}
