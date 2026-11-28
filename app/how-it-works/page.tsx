import Link from "next/link";
import {
  Search,
  CalendarCheck,
  CheckCircle2,
  Clapperboard,
  ArrowUpRight,
  ShieldCheck,
  BadgeCheck,
  PackageCheck,
  Headphones,
} from "lucide-react";

const steps = [
  {
    i: "01",
    icon: Search,
    title: "Discover the right space",
    text: "Explore production spaces by creative discipline, category, location, and hourly rate. Compare photos, amenities and capacity before choosing.",
  },
  {
    i: "02",
    icon: CalendarCheck,
    title: "Pick your production hours",
    text: "Open the studio details, choose a date and define the start and end times for your creative session.",
  },
  {
    i: "03",
    icon: CheckCircle2,
    title: "Request your booking",
    text: "Submit a request with transparent estimated pricing. Your reservation begins with Pending status and can be managed from My Bookings.",
  },
  {
    i: "04",
    icon: Clapperboard,
    title: "Show up and create",
    text: "Once approved by a host, bring your people, gear and vision. Keep track of your reservations in one place.",
  },
];

const confidenceItems = [
  {
    icon: ShieldCheck,
    title: "Liability-minded",
    desc: "Clear booking information and transparent host expectations.",
  },
  {
    icon: BadgeCheck,
    title: "Verified profiles",
    desc: "Designed for trusted exchanges between creators and hosts.",
  },
  {
    icon: PackageCheck,
    title: "Equipment safety",
    desc: "Know what gear and amenities are available before arrival.",
  },
  {
    icon: Headphones,
    title: "Creator support",
    desc: "Support experience planned for creators and hosts, around the clock.",
  },
];

export default function HowItWorks() {
  return (
    <>
      <section className="bg-[#e9f0e1] py-20 dark:bg-[#27392a]">
        <div className="container-page max-w-4xl text-center">
          <p className="eyebrow">Simple booking, bigger ideas</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-[-.06em] sm:text-6xl">
            From inspiration to action.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 muted">
            Everything you need to discover and book a space for your next
            creative project.
          </p>
        </div>
      </section>

      <section className="container-page grid gap-7 py-20 md:grid-cols-2">
        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <article
              key={s.i}
              className="surface rounded-3xl border soft-border p-9"
            >
              <div className="flex items-start justify-between">
                <Icon size={34} className="text-[#698650]" />
                <span className="text-5xl font-black text-[#dde4d5] dark:text-[#39493c]">
                  {s.i}
                </span>
              </div>
              <h2 className="mt-8 text-2xl font-bold">{s.title}</h2>
              <p className="mt-4 leading-8 muted">{s.text}</p>
            </article>
          );
        })}
      </section>

      <section className="container-page pb-24">
        <div className="rounded-3xl bg-[#253729] p-10 text-white">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <ShieldCheck className="mb-5 text-[#d6f47d]" size={32} />
              <h2 className="text-3xl font-bold">Create with confidence</h2>
              <p className="mt-3 text-[#c2d0bf]">
                Your next idea is waiting for the right space.
              </p>
            </div>
            <Link href="/studios" className="btn-primary">
              Explore spaces <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {confidenceItems.map((a) => {
              const Icon = a.icon;
              return (
                <div
                  key={a.title}
                  className="rounded-2xl border border-white/15 bg-white/5 p-7"
                >
                  <Icon className="text-[#d6f47d]" size={27} />
                  <h3 className="mt-6 font-bold">{a.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#b4c0b2]">
                    {a.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
