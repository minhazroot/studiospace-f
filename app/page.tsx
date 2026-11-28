"use client";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  BadgeCheck,
  Headphones,
  PackageCheck,
  Search,
  CalendarClock,
  CheckCircle2,
  Clapperboard,
  Star,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { categoryImages } from "@/lib/data";
import { categories } from "@/lib/types";
import { useApp } from "@/context/AppContext";
import { SectionIntro, StudioCard } from "@/components/Shared";

const heroes = [
  {
    label: "THE SPACE TO MAKE IT HAPPEN",
    title: "Big ideas deserve extraordinary spaces.",
    text: "Find inspiring production-ready studios for the moments that matter.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=90",
  },
  {
    label: "RECORD YOUR NEXT CHAPTER",
    title: "Make some noise. We’ve got the room.",
    text: "From intimate podcasts to full recording sessions, your perfect space is here.",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1800&q=90",
  },
  {
    label: "CREATE WITHOUT LIMITS",
    title: "Every story starts somewhere.",
    text: "Discover versatile stages and workspaces ready for your boldest vision.",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1800&q=90",
  },
];

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discover spaces",
    text: "Browse inspiring creative spaces by category, location and budget.",
  },
  {
    number: "02",
    icon: CalendarClock,
    title: "Select shoot hours",
    text: "Choose a date and the hours that work best for your project.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Book instantly",
    text: "Send your booking request and keep everything organized.",
  },
  {
    number: "04",
    icon: Clapperboard,
    title: "Create & produce",
    text: "Arrive inspired, bring your crew and make something incredible.",
  },
];

export default function Home() {
  const { studios } = useApp();
  return (
    <>
      <section className="relative bg-[#1c281d]">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          loop
          pagination={{ clickable: true }}
          navigation
          className="h-[610px] sm:h-[680px]"
        >
          {heroes.map((h) => (
            <SwiperSlide key={h.title}>
              <div
                className="relative flex h-full items-center bg-cover bg-center"
                style={{
                  backgroundImage: `linear-gradient(90deg,rgba(16,25,16,.89) 0%,rgba(16,25,16,.63) 52%,rgba(16,25,16,.2) 100%),url('${h.image}')`,
                }}
              >
                <div className="container-page relative z-10 text-white">
                  <div className="max-w-[730px]">
                    <p className="mb-6 text-xs font-bold tracking-[.22em] text-[#d6f47d]">
                      {h.label}
                    </p>
                    <h1 className="text-5xl font-semibold leading-[1.06] tracking-[-.065em] sm:text-6xl lg:text-[78px]">
                      {h.title}
                    </h1>
                    <p className="mt-6 max-w-lg text-lg leading-8 text-[#e0e6da]">
                      {h.text}
                    </p>
                    <div className="mt-9 flex flex-wrap gap-3">
                      <Link href="/studios" className="btn-primary">
                        Explore studios <ArrowUpRight size={18} />
                      </Link>
                      <Link
                        href="/add-studio"
                        className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10"
                      >
                        Host your space <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="pointer-events-none absolute bottom-8 right-8 z-10 hidden items-center gap-3 rounded-2xl border border-white/25 bg-white/10 p-4 text-sm text-white backdrop-blur-lg md:flex">
          <Star fill="#d6f47d" color="#d6f47d" size={18} />
          Your next creative breakthrough starts here
        </div>
      </section>

      <section className="container-page py-20 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionIntro
            eyebrow="Handpicked for creators"
            title="Spaces worth creating in."
            sub="Thoughtfully selected studios where great work comes to life."
          />
          <Link href="/studios" className="btn-outline">
            View all studios <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {studios.slice(0, 6).map((s) => (
            <StudioCard key={s.id} studio={s} />
          ))}
        </div>
      </section>

      <section className="bg-[#edf1e6] py-20 dark:bg-[#202b22]">
        <div className="container-page">
          <SectionIntro
            eyebrow="Find your setting"
            title="Whatever you create, there's a space for it."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((c) => (
              <Link
                href={`/studios?category=${encodeURIComponent(c)}`}
                key={c}
                className="group relative h-72 overflow-hidden rounded-[22px] bg-[#263b2f]"
              >
                <img
                  src={categoryImages[c]}
                  alt={c}
                  className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 text-white">
                  <h3 className="text-xl font-bold tracking-tight">
                    {c === "Film Stage"
                      ? "Sound Stages"
                      : c === "Podcast Lounge"
                        ? "Podcast Rooms"
                        : c === "Workshop"
                          ? "Art Workshops"
                          : c === "Music Suite"
                            ? "Music Suites"
                            : "Photo Studios"}
                  </h3>
                  <ArrowUpRight className="shrink-0" size={20} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20 lg:py-24">
        <div className="mb-12 text-center">
          <p className="eyebrow mb-3">Easy from start to shoot</p>
          <h2 className="section-title">How booking works.</h2>
          <p className="mx-auto mt-4 max-w-xl muted">
            Less time searching. More time making. Four simple steps to your
            next great production.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => {
            const Icon = s.icon;

            return (
              <div key={s.number} className="relative">
                <div className="mb-6 flex items-center justify-between">
                  <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#e6efd8] text-[#587348] dark:bg-[#304134]">
                    <Icon size={27} />
                  </div>

                  <span className="text-5xl font-black tracking-tighter text-[#e0e3da] dark:text-[#354137]">
                    {s.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="mt-3 text-sm leading-7 muted">{s.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#263629] py-20 text-white lg:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-[#d6f47d]">
              Create with confidence
            </p>
            <h2 className="section-title max-w-xl">
              The support behind every great production.
            </h2>
            <p className="mt-5 max-w-lg leading-8 text-[#c7d0c4]">
              We believe creators deserve more than a booking. Every space is
              supported by thoughtful features that help you focus on the work.
            </p>
            <Link href="/how-it-works" className="btn-primary mt-8">
              Learn how it works <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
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
            ].map((a) => {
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

      <section className="container-page py-20">
        <div className="relative overflow-hidden rounded-[30px] bg-[#d6f47d] p-10 text-[#243021] sm:p-14">
          <div className="relative z-10 max-w-2xl">
            <p className="eyebrow !text-[#4c603a]">Have a creative space?</p>
            <h2 className="mt-3 text-4xl font-bold tracking-[-.055em] sm:text-5xl">
              Your space could be someone’s next big idea.
            </h2>
            <p className="mt-4 max-w-lg leading-7">
              Share your studio with a community of makers and turn unused hours
              into new opportunities.
            </p>
            <Link
              href="/add-studio"
              className="btn-dark mt-7 !bg-[#243021] !text-white"
            >
              List your studio <ArrowUpRight size={18} />
            </Link>
          </div>
          <Clapperboard
            className="absolute -bottom-14 -right-8 rotate-[-15deg] text-[#b9d86b]"
            size={340}
            strokeWidth={1}
          />
        </div>
      </section>
    </>
  );
}
