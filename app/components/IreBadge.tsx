"use client";

import { Users } from "lucide-react";
import { useIre } from "@/lib/useIre";

interface IreBadgeProps {
  lugarId: string;
  className?: string;
}

export default function IreBadge({ lugarId, className = "" }: IreBadgeProps) {
  const { count } = useIre(lugarId);
  if (count === 0) return null;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-amber-900/90 shadow-sm ${className}`}
      title={`${count} ${count === 1 ? "persona irá" : "personas irán"}`}
    >
      <Users className="h-3.5 w-3.5" aria-hidden />
      {count} {count === 1 ? "irá" : "irán"}
    </span>
  );
}
