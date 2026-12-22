import { createFileRoute } from "@tanstack/react-router";
import { TextileErp, TEXTILE_DESCRIPTION, TEXTILE_FAQS, TEXTILE_TITLE } from "@/components/TextileErp";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildSoftwareAppJsonLd,
  buildStandardPageHead,
} from "@/lib/seo";

const path = "/products/erp";

export const Route = createFileRoute("/products_/erp")({
  head: () => ({
    ...buildStandardPageHead({ title: TEXTILE_TITLE, description: TEXTILE_DESCRIPTION, path }),
    meta: [
      ...buildStandardPageHead({ title: TEXTILE_TITLE, description: TEXTILE_DESCRIPTION, path }).meta,
      {
        name: "keywords",
        content:
          "textile ERP, garment ERP, spinning mill ERP, weaving ERP, dyeing ERP, job work software, textile manufacturing software, GST textile invoicing",
      },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(path, TEXTILE_FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildSoftwareAppJsonLd({
            name: "Dastute Textile-ERP",
            description: TEXTILE_DESCRIPTION,
            applicationCategory: "BusinessApplication",
            path,
          }),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "Dastute Textile-ERP", path },
          ]),
        ),
      },
    ],
  }),
  component: TextileErp,
});
