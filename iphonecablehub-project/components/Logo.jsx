import { Cable } from "lucide-react";

export default function Logo({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-ink text-white">
        <Cable className="h-[18px] w-[18px]" aria-hidden="true" />
      </span>
      <span className="text-[17px] tracking-tight">
        <span className="font-bold text-ink">iPhone</span>
        <span className="font-medium text-graphite">CableHub</span>
      </span>
    </span>
  );
}
