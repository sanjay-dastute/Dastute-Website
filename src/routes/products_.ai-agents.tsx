import { createFileRoute } from "@tanstack/react-router";
import { ProductDetail, productHead } from "@/components/ProductDetail";

export const Route = createFileRoute("/products_/ai-agents")({
  head: productHead("ai-agents"),
  component: () => <ProductDetail slug="ai-agents" />,
});
