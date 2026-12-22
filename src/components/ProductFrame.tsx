import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export function ProductTrail({ name }: { name: string }) {
  return (
    <nav aria-label="Breadcrumb" className="product-trail">
      <Link to="/products">
        <ArrowLeft size={16} aria-hidden="true" />
        Products
      </Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{name}</span>
    </nav>
  );
}

export function ProductActions({
  flow,
  centered,
}: {
  flow?: boolean;
  centered?: boolean;
}) {
  return (
    <div
      className={
        "ds-actions product-actions" + (centered ? " justify-center" : "")
      }
    >
      <Link to="/contact" hash="enquiry" className="ds-button">
        Request a demo
      </Link>
      <Link to="/contact">
        Talk to a specialist <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
      {flow && <a href="#flow">See the product flow ↓</a>}
    </div>
  );
}
