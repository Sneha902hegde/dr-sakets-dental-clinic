import { Droplets, ShieldCheck, Sparkles, Waves } from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from '../Reveal';

const safeguards = [
  {
    title: 'Class B autoclave',
    text: 'Instrument sterilization with a hospital-grade Class B autoclave for dependable, high-level processing.',
    icon: ShieldCheck,
  },
  {
    title: 'Top-class ultrasonic cleanser',
    text: 'Thorough ultrasonic cleaning helps remove debris before instruments move through the sterilization cycle.',
    icon: Waves,
  },
  {
    title: 'Water distiller',
    text: 'Distilled water supports clean, consistent operation of the sterilization equipment and instruments.',
    icon: Droplets,
  },
];

export default function SterilizationSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-ink-900 py-20 text-white sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-10" />
      <div className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-accent-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-primary-300/10 blur-3xl" />

      <div className="container-page relative">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal className="relative">
            <div className="absolute -inset-3 rounded-[2.25rem] bg-accent-300/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] bg-white p-2 shadow-card ring-1 ring-white/20">
              <img
                src="/images/Sterlization_in_dental_clinic_aundh.jpeg"
                alt="Hospital-grade sterilization zone with Class B autoclave, ultrasonic cleanser and water distiller"
                className="h-[22rem] w-full rounded-[1.5rem] object-cover sm:h-[30rem]"
                loading="lazy"
              />
              <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-ink-900/80 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
                <Sparkles className="h-4 w-4 text-accent-300" />
                Dedicated sterilization zone
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent-200 ring-1 ring-white/15">
                Safety is part of care
              </span>
              <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
                Hospital-grade sterilization, handled with care.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-100 sm:text-lg">
                Our clinic follows a best-in-class sterilization protocol designed around careful cleaning, dependable sterilization and safe water quality. Each set of instruments is individually wrapped and sealed after sterilization, so it stays protected and untouched until the moment it is opened for your treatment. Every step supports a clean, reassuring environment for our patients and team.
              </p>
            </Reveal>

            <Stagger className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {safeguards.map(({ title, text, icon: Icon }) => (
                <StaggerItem key={title}>
                  <article className="group rounded-2xl bg-white/[0.08] p-5 ring-1 ring-white/10 transition-all duration-300 hover:bg-white/[0.13] hover:ring-accent-300/40">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-300/15 text-accent-200 transition-colors group-hover:bg-accent-300 group-hover:text-primary-900">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white">{title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-primary-100">{text}</p>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}
