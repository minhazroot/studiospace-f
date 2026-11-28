"use client";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  Clapperboard,
  Heart,
  PlusCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Guard, EmptyState, StudioCard } from "@/components/Shared";
function Content() {
  const { user, studios, bookings, saved } = useApp();
  const mine = studios.filter((x) => x.ownerEmail === user?.email),
    myBookings = bookings.filter((x) => x.userEmail === user?.email),
    favorites = studios.filter((x) => saved.includes(x.id));
  return (
    <div className="container-page py-14">
      <p className="eyebrow">Your creative command center</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">
        Welcome, {user?.name.split(" ")[0]}.
      </h1>
      <p className="mt-3 muted">
        Good things get made here. Here's what your space looks like today.
      </p>
      <div className="mt-9 grid gap-5 sm:grid-cols-3">
        {[
          {
            label: "My studio listings",
            value: mine.length,
            icon: Clapperboard,
            href: "/my-listings",
          },
          {
            label: "My bookings",
            value: myBookings.length,
            icon: CalendarDays,
            href: "/my-bookings",
          },
          {
            label: "Saved studios",
            value: favorites.length,
            icon: Heart,
            href: "#saved",
          },
        ].map((x) => (
          <Link
            href={x.href}
            key={x.label}
            className="surface rounded-2xl border soft-border p-7 transition hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <x.icon className="text-[#63804a]" size={25} />
              <ArrowUpRight size={18} className="muted" />
            </div>
            <p className="mt-6 text-4xl font-bold">{x.value}</p>
            <p className="mt-1 text-sm muted">{x.label}</p>
          </Link>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap justify-between gap-4 rounded-3xl bg-[#d6f47d] p-8 text-[#22301e] sm:items-center">
        <div>
          <h2 className="text-2xl font-bold">Have a great space to share?</h2>
          <p className="mt-2">
            Create a listing and help someone make their next big thing.
          </p>
        </div>
        <Link href="/add-studio" className="btn-dark !bg-[#22301e] !text-white">
          <PlusCircle size={18} />
          Add new studio
        </Link>
      </div>
      <div id="saved" className="mt-16">
        <h2 className="text-3xl font-bold">Your saved spaces</h2>
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.length ? (
            favorites.map((s) => <StudioCard studio={s} key={s.id} />)
          ) : (
            <EmptyState
              title="Start a collection of inspiration"
              text="Tap the heart on any studio to save it for your next project."
              href="/studios"
              label="Find spaces"
            />
          )}
        </div>
      </div>
    </div>
  );
}
export default function Dashboard() {
  return (
    <Guard>
      <Content />
    </Guard>
  );
}
