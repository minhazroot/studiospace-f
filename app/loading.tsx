import { SkeletonGrid } from "@/components/Shared";
export default function Loading() {
  return (
    <div className="container-page py-16">
      <div className="mb-10 h-10 w-64 animate-pulse rounded-xl bg-[#e4e9df] dark:bg-[#29362a]" />
      <SkeletonGrid />
    </div>
  );
}
