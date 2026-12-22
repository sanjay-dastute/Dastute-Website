import { createFileRoute } from "@tanstack/react-router";
import { ProductDetail, productHead } from "@/components/ProductDetail";

export const Route = createFileRoute("/products_/hospitality")({
  head: productHead("hospitality"),
  component: () => <ProductDetail slug="hospitality" />,
});
