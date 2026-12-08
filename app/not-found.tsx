import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-28">
      <p className="label label-rule">Page not found</p>
      <h1 className="mt-5 max-w-[18ch]">We could not find that page.</h1>
      <p className="lead mt-6 text-grey">It may have moved. Try the product overview or send us your enquiry directly.</p>
      <div className="mt-8 flex flex-wrap gap-6">
        <Link href="/products" className="btn btn-primary">
          View products
        </Link>
        <Link href="/rfq" className="text-link self-center">
          Request a quote
        </Link>
      </div>
    </div>
  );
}
