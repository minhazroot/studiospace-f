"use client";
import { useState } from "react";
import { X, CalendarDays, Clock3 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { Studio } from "@/lib/types";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
export default function BookingModal({
  studio,
  onClose,
}: {
  studio: Studio;
  onClose: () => void;
}) {
  const { user, createBooking, bookings } = useApp(),
    router = useRouter();
  const [date, setDate] = useState(""),
    [start, setStart] = useState("10:00"),
    [end, setEnd] = useState("12:00");
  const hours =
    (new Date(`2000-01-01T${end}:00`).getTime() -
      new Date(`2000-01-01T${start}:00`).getTime()) /
    3600000;
  const valid = Number.isFinite(hours) && hours > 0;
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) {
      toast.info("Please log in to book a space");
      router.push(
        `/login?redirect=${encodeURIComponent(`/studios/${studio.id}`)}`,
      );
      return;
    }
    if (
      !date ||
      new Date(`${date}T00:00:00`).getTime() <
        new Date(new Date().toDateString()).getTime()
    ) {
      toast.error("Please select a current or future date");
      return;
    }
    if (!valid) {
      toast.error("End time must be later than start time");
      return;
    }
    if (
      bookings.some(
        (b) =>
          b.studioId === studio.id &&
          b.date === date &&
          b.status === "Confirmed" &&
          start < b.end &&
          end > b.start,
      )
    ) {
      toast.error("These hours overlap an existing confirmed booking");
      return;
    }
    createBooking({
      id: crypto.randomUUID(),
      studioId: studio.id,
      userEmail: user.email,
      date,
      start,
      end,
      amount: hours * studio.rate,
      status: "Pending",
      createdAt: new Date().toISOString(),
    });
    onClose();
    router.push("/my-bookings");
  }
  return (
    <div
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101810]/75 px-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Book this studio"
        className="surface max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-7 shadow-2xl sm:p-9"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="eyebrow">Your creative session</p>
            <h2 className="mt-2 text-2xl font-bold">Book this workspace</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close booking dialog"
            className="rounded-full border soft-border p-2"
          >
            <X size={19} />
          </button>
        </div>
        <p className="mt-4 text-sm muted">
          {studio.title} · ${studio.rate} / hour
        </p>
        <form className="mt-7 space-y-5" onSubmit={submit}>
          <div>
            <label className="field-label" htmlFor="booking-date">
              Session date
            </label>
            <input
              id="booking-date"
              className="input"
              type="date"
              min={new Date().toLocaleDateString("en-CA")}
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="field-label" htmlFor="booking-start">
                Start time
              </label>
              <input
                id="booking-start"
                className="input"
                type="time"
                required
                value={start}
                onChange={(e) => setStart(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="booking-end">
                End time
              </label>
              <input
                id="booking-end"
                className="input"
                type="time"
                required
                value={end}
                onChange={(e) => setEnd(e.target.value)}
              />
            </div>
          </div>
          <div className="rounded-2xl bg-[#edf1e7] p-5 text-[#243124] dark:bg-[#334333] dark:text-white">
            <div className="flex justify-between text-sm">
              <span>Hourly rate</span>
              <span>${studio.rate}</span>
            </div>
            <div className="mt-3 flex justify-between text-sm">
              <span>Duration</span>
              <span>{valid ? hours : 0} hours</span>
            </div>
            <div className="mt-4 flex justify-between border-t border-[#c8d6ba] pt-4 font-bold">
              <span>Estimated total</span>
              <span className="text-xl">
                ${valid ? hours * studio.rate : 0}
              </span>
            </div>
            <p className="mt-2 text-xs opacity-70">
              Security deposit: ${studio.deposit}, subject to host terms.
            </p>
          </div>
          <p className="text-xs leading-5 muted">
            This creates a pending booking request. A confirmed reservation
            requires host approval. Server-side conflict validation will be
            added with the backend.
          </p>
          <button disabled={!valid} className="btn-dark w-full" type="submit">
            <CalendarDays size={18} />
            Request booking
          </button>
        </form>
      </div>
    </div>
  );
}
