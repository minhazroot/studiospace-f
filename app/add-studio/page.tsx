"use client";
import { Guard } from "@/components/Shared";
import StudioForm from "@/components/StudioForm";
export default function AddStudio() {
  return (
    <Guard>
      <div className="container-page max-w-5xl py-14">
        <p className="eyebrow">Share your space</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight">
          List a creative studio.
        </h1>
        <p className="mt-3 muted">
          Give creators the details they need to imagine what they can make
          here.
        </p>
        <StudioForm />
      </div>
    </Guard>
  );
}
