// Skeleton screen: shown instantly while a page that is not yet prefetched loads,
// in the same shape as the page (title, text, photo grid), so nothing jumps when it arrives.
export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading" className="wrap mt-10 mb-24">
      <div className="skeleton h-4 w-40" />
      <div className="skeleton mt-6 h-10 w-[min(560px,90%)]" />
      <div className="skeleton mt-3 h-10 w-[min(420px,70%)]" />
      <div className="skeleton mt-8 h-4 w-[min(640px,95%)]" />
      <div className="skeleton mt-2 h-4 w-[min(600px,90%)]" />
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i}>
            <div className="skeleton aspect-[4/3]" />
            <div className="skeleton mt-4 h-5 w-2/3" />
            <div className="skeleton mt-2 h-4 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
