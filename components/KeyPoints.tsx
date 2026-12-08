type Point = { title?: string; text: string };

/** Lead-in columns (bold title + text) separated by hairlines, or a ruled list for short items. */
export default function KeyPoints({ points, title }: { points: Point[]; title?: string }) {
  const titled = points.every((p) => p.title);
  return (
    <div>
      {title && <h3 className="mb-6">{title}</h3>}
      {titled ? (
        <div className={`grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 ${points.length === 3 ? "lg:grid-cols-3" : points.length >= 4 ? "lg:grid-cols-4" : ""}`}>
          {points.map((p, i) => (
            <div key={i} className="border-t border-rule pt-4">
              <p className="text-[15px] leading-relaxed">
                <strong className="block font-semibold text-navy">{p.title}</strong>
                <span className="mt-1 block">{p.text}</span>
              </p>
            </div>
          ))}
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-x-6 border-t border-navy sm:grid-cols-2 lg:grid-cols-3">
          {points.map((p, i) => (
            <li key={i} className="border-b border-rule py-3 text-[15px]">
              {p.title && <strong className="font-semibold text-navy">{p.title}: </strong>}
              {p.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
