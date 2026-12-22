import { createFileRoute } from "@tanstack/react-router";
import { ProductDetail, productHead } from "@/components/ProductDetail";

export const Route = createFileRoute("/products_/wms")({
  head: productHead("wms"),
  component: () => <ProductDetail slug="wms" />,
});
