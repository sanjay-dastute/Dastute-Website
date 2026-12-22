import { createFileRoute } from "@tanstack/react-router";
import { ProductDetail, productHead } from "@/components/ProductDetail";

export const Route = createFileRoute("/products_/commerce")({
  head: productHead("commerce"),
  component: () => <ProductDetail slug="commerce" />,
});
