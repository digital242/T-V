import Breadcrumbs, { type Crumb } from "./Breadcrumbs";

export default function PageHeader({ crumbs, title, children }: { crumbs: Crumb[]; title: string; children?: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <header className="wrap grid-12 mt-8 gap-y-6 lg:mt-12">
        <h1 className="col-span-12 lg:col-span-5">{title}</h1>
        {children && <div className="col-span-12 space-y-4 lg:col-span-6 lg:col-start-7 lg:pt-3">{children}</div>}
      </header>
    </>
  );
}
