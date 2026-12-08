export default function SpecGrid({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((it) => (
        <div key={it.label} className="border-t border-navy pt-3">
          <dt className="label">{it.label}</dt>
          <dd className="tnum mt-1.5 text-[15px] leading-snug text-ink">{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}
