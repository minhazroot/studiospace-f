"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { Guard } from "@/components/Shared";
import StudioForm from "@/components/StudioForm";
function EditContent() {
  const { id } = useParams<{ id: string }>(),
    { studios, user } = useApp();
  const studio = studios.find(
    (s) => s.id === id && s.ownerEmail === user?.email,
  );
  if (!studio)
    return (
      <div className="container-page py-24">
        <h1 className="text-2xl font-bold">
          This studio is not available for editing.
        </h1>
        <Link href="/my-listings" className="btn-dark mt-6">
          My listings
        </Link>
      </div>
    );
  return (
    <div className="container-page max-w-5xl py-14">
      <p className="eyebrow">Manage your listing</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">
        Edit your studio.
      </h1>
      <p className="mt-3 muted">
        Update your space details and keep creators informed.
      </p>
      <StudioForm existing={studio} />
    </div>
  );
}
export default function EditStudio() {
  return (
    <Guard>
      <EditContent />
    </Guard>
  );
}
