import { imageMeta } from "@/data/image-meta";

export function meta(file: string) {
  const m = imageMeta[file];
  if (!m) throw new Error(`Unknown image: ${file}`);
  return { src: `/images/${file}`, ...m };
}

/** True for images that are 3D renders / cut-outs on white and should be shown uncropped. */
export function isCutout(file: string) {
  return CUTOUTS.has(file);
}

// Renders and cut-outs on white backgrounds (brief §10): storage-tank and tower
// renders, filter renders, flange guards, FEA models and the retouched horizontal tank.
const CUTOUTS = new Set<string>([
  "storage-tanks_x2_project-photo.jpg",
  "storage-tanks_06_catholyte-blowdown-tank.jpg",
  "storage-tanks_03_monochloro-acetic-acid-storage-tank.jpg",
  "storage-tanks_x15_project-photo.jpg",
  "frp-filters_01_frp-filter.jpg",
  "frp-filters_02_y-type-filter.jpg",
  "frp-filters_2a_3d-view.jpg",
  "gratings-flange-covers-hoods_05_flange-guards.jpg",
  "gratings-flange-covers-hoods_06_flange-guards.jpg",
  "gratings-flange-covers-hoods_07_flange-guards.jpg",
  "finite-element-analysis-fea_x1_fea-model.jpg",
  "finite-element-analysis-fea_x2_fea-model.jpg",
  "finite-element-analysis-fea_x3_fea-model.jpg",
  "finite-element-analysis-fea_x4_fea-model.jpg",
]);
