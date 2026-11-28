"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ImagePlus, Save, Check } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { amenityOptions, categories, Category, Studio } from "@/lib/types";
import { toast } from "sonner";
export default function StudioForm({ existing }: { existing?: Studio }) {
  const { user, createStudio, updateStudio } = useApp(),
    router = useRouter(),
    [title, setTitle] = useState(existing?.title || ""),
    [category, setCategory] = useState<Category>(
      existing?.category || "Photo Studio",
    ),
    [rate, setRate] = useState(existing?.rate?.toString() || ""),
    [deposit, setDeposit] = useState(existing?.deposit?.toString() || ""),
    [capacity, setCapacity] = useState(existing?.capacity?.toString() || ""),
    [location, setLocation] = useState(existing?.location || ""),
    [image, setImage] = useState(existing?.image || ""),
    [gallery, setGallery] = useState(
      existing?.gallery?.slice(1).join("\n") || "",
    ),
    [amenities, setAmenities] = useState<string[]>(existing?.amenities || []),
    [overview, setOverview] = useState(existing?.overview || ""),
    [uploading, setUploading] = useState(false);
  async function upload(file: File) {
    const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
    if (!key) {
      toast.info(
        "Add NEXT_PUBLIC_IMGBB_API_KEY to enable image uploads. An image URL works now.",
      );
      return;
    }
    setUploading(true);
    try {
      const form = new FormData();
      form.append("image", file);
      const response = await fetch(
        `https://api.imgbb.com/1/upload?key=${encodeURIComponent(key)}`,
        { method: "POST", body: form },
      );
      const json = await response.json();
      if (!response.ok || !json.data?.url)
        throw new Error(json.error?.message || "Upload failed");
      setImage(json.data.url);
      toast.success("Image uploaded successfully");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Unable to upload image",
      );
    } finally {
      setUploading(false);
    }
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    if (!image || !image.startsWith("http")) {
      toast.error("Please provide a valid image URL");
      return;
    }
    if (amenities.length === 0) {
      toast.error("Select at least one amenity");
      return;
    }
    if (Number(rate) <= 0 || Number(deposit) < 0 || Number(capacity) < 1) {
      toast.error("Enter valid pricing and capacity");
      return;
    }
    const s: Studio = {
      id: existing?.id || crypto.randomUUID(),
      title: title.trim(),
      category,
      rate: Number(rate),
      deposit: Number(deposit),
      capacity: Number(capacity),
      location: location.trim(),
      image,
      gallery: [
        image,
        ...gallery
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      ],
      amenities,
      overview: overview.trim(),
      ownerName: user.name,
      ownerEmail: user.email,
      rating: existing?.rating || 0,
      reviews: existing?.reviews || 0,
    };
    if (existing) updateStudio(s);
    else createStudio(s);
    router.push("/my-listings");
  }
  return (
    <form
      onSubmit={submit}
      className="surface mt-9 rounded-3xl border soft-border p-6 shadow-sm sm:p-9"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="field-label" htmlFor="studio-title">
            Studio title *
          </label>
          <input
            id="studio-title"
            className="input"
            required
            minLength={5}
            maxLength={90}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. The Daylight Studio"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="studio-category">
            Studio category *
          </label>
          <select
            id="studio-category"
            className="input"
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
          >
            {categories.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="studio-location">
            Location / address *
          </label>
          <input
            id="studio-location"
            className="input"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City, State or full address"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="studio-rate">
            Hourly rate (USD) *
          </label>
          <input
            id="studio-rate"
            className="input"
            required
            type="number"
            min="1"
            step="1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="85"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="studio-deposit">
            Security deposit (USD) *
          </label>
          <input
            id="studio-deposit"
            className="input"
            required
            type="number"
            min="0"
            step="1"
            value={deposit}
            onChange={(e) => setDeposit(e.target.value)}
            placeholder="100"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="studio-capacity">
            Max capacity *
          </label>
          <input
            id="studio-capacity"
            className="input"
            required
            type="number"
            min="1"
            max="10000"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            placeholder="12"
          />
        </div>
        <div>
          <label className="field-label">Host name</label>
          <input
            className="input opacity-70"
            readOnly
            value={user?.name || ""}
          />
        </div>
        <div className="md:col-span-2">
          <label className="field-label">Host email (read-only)</label>
          <input
            className="input opacity-70"
            readOnly
            value={user?.email || ""}
          />
        </div>
        <div className="md:col-span-2">
          <label className="field-label" htmlFor="studio-image">
            Cover image URL *
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="studio-image"
              className="input flex-1"
              required
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://images.example.com/studio.jpg"
            />
            <label className="btn-outline cursor-pointer whitespace-nowrap">
              <ImagePlus size={18} />
              {uploading ? "Uploading…" : "Upload image"}
              <input
                className="sr-only"
                accept="image/*"
                type="file"
                disabled={uploading}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) upload(file);
                }}
              />
            </label>
          </div>
          {image && (
            <img
              src={image}
              alt="Studio cover preview"
              className="mt-4 h-44 w-full rounded-2xl object-cover sm:w-72"
            />
          )}
        </div>
        <div className="md:col-span-2">
          <label className="field-label" htmlFor="studio-gallery">
            Extra gallery image URLs (one per line)
          </label>
          <textarea
            id="studio-gallery"
            className="input min-h-24"
            value={gallery}
            onChange={(e) => setGallery(e.target.value)}
            placeholder="https://images.example.com/studio-angle-2.jpg"
          />
        </div>
        <div className="md:col-span-2">
          <label className="field-label">Amenities *</label>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {amenityOptions.map((a) => (
              <label
                key={a}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm ${amenities.includes(a) ? "border-[#7e9b5c] bg-[#f0f5e8] dark:bg-[#344535]" : "soft-border"}`}
              >
                <input
                  type="checkbox"
                  className="accent-[#63804a]"
                  checked={amenities.includes(a)}
                  onChange={(e) =>
                    setAmenities((p) =>
                      e.target.checked ? [...p, a] : p.filter((x) => x !== a),
                    )
                  }
                />
                {a}
              </label>
            ))}
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="field-label" htmlFor="studio-overview">
            Detailed overview *
          </label>
          <textarea
            id="studio-overview"
            className="input min-h-36"
            required
            minLength={25}
            maxLength={3000}
            value={overview}
            onChange={(e) => setOverview(e.target.value)}
            placeholder="Describe your creative studio, the lighting, available equipment, ideal productions and what makes the space special."
          />
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-3 border-t soft-border pt-7">
        <button type="submit" className="btn-dark">
          <Save size={18} />
          {existing ? "Save changes" : "Publish studio listing"}
        </button>
        <button
          type="button"
          className="btn-outline"
          onClick={() => router.back()}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
