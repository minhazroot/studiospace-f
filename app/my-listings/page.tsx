"use client";
import { useState } from "react";
import Link from "next/link";
import { Plus, MapPin, Edit3, Trash2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Guard, EmptyState, ConfirmDialog } from "@/components/Shared";
function ListingsContent() {
  const { user, studios, deleteStudio } = useApp(),
    [selected, setSelected] = useState<string | null>(null);
  const mine = studios.filter((s) => s.ownerEmail === user?.email);
  return (
    <div className="container-page py-14">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="eyebrow">Host dashboard</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            My studio listings.
          </h1>
          <p className="mt-3 muted">
            Manage your spaces, update details and keep your listings fresh.
          </p>
        </div>
        <Link href="/add-studio" className="btn-dark">
          <Plus size={19} />
          Add new studio
        </Link>
      </div>
      <div className="mt-9 grid gap-5">
        {mine.length ? (
          mine.map((s) => (
            <article
              key={s.id}
              className="surface flex flex-col gap-5 rounded-2xl border soft-border p-4 sm:flex-row sm:items-center"
            >
              <img
                src={s.image}
                className="h-44 w-full rounded-xl object-cover sm:h-32 sm:w-52"
                alt={s.title}
              />
              <div className="flex-1">
                <p className="eyebrow">{s.category}</p>
                <h2 className="mt-2 text-xl font-bold">{s.title}</h2>
                <p className="mt-2 flex items-center gap-1 text-sm muted">
                  <MapPin size={14} />
                  {s.location}
                </p>
                <p className="mt-3 text-sm font-bold">${s.rate} / hour</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/studios/${s.id}`}
                  className="btn-outline !px-4 !py-2 text-sm"
                >
                  View
                </Link>
                <Link
                  href={`/studios/edit/${s.id}`}
                  className="btn-outline !px-4 !py-2 text-sm"
                >
                  <Edit3 size={16} />
                  Edit
                </Link>
                <button
                  onClick={() => setSelected(s.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-red-300 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </article>
          ))
        ) : (
          <EmptyState
            title="Your creative portfolio starts here"
            text="No studios listed yet. Share your workspace with creators looking for their next inspiring location."
            href="/add-studio"
            label="List your first studio"
          />
        )}
      </div>
      {selected && (
        <ConfirmDialog
          title="Delete this studio?"
          description="This removes the listing from the frontend demo. This action cannot be undone."
          onCancel={() => setSelected(null)}
          onConfirm={() => {
            deleteStudio(selected);
            setSelected(null);
          }}
        />
      )}
    </div>
  );
}
export default function MyListings() {
  return (
    <Guard>
      <ListingsContent />
    </Guard>
  );
}
