"use client";
import { useState } from "react";
import Link from "next/link";
import { CalendarDays, Clock, MapPin, XCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Guard, EmptyState, ConfirmDialog } from "@/components/Shared";
function Content() {
  const { user, bookings, studios, cancelBooking } = useApp(),
    [selected, setSelected] = useState<string | null>(null);
  const mine = bookings
    .filter((b) => b.userEmail === user?.email)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return (
    <div className="container-page py-14">
      <p className="eyebrow">Your creative calendar</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">My bookings.</h1>
      <p className="mt-3 muted">
        Stay on top of your upcoming sessions and booking requests.
      </p>
      <div className="mt-9 grid gap-5">
        {mine.length ? (
          mine.map((b) => {
            const s = studios.find((x) => x.id === b.studioId);
            return (
              <article
                key={b.id}
                className="surface flex flex-col gap-5 rounded-2xl border soft-border p-4 sm:flex-row sm:items-center"
              >
                <img
                  alt={s?.title || "Studio"}
                  src={
                    s?.image ||
                    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=500"
                  }
                  className="h-44 w-full rounded-xl object-cover sm:h-32 sm:w-52"
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-bold">
                      {s?.title || "Studio no longer listed"}
                    </h2>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${b.status === "Pending" ? "bg-amber-100 text-amber-700" : b.status === "Cancelled" ? "bg-red-100 text-red-700" : b.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-700"}`}
                    >
                      {b.status}
                    </span>
                  </div>
                  <p className="mt-3 flex flex-wrap gap-4 text-sm muted">
                    <span className="flex items-center gap-1">
                      <CalendarDays size={15} />
                      {b.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={15} />
                      {b.start} – {b.end}
                    </span>
                    {s && (
                      <span className="flex items-center gap-1">
                        <MapPin size={15} />
                        {s.location}
                      </span>
                    )}
                  </p>
                  <p className="mt-3 font-bold">${b.amount} estimated</p>
                </div>
                {b.status === "Pending" && (
                  <button
                    onClick={() => setSelected(b.id)}
                    className="btn-outline !px-4 !py-2 text-sm text-red-600"
                  >
                    <XCircle size={16} />
                    Cancel booking
                  </button>
                )}
              </article>
            );
          })
        ) : (
          <EmptyState
            title="No bookings on your calendar yet"
            text="Find a studio you love and request your first creative session."
            href="/studios"
            label="Discover studios"
          />
        )}
      </div>
      {selected && (
        <ConfirmDialog
          title="Cancel this booking?"
          description="Your pending booking request will be marked as cancelled."
          confirmLabel="Cancel booking"
          onCancel={() => setSelected(null)}
          onConfirm={() => {
            cancelBooking(selected);
            setSelected(null);
          }}
        />
      )}
    </div>
  );
}
export default function MyBookings() {
  return (
    <Guard>
      <Content />
    </Guard>
  );
}
