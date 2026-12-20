import { Link } from "@tanstack/react-router";
import { OfferingMap } from "./OfferingMap";

export function IndustryScenes() {
  return (
    <section className="industry-scenes ds-wrap ds-block">
      <p className="ds-kicker">Across all industries</p>
      <h2>Technology for every sector</h2>
      <p>
        We work with businesses in every industry, from retail, education and
        hospitality to logistics, professional services and construction. Start
        with the challenge your team faces.
      </p>
      <OfferingMap />
      <div className="sector-links">
        <span>Explore sector guides</span>
        <Link to="/industries/healthcare">Healthcare ↗</Link>
        <Link to="/industries/fintech">Fintech ↗</Link>
        <Link to="/industries/manufacturing">Manufacturing ↗</Link>
        <Link to="/contact" hash="enquiry">
          Discuss your industry ↗
        </Link>
      </div>
    </section>
  );
}
