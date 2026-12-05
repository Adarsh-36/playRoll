import { Loader2 } from "lucide-react";

export function Loader({ className = "" }) {
  return (
    <div className={`flex items-center justify-center py-12 ${className}`}>
      <Loader2 className="h-7 w-7 animate-spin text-zinc-400" />
    </div>
  );
}

export function FullPageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0F0F0F]">
      <Loader2 className="h-9 w-9 animate-spin text-white" />
    </div>
  );
}

export function VideoCardSkeleton() {
  return (
    <div className="animate-pulse p-2">
      <div className="aspect-video w-full rounded-lg bg-[#222222]" />
      <div className="mt-3 flex gap-3">
        <div className="h-8 w-8 rounded-full bg-[#222222] shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-4/5 rounded bg-[#222222]" />
          <div className="h-3 w-1/2 rounded bg-[#222222]" />
        </div>
      </div>
    </div>
  );
}

export default Loader;
