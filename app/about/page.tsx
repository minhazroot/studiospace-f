import Link from "next/link";
import { ArrowUpRight, Aperture, Heart, Lightbulb, Users } from "lucide-react";
export default function About() {
  return (
    <>
      <section className="bg-[#e9f0e1] py-20 dark:bg-[#27392a]">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">A home for creative possibility</p>
            <h1 className="mt-4 text-5xl font-semibold tracking-[-.06em] sm:text-6xl">
              Good things happen when we make space.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 muted">
              StudioSpace connects people who make things with spaces that make
              those things possible.
            </p>
            <Link href="/studios" className="btn-dark mt-8">
              Find your space <ArrowUpRight size={18} />
            </Link>
          </div>
          <img
            className="h-[420px] w-full rounded-3xl object-cover"
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85"
            alt="Beautiful sunlit creative studio"
          />
        </div>
      </section>
      <section className="container-page py-20">
        <p className="eyebrow">Our mission</p>
        <h2 className="mt-3 max-w-4xl text-3xl font-semibold leading-tight tracking-[-.04em] sm:text-5xl">
          Give every creator access to inspiring, flexible spaces—and give every
          great studio a chance to shine.
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Lightbulb,
              title: "Fuel creativity",
              text: "Every new perspective, story and sound deserves a place to grow.",
            },
            {
              icon: Users,
              title: "Build community",
              text: "Create meaningful connections between space owners and talented creators.",
            },
            {
              icon: Heart,
              title: "Make space accessible",
              text: "Clear information and transparent pricing should make planning easier.",
            },
          ].map((x) => (
            <div
              className="surface rounded-3xl border soft-border p-8"
              key={x.title}
            >
              <x.icon size={30} className="text-[#63804a]" />
              <h3 className="mt-7 text-xl font-bold">{x.title}</h3>
              <p className="mt-3 leading-7 muted">{x.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
