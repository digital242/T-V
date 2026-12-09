import Image from "next/image";

/**
 * THERMODRAIN wordmark (cropped from the supplied logo files) with the
 * "TANKS & VESSELS" descriptor rebuilt in code: Inter 600, uppercase,
 * tracking 0.35em, ruled underneath the wordmark with a split red/yellow hairline.
 */
export default function Logo({ tone = "navy", width = 168 }: { tone?: "navy" | "white"; width?: number }) {
  const h = Math.round((width * 165) / 720);
  return (
    <span className="inline-flex flex-col select-none" style={{ width }}>
      <Image
        src={`/brand/wordmark-${tone}.png`}
        alt="THERMODRAIN®"
        width={width}
        height={h}
        priority={tone === "navy"}
        className="block h-auto w-full"
      />
      <span aria-hidden="true" className="mt-[5%] flex h-[2px] w-[92%]">
        <span className="h-full w-1/2 bg-red" />
        <span className="h-full w-1/2 bg-yellow" />
      </span>
      <span
        className={`mt-[4%] flex w-[92%] justify-between font-semibold leading-none ${tone === "white" ? "text-white" : "text-navy"}`}
        style={{ fontSize: Math.max(9, Math.round(width * 0.06)) }}
      >
        {"TANKS & VESSELS".split("").map((c, i) => (
          <span key={i} aria-hidden="true" className={c === " " ? "w-[0.5em]" : ""}>
            {c}
          </span>
        ))}
        <span className="sr-only">Tanks &amp; Vessels</span>
      </span>
    </span>
  );
}
