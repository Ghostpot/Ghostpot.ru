import { useState } from "react";
import { media } from "@/data/content";

export function Shot({
  src,
  alt,
  className,
  priority = false,
  fallback,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallback?: string;
}) {
  const [which, setWhich] = useState<"main" | "fallback" | "none">(src ? "main" : fallback ? "fallback" : "none");
  const shown = which === "main" ? src : which === "fallback" ? fallback ?? "" : "";
  if (!shown) {
    return (
      <div className={`ph ${className ?? ""}`} aria-hidden="true">
        {(alt || "Л").slice(0, 1)}
      </div>
    );
  }
  return (
    <img
      src={media(shown)}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => {
        if (which === "main" && fallback && fallback !== src) setWhich("fallback");
        else setWhich("none");
      }}
    />
  );
}

export function markHot(mark: string) {
  return mark === "Сейчас" || mark === "Книга" || mark === "В эфире";
}
