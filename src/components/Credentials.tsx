import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Building2, FileCheck2, ShieldCheck } from "lucide-react";
import { credentials } from "@/lib/credentials";

const icons = [ShieldCheck, FileCheck2, Building2];

export function Credentials({ full = false }: { full?: boolean }) {
  return (
    <section
      className="trust-proof"
      id="credentials"
      aria-label="Company credentials"
    >
      <div className="ds-wrap">
        <div className="trust-heading">
          <h2>
            {full
              ? "Verify our credentials"
              : "Security and company credentials"}
          </h2>
          {!full && (
            <Link to="/trust-centre">
              Trust Centre <ArrowUpRight size={18} />
            </Link>
          )}
        </div>
        <div className="trust-cards">
          {credentials.map(({ title, detail, url }, i) => {
            const Icon = icons[i];
            return (
              <a key={url} href={url}>
                <Icon size={28} aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </a>
            );
          })}
        </div>
        {full && (
          <p className="trust-note">
            Search for <strong>Dastute Technologies Limited</strong> in the
            Cyber Essentials register. Our ICO entry covers payment of the data
            protection fee. It does not certify UK GDPR compliance.
          </p>
        )}
      </div>
    </section>
  );
}
export function TrustLink() {
  return (
    <Link className="trust-short" to="/trust-centre">
      <ShieldCheck size={19} aria-hidden="true" />
      Cyber Essentials certified · ICO registered ZC180642{" "}
      <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
}
