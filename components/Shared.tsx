"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import {
  Heart,
  MapPin,
  Star,
  ArrowUpRight,
  Camera,
  Trash2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { Studio } from "@/lib/types";
import { toast } from "sonner";
export function StudioCard({ studio }: { studio: Studio }) {
  const { saved, toggleSaved, user } = useApp();
  return (
    <article className="surface group flex h-full flex-col overflow-hidden rounded-[22px] border soft-border transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 overflow-hidden bg-[#e2e8df]">
        <img
          src={studio.image}
          alt={studio.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#263029]">
          {studio.category}
        </span>
        <button
          onClick={() => {
            if (!user) {
              toast.info("Log in to save studios");
              return;
            }
            toggleSaved(studio.id);
          }}
          aria-label={
            saved.includes(studio.id) ? "Remove from saved" : "Save studio"
          }
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white text-[#273029]"
        >
          <Heart
            size={18}
            fill={saved.includes(studio.id) ? "#eb645f" : "none"}
            color={saved.includes(studio.id) ? "#eb645f" : "currentColor"}
          />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3 text-xs muted">
          <span className="flex items-center gap-1">
            <MapPin size={14} />
            {studio.location}
          </span>
          <span className="flex items-center gap-1 font-bold text-[#20231f] dark:text-white">
            <Star size={14} fill="#e8b763" color="#e8b763" />
            {studio.rating.toFixed(1)}
          </span>
        </div>
        <h3 className="mt-3 text-xl font-bold tracking-tight">
          {studio.title}
        </h3>
        <div className="mt-auto flex items-center justify-between border-t soft-border pt-5 mt-5">
          <p className="text-xl font-extrabold">
            ${studio.rate}
            <span className="text-sm font-normal muted"> / hr</span>
          </p>
          <Link
            className="inline-flex items-center gap-1 text-sm font-bold text-[#5d7840] dark:text-[#d6f47d]"
            href={`/studios/${studio.id}`}
          >
            View details <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
}
export function SectionIntro({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <div>
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="section-title max-w-2xl">{title}</h2>
      {sub && <p className="mt-4 max-w-2xl leading-7 muted">{sub}</p>}
    </div>
  );
}
export function EmptyState({
  title,
  text,
  href,
  label,
}: {
  title: string;
  text: string;
  href?: string;
  label?: string;
}) {
  return (
    <div className="surface col-span-full flex flex-col items-center rounded-[28px] border soft-border px-6 py-20 text-center">
      <div className="mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-[#e9efdd] text-[#5b704c]">
        <Camera size={28} />
      </div>
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="mt-2 max-w-md muted">{text}</p>
      {href && (
        <Link href={href} className="btn-dark mt-6">
          {label || "Explore studios"}
        </Link>
      )}
    </div>
  );
}
export function Guard({ children }: { children: ReactNode }) {
  const { ready, user } = useApp(),
    router = useRouter(),
    path = usePathname();
  useEffect(() => {
    if (ready && !user)
      router.replace(`/login?redirect=${encodeURIComponent(path)}`);
  }, [ready, user, path, router]);
  if (!ready || !user)
    return (
      <div className="container-page min-h-[60vh] py-20">
        <SkeletonGrid />
      </div>
    );
  return <>{children}</>;
}
export function SkeletonGrid() {
  return (
    <div className="grid animate-pulse gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => (
        <div
          key={i}
          className="h-80 rounded-2xl bg-[#e7e9e2] dark:bg-[#2d382f]"
        />
      ))}
    </div>
  );
}
export function ConfirmDialog({
  title,
  description,
  onCancel,
  onConfirm,
  confirmLabel = "Delete studio",
}: {
  title: string;
  description: string;
  onCancel: () => void;
  onConfirm: () => void;
  confirmLabel?: string;
}) {
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [onCancel]);
  return (
    <div
      role="presentation"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 px-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        className="surface w-full max-w-md rounded-3xl p-8 shadow-2xl"
      >
        <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-red-100 text-red-600">
          <Trash2 size={23} />
        </div>
        <h2 id="confirm-title" className="text-2xl font-bold">
          {title}
        </h2>
        <p className="mt-3 leading-6 muted">{description}</p>
        <div className="mt-7 flex justify-end gap-3">
          <button onClick={onCancel} className="btn-outline">
            Keep it
          </button>
          <button
            onClick={onConfirm}
            className="rounded-full bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
