import SkeletonCard from "@/components/SkeletonCard";

export default function Loading() {
  return (
    <div className="grid gap-4 p-6">
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </div>
  );
}