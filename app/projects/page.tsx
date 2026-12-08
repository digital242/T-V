import PageHeader from "@/components/PageHeader";
import ProjectsGallery from "@/components/ProjectsGallery";
import RfqBand from "@/components/RfqBand";
import { allProjects, projectFilters } from "@/data/products";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Reference Projects | THERMODRAIN Tanks & Vessels",
  description:
    "Reference installations of FRP, dual laminate and fluoropolymer-lined tanks, vessels, piping, ducting, towers and scrubbers, with capacity, dimensions and MOC.",
  path: "/projects",
});

export default function ProjectsPage() {
  const cards = allProjects();
  return (
    <>
      <PageHeader crumbs={[{ href: "/projects", label: "Projects" }]} title="Reference projects">
        <p className="text-grey">Supplied equipment with specification and material of construction. Select a product family to filter.</p>
      </PageHeader>
      <section aria-label="Project gallery" className="wrap mt-14 mb-24">
        <ProjectsGallery cards={cards} filters={projectFilters} />
      </section>
      <RfqBand />
    </>
  );
}
