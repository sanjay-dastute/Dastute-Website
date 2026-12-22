import { createFileRoute } from "@tanstack/react-router";
import { ProductDetail, productHead } from "@/components/ProductDetail";

export const Route = createFileRoute("/products_/hrms")({
  head: productHead("hrms"),
  component: () => <ProductDetail slug="hrms" />,
});
