"use client";

import Image from "next/image";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type CategoryCardProps = {
  title: string;
  description?: string;
  imageSrc?: string;
  full?: boolean;
  className?: string;
};

export default function CategoryCard({
  title,
  description,
  imageSrc,
  full = false,
  className,
}: CategoryCardProps) {
  return (
    <Card
      className={cn(
        "relative w-full overflow-hidden border-0 shadow-none transition-transform duration-150",
        full ? "h-full rounded-none" : "h-24 sm:h-28 rounded-none",
        className
      )}
    >
      {imageSrc ? (
        <Image src={imageSrc} alt={title} fill className="absolute inset-0 object-cover" />
      ) : (
        // Fallback con degradado herbal visible
        <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--herb-500)] to-[color:var(--gray-200)]" />
      )}

      {/* Tinte herbal para unificar la paleta */}
      <div className="absolute inset-0 bg-[color:var(--herb-400)]/25" />

      {/* Overlay para legibilidad del texto */}
      <div
        className={cn(
          "absolute inset-0",
          full
            ? "bg-[linear-gradient(to_bottom,rgba(0,0,0,0.20),rgba(0,0,0,0.55))]"
            : "bg-gradient-to-r from-black/35 via-black/25 to-black/15"
        )}
      />

      {/* Contenido */}
      <div
        className={cn(
          "relative z-10 h-full w-full text-white",
          full ? "px-6 py-8 flex items-center justify-center text-center" : "px-4 py-3 flex items-center"
        )}
      >
        <div className="drop-shadow-sm">
          <h3 className={cn(full ? "text-2xl font-bold tracking-tight" : "text-sm font-semibold leading-none tracking-tight")}>{title}</h3>
          {description && (
            <p className={cn("opacity-95", full ? "text-sm mt-2" : "text-[10px] mt-1 line-clamp-1")}>{description}</p>
          )}
        </div>
      </div>
    </Card>
  );
}
