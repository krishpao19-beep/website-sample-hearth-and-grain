import { Clock, Flame, Wheat } from 'lucide-react';

const PROCESS_STEPS = [
  {
    icon: Wheat,
    title: 'Local Stone-Milled Flour',
    detail:
      'We mill organic Willamette Valley red fife, spelt, and rye within days of mixing so the sweet wheat germ oils stay intact.',
  },
  {
    icon: Clock,
    title: '36-Hour Cold Fermentation',
    detail:
      'Every loaf is naturally leavened with our 8-year-old rye starter and retarded cold for 36 hours for deep aroma and gentle digestibility.',
  },
  {
    icon: Flame,
    title: 'Small-Batch Deck Oven',
    detail:
      'Baked straight on hearth stone with live steam at 485°F for a blistered, caramel crust and open custard-soft crumb.',
  },
];

export function StorySection() {
  return (
    <section id="story" className="py-14 sm:py-20 border-b border-oat/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden border border-oat bg-linen shadow-sm">
              <img
                src="/images/bakery-process.png"
                alt="Maren's flour-dusted hands shaping a sourdough boule beside linen-lined bannetons on a wooden bench"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-terracotta-accent">
              From Commissary Kitchen to Neighborhood Hearth
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-espresso tracking-tight">
              Our Story &amp; Baking Process
            </h2>
            <div className="space-y-4 text-charcoal leading-relaxed">
              <p>
                Hi, I&apos;m <strong className="text-espresso">Maren Solberg</strong>.
                For the past two years, Hearth &amp; Grain lived out of overnight
                shifts in a shared commissary kitchen and a delightfully chaotic
                spreadsheet built from Instagram DMs.
              </p>
              <p>
                Next month we&apos;re opening our first small storefront on NE
                Alder Street—a warm corner where neighbors can pick up a still-warm
                country loaf on their morning walk, grab a cardamom bun, and
                actually know what&apos;s coming out of the oven before it sells
                out.
              </p>
              <p className="text-sm text-rye italic">
                &ldquo;Good bread doesn&apos;t need tricks—just regional grain,
                patient fermentation, and an honest bake.&rdquo;
              </p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {PROCESS_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="rounded-2xl bg-white border border-oat p-5 sm:p-6 space-y-2.5"
              >
                <div className="w-10 h-10 rounded-full bg-linen border border-oat flex items-center justify-center text-terracotta-accent">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-espresso">
                  {step.title}
                </h3>
                <p className="text-sm text-charcoal leading-relaxed">
                  {step.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
