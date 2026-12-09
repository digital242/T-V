"use client";

import Image from "next/image";
import { useState } from "react";
import { meta } from "@/lib/img";

type Props = {
  file: string;
  alt: string;
  sizes: string;
  /** CSS aspect-ratio of the frame, e.g. "4/3". Defaults to the image's own ratio. */
  ratio?: string;
  fit?: "cover" | "contain";
  /** Thin 1px frame on white, for cut-outs and renders */
  frame?: boolean;
  priority?: boolean;
  hover?: boolean;
  className?: string;
  imgClassName?: string;
  position?: string;
};

/**
 * next/image wrapper: blur placeholder behind, soft fade-in on load,
 * cover crops for site photos and uncropped `contain` for cut-outs.
 */
export default function Img({
  file,
  alt,
  sizes,
  ratio,
  fit = "cover",
  frame = false,
  priority = false,
  hover = false,
  className = "",
  imgClassName = "",
  position,
}: Props) {
  const m = meta(file);
  const [loaded, setLoaded] = useState(false);
  const aspect = ratio ?? `${m.width}/${m.height}`;
  return (
    <div
      className={`relative overflow-hidden ${frame ? "border border-rule bg-white" : "bg-panel"} ${fit === "contain" && !loaded && !priority ? "skeleton" : ""} ${className}`}
      style={{
        aspectRatio: aspect,
        backgroundImage: fit === "cover" && !loaded ? `url("${m.blur}")` : undefined,
        backgroundSize: "cover",
      }}
    >
      <Image
        src={m.src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        quality={priority ? 80 : 72}
        onLoad={() => setLoaded(true)}
        data-loaded={priority || loaded ? "true" : "false"}
        className={`${priority ? "" : "img-fade"} ${fit === "cover" ? "object-cover" : "object-contain"} ${
          frame && fit === "contain" ? "p-3" : ""
        } ${hover ? "transition-transform duration-200 ease-out group-hover:scale-[1.03]" : ""} ${imgClassName}`}
        style={position ? { objectPosition: position } : undefined}
      />
    </div>
  );
}
