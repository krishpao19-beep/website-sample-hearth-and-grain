import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Coffee,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { STORE_INFO } from '../data/bakeryData';

const WHOLESALE_PRODUCTS = [
  'House Country Sourdough',
  'Danish Seeded Rye',
  'Cultured Butter Croissants',
  'Swedish Cardamom Buns',
];

export function VisitWholesaleSection() {
  const [showWholesaleForm, setShowWholesaleForm] = useState(true);
  const [businessName, setBusinessName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [weeklyVolume, setWeeklyVolume] = useState('25–50 loaves / pastries');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([
    'House Country Sourdough',
  ]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleProduct = (prod: string) => {
    setSelectedProducts((prev) =>
      prev.includes(prod) ? prev.filter((p) => p !== prod) : [...prev, prod]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !contactName.trim()) {
      setError('Please enter your café or restaurant name and contact name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="visit"
      className="py-14 sm:py-20 bg-linen/50 border-b border-oat/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
        {/* Location & Hours */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-terracotta-accent">
              Find the Storefront
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-espresso tracking-tight">
              Visit Hearth &amp; Grain
            </h2>
          </div>

          <div className="rounded-2xl bg-white border border-oat p-6 space-y-4">
            <div className="flex items-start gap-3">
              <MapPin
                className="w-5 h-5 text-terracotta-accent shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-espresso">
                  {STORE_INFO.addressLine}
                </p>
                <p className="text-sm text-charcoal">{STORE_INFO.neighborhood}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock
                className="w-5 h-5 text-terracotta-accent shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-espresso">
                  {STORE_INFO.hoursDetail}
                </p>
                <p className="text-sm text-rye">{STORE_INFO.closedDays}</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-2 border-t border-oat/70 text-sm">
              <div className="flex items-center gap-2 text-charcoal">
                <Phone className="w-4 h-4 text-rye shrink-0" aria-hidden="true" />
                <a
                  href="tel:+15035550148"
                  className="hover:text-terracotta hover:underline underline-offset-4 transition-colors"
                >
                  {STORE_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-charcoal min-w-0">
                <Mail className="w-4 h-4 text-rye shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${STORE_INFO.email}`}
                  className="truncate hover:text-terracotta hover:underline underline-offset-4 transition-colors"
                >
                  {STORE_INFO.email}
                </a>
              </div>
            </div>

            <div className="rounded-xl bg-linen/80 border border-oat/80 p-3.5 text-sm text-charcoal">
              <strong className="text-espresso">Parking &amp; Pickup:</strong>{' '}
              {STORE_INFO.pickupNote}
            </div>
          </div>

          {/* Embedded Map Preview */}
          <div className="rounded-2xl overflow-hidden border border-oat bg-white shadow-xs">
            <iframe
              title="Map showing Hearth & Grain at 418 NE Alder St, Portland, OR"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-122.6685%2C45.5149%2C-122.6545%2C45.5229&layer=mapnik&marker=45.5189%2C-122.6615"
              className="w-full h-56 border-0"
              loading="lazy"
            />
            <div className="px-4 py-3 flex items-center justify-between bg-cream border-t border-oat text-xs">
              <span className="font-mono text-rye">
                45.5189° N, 122.6615° W
              </span>
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-terracotta hover:underline"
              >
                <span>Directions in Google Maps</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Wholesale Inquiries */}
        <div id="wholesale" className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-terracotta-accent">
              For Local Cafés &amp; Kitchens
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-espresso tracking-tight">
              Wholesale Bread &amp; Pastry
            </h2>
            <p className="text-charcoal text-base">
              We partner with a handful of neighborhood espresso bars and
              bistros for Wed–Sun morning deliveries.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-oat p-6 space-y-5">
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-oat/70">
              <div className="flex items-center gap-2.5">
                <Coffee
                  className="w-5 h-5 text-terracotta-accent"
                  aria-hidden="true"
                />
                <span className="font-serif text-lg font-semibold text-espresso">
                  Request a Sample Box &amp; Price Sheet
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowWholesaleForm((prev) => !prev)}
                aria-expanded={showWholesaleForm}
                className="text-xs font-medium text-terracotta hover:underline cursor-pointer"
              >
                {showWholesaleForm ? 'Hide form' : 'Open form'}
              </button>
            </div>

            {showWholesaleForm && (
              <>
                {submitted ? (
                  <div className="rounded-xl bg-sage-bg/70 border border-sage-text/20 p-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-sage-text font-semibold">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      <span>Wholesale inquiry received!</span>
                    </div>
                    <p className="text-sm text-charcoal">
                      Thanks, <strong className="text-espresso">{contactName}</strong>.
                      Maren will reach out to <strong className="text-espresso">{email}</strong>{' '}
                      within 24 hours to coordinate a sample drop-off for{' '}
                      <strong className="text-espresso">{businessName}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setBusinessName('');
                        setContactName('');
                        setEmail('');
                        setNotes('');
                      }}
                      className="text-xs font-medium text-terracotta hover:underline cursor-pointer pt-1"
                    >
                      Send another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="ws-business"
                          className="block text-xs font-medium text-charcoal mb-1"
                        >
                          Café / Restaurant Name *
                        </label>
                        <input
                          id="ws-business"
                          type="text"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder="Alder Street Coffee"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-oat bg-cream/50 text-sm text-espresso placeholder:text-rye/70"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="ws-contact"
                          className="block text-xs font-medium text-charcoal mb-1"
                        >
                          Your Name *
                        </label>
                        <input
                          id="ws-contact"
                          type="text"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Chris Morales"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-oat bg-cream/50 text-sm text-espresso placeholder:text-rye/70"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="ws-email"
                          className="block text-xs font-medium text-charcoal mb-1"
                        >
                          Work Email *
                        </label>
                        <input
                          id="ws-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="chris@aldercoffee.example"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-oat bg-cream/50 text-sm text-espresso placeholder:text-rye/70"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="ws-volume"
                          className="block text-xs font-medium text-charcoal mb-1"
                        >
                          Estimated Weekly Volume
                        </label>
                        <select
                          id="ws-volume"
                          value={weeklyVolume}
                          onChange={(e) => setWeeklyVolume(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-oat bg-cream/50 text-sm text-espresso"
                        >
                          <option>15–25 loaves / pastries</option>
                          <option>25–50 loaves / pastries</option>
                          <option>50–100 loaves / pastries</option>
                          <option>100+ loaves / pastries</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-charcoal">
                        Interested Items
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {WHOLESALE_PRODUCTS.map((prod) => {
                          const checked = selectedProducts.includes(prod);
                          return (
                            <button
                              key={prod}
                              type="button"
                              onClick={() => toggleProduct(prod)}
                              aria-pressed={checked}
                              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                                checked
                                  ? 'bg-espresso text-cream border-espresso'
                                  : 'bg-cream text-charcoal border-oat hover:bg-linen'
                              }`}
                            >
                              {prod}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="ws-notes"
                        className="block text-xs font-medium text-charcoal mb-1"
                      >
                        Delivery Days or Notes
                      </label>
                      <textarea
                        id="ws-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Looking for Friday–Sunday morning pastry drop-offs..."
                        className="w-full px-3.5 py-2 rounded-xl border border-oat bg-cream/50 text-sm text-espresso placeholder:text-rye/70"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-terracotta">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3 rounded-full bg-terracotta hover:bg-terracotta-hover text-white text-sm font-medium transition-colors cursor-pointer"
                    >
                      Request Wholesale Info
                    </button>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
