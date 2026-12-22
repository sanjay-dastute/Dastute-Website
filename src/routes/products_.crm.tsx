import { createFileRoute } from "@tanstack/react-router";
import { ProductDetail, productHead } from "@/components/ProductDetail";

export const Route = createFileRoute("/products_/crm")({
  head: productHead("crm"),
  component: () => <ProductDetail slug="crm" />,
});
