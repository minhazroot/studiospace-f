"use client";
import { useParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Star,
  Users,
  ShieldCheck,
  Clock3,
  Check,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  UserRound,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import BookingModal from "@/components/BookingModal";
import { StudioCard } from "@/components/Shared";
export default function StudioDetails() {
  const { id } = useParams<{ id: string }>(),
    { studios } = useApp(),
    [active, setActive] = useState(0),
    [book, setBook] = useState(false);
  const studio = studios.find((s) => s.id === id);
  if (!studio)
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-3xl font-bold">Studio not found</h1>
        <Link href="/studios" className="btn-dark mt-8">
          Explore studios
        </Link>
      </div>
    );
  const gallery = studio.gallery.length ? studio.gallery : [studio.image];
  return (
    <div className="container-page py-10 lg:py-14">
      <Link
        href="/studios"
        className="inline-flex items-center gap-2 text-sm font-semibold muted hover:text-[#5c744b]"
      >
        <ArrowLeft size={17} />
        All studios
      </Link>
      <div className="mt-7 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">{studio.category}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-[-.055em] sm:text-5xl">
            {studio.title}
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-4 text-sm muted">
            <span className="flex items-center gap-1">
              <MapPin size={16} />
              {studio.location}
            </span>
            <span className="flex items-center gap-1">
              <Star fill="#e0b55a" color="#e0b55a" size={16} />
              {studio.rating.toFixed(1)} ({studio.reviews} reviews)
            </span>
          </p>
        </div>
        <span className="rounded-full bg-[#e7efd9] px-4 py-2 text-sm font-bold text-[#4d6640] dark:bg-[#354936] dark:text-[#d6f47d]">
          Creative-ready space
        </span>
      </div>
      <div className="mt-8 grid gap-3 lg:grid-cols-[1.5fr_1fr]">
        <div className="relative h-[340px] overflow-hidden rounded-3xl bg-[#d6dbd1] sm:h-[500px]">
          <img
            src={gallery[active]}
            alt={`${studio.title} gallery photo ${active + 1}`}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-5 right-5 flex gap-2">
            <button
              aria-label="Previous image"
              onClick={() =>
                setActive((active - 1 + gallery.length) % gallery.length)
              }
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#20231f]"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              aria-label="Next image"
              onClick={() => setActive((active + 1) % gallery.length)}
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#20231f]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <span className="absolute bottom-5 left-5 rounded-full bg-black/60 px-4 py-2 text-xs font-bold text-white">
            {active + 1} / {gallery.length}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
          {gallery.slice(0, 2).map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              className="h-40 overflow-hidden rounded-2xl bg-[#d6dbd1] sm:h-60"
            >
              <img
                src={src}
                alt={`View studio photo ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_360px]">
        <div>
          <h2 className="text-2xl font-bold">About this space</h2>
          <p className="mt-5 max-w-3xl leading-8 muted">{studio.overview}</p>
          <div className="mt-8 grid gap-4 border-y soft-border py-7 sm:grid-cols-3">
            <span className="flex items-center gap-3 text-sm font-semibold">
              <Users className="text-[#698251]" size={21} />
              Up to {studio.capacity} guests
            </span>
            <span className="flex items-center gap-3 text-sm font-semibold">
              <Clock3 className="text-[#698251]" size={21} />
              Hourly booking
            </span>
            <span className="flex items-center gap-3 text-sm font-semibold">
              <ShieldCheck className="text-[#698251]" size={21} />
              Host-managed space
            </span>
          </div>
          <h2 className="mt-9 text-2xl font-bold">What this place offers</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {studio.amenities.map((x) => (
              <div key={x} className="flex items-center gap-3 text-sm">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#e8efdf] text-[#5e7947] dark:bg-[#344537]">
                  <Check size={17} />
                </span>
                {x}
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-2xl border soft-border p-6">
            <div className="flex items-center gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-[#dce8ce] text-[#45603c]">
                <UserRound size={25} />
              </div>
              <div>
                <p className="text-xs muted">Hosted by</p>
                <h3 className="text-lg font-bold">{studio.ownerName}</h3>
                <p className="text-xs muted">StudioSpace creative host</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 muted">
              Connect with your host through the booking process to coordinate
              your creative session.
            </p>
          </div>
          <div className="mt-12">
            <h2 className="text-2xl font-bold">Creator reviews</h2>
            <div className="mt-5 rounded-2xl border soft-border p-7">
              <div className="flex items-center gap-3">
                <Star color="#d8ad48" fill="#d8ad48" />
                <span className="text-2xl font-bold">
                  {studio.rating.toFixed(1)}
                </span>
                <span className="text-sm muted">
                  from {studio.reviews} ratings
                </span>
              </div>
              <p className="mt-4 text-sm muted">
                Individual review comments will be available when the reviews
                endpoint is connected.
              </p>
            </div>
          </div>
        </div>
        <aside>
          <div className="surface sticky top-28 rounded-3xl border soft-border p-7 shadow-lg">
            <div className="flex items-end gap-2">
              <span className="text-4xl font-extrabold tracking-tight">
                ${studio.rate}
              </span>
              <span className="pb-1.5 muted">/ hour</span>
            </div>
            <p className="mt-3 text-sm muted">
              Security deposit: ${studio.deposit}
            </p>
            <div className="my-6 border-t soft-border" />
            <div className="flex justify-between text-sm">
              <span>Capacity</span>
              <strong>{studio.capacity} people</strong>
            </div>
            <div className="mt-4 flex justify-between gap-4 text-sm">
              <span>Location</span>
              <strong className="text-right">{studio.location}</strong>
            </div>
            <button
              onClick={() => setBook(true)}
              className="btn-primary mt-8 w-full"
            >
              Book workspace now
            </button>
            <p className="mt-4 text-center text-xs muted">
              No charge until the booking is confirmed.
            </p>
          </div>
        </aside>
      </div>
      <section className="mt-20">
        <h2 className="text-3xl font-bold tracking-tight">
          More spaces to explore
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {studios
            .filter((s) => s.id !== id)
            .slice(0, 3)
            .map((s) => (
              <StudioCard studio={s} key={s.id} />
            ))}
        </div>
      </section>
      {book && <BookingModal studio={studio} onClose={() => setBook(false)} />}
    </div>
  );
}
