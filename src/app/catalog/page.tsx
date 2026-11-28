import type { Metadata } from "next";
import { Chapter } from "@/components/chapter";
import { CatalogBrowser } from "@/components/catalog-browser";

export const metadata: Metadata = {
  title: "The catalog",
  description:
    "Sixteen stars, nebulae, and galaxies worth knowing by name, with a search and a filter.",
};

export default function CatalogPage() {
  return (
    <Chapter
      plate="Plate 04 · Sixteen, chosen, not complete"
      title="A short log of things with names."
      lede="Gaia has positions for nearly two billion stars. A field guide that tried to be a census would be a database with no sentences. These sixteen are here because each one teaches a habit of the sky: nearness, death, birth, or the fact that another galaxy can be visible without a telescope."
    >
      <CatalogBrowser />
    </Chapter>
  );
}
