"use client";

import { useObjectUrl } from "@/lib/hooks";

export default function Thumb({ blob, className = "", alt = "" }: { blob?: Blob | null; className?: string; alt?: string }) {
  const url = useObjectUrl(blob);
  if (!url) return <div className={`bg-line ${className}`} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={url} alt={alt} className={`object-cover ${className}`} />;
}
