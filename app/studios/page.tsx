"use client";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { categories } from "@/lib/types";
import { EmptyState, StudioCard } from "@/components/Shared";
function StudiosContent() {
  const params = useSearchParams();
  const { studios } = useApp();
  const [query, setQuery] = useState(""),
    [category, setCategory] = useState(params.get("category") || "All spaces"),
    [sort, setSort] = useState("featured"),
    [max, setMax] = useState(500);
  const filtered = useMemo(() => {
    let data = studios.filter(
      (s) =>
        (category === "All spaces" || s.category === category) &&
        s.rate <= max &&
        `${s.title} ${s.location} ${s.category}`
          .toLowerCase()
          .includes(query.toLowerCase()),
    );
    if (sort === "price-low") data = [...data].sort((a, b) => a.rate - b.rate);
    if (sort === "price-high") data = [...data].sort((a, b) => b.rate - a.rate);
    if (sort === "rating") data = [...data].sort((a, b) => b.rating - a.rating);
    return data;
  }, [studios, category, query, sort, max]);
  return (
    <>
      <div className="bg-[#eaf0e0] py-16 dark:bg-[#26372b]">
        <div className="container-page">
          <p className="eyebrow">Find your perfect setting</p>
          <h1 className="mt-3 text-4xl font-bold tracking-[-.06em] sm:text-6xl">
            Explore creative spaces.
          </h1>
          <p className="mt-4 max-w-2xl text-lg muted">
            Inspiring studios for every idea, shoot, sound and creative
            ambition.
          </p>
        </div>
      </div>
      <div className="container-page py-12">
        <div className="surface grid gap-5 rounded-3xl border soft-border p-5 shadow-sm lg:grid-cols-[1fr_210px_180px] lg:items-end">
          <div>
            <label className="field-label" htmlFor="studio-search">
              Search spaces or locations
            </label>
            <div className="relative">
              <Search size={18} className="absolute left-4 top-3.5 muted" />
              <input
                id="studio-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="input pl-11"
                placeholder="Try 'Brooklyn' or 'podcast'"
              />
            </div>
          </div>
          <div>
            <label className="field-label" htmlFor="max-price">
              Max hourly rate: ${max}
            </label>
            <input
              id="max-price"
              className="w-full accent-[#657f4a]"
              type="range"
              min="40"
              max="500"
              step="10"
              value={max}
              onChange={(e) => setMax(Number(e.target.value))}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="sort">
              Sort by
            </label>
            <select
              id="sort"
              className="input"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="rating">Highest rated</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </div>
        </div>
        <div className="mt-7 flex flex-wrap gap-2">
          {["All spaces", ...categories].map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition ${category === c ? "border-[#243727] bg-[#243727] text-white dark:border-[#d6f47d] dark:bg-[#d6f47d] dark:text-[#243727]" : "soft-border hover:border-[#8ca775]"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-12 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Available studios</h2>
            <p className="mt-1 text-sm muted">
              {filtered.length} creative{" "}
              {filtered.length === 1 ? "space" : "spaces"} found
            </p>
          </div>
          <SlidersHorizontal className="muted" size={21} />
        </div>
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.length ? (
            filtered.map((s) => <StudioCard studio={s} key={s.id} />)
          ) : (
            <EmptyState
              title="No spaces match just yet"
              text="Try changing the category, adjusting the rate, or using a different search term."
            />
          )}
        </div>
        {!filtered.length && (
          <button
            onClick={() => {
              setQuery("");
              setCategory("All spaces");
              setMax(500);
            }}
            className="btn-outline mt-5"
          >
            <X size={17} />
            Clear filters
          </button>
        )}
      </div>
    </>
  );
}
export default function StudiosPage() {
  return (
    <Suspense
      fallback={<div className="container-page py-20">Loading studios…</div>}
    >
      <StudiosContent />
    </Suspense>
  );
}
