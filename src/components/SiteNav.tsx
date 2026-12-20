import {Phone} from "lucide-react";
﻿import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Globe2, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { countries, setCountry, useCountry } from "@/lib/region";

const menus = [
  [
    "Services",
    [
      ["All services", "/technology"],
      ["Managed IT", "/services/managed-it"],
      ["Cybersecurity", "/services/cyber-security"],
      ["Cloud services", "/services/cloud"],
      ["Custom software", "/services/custom-software"],
      ["Marketing", "/marketing"],
    ],
  ],
  [
    "Resources",
    [
      ["Guides", "/resources"],
      ["Insights", "/insights"],
      ["Blog", "/blog"],
      ["Project examples", "/case-studies"],
      ["Project estimator", "/project-estimator"],
      ["Request an audit", "/request-audit"],
    ],
  ],
  [
    "Company",
    [
      ["About Dastute", "/about"],
      ["Trust Centre", "/trust-centre"],
      ["Team", "/team"],
      ["How we work", "/process"],
      ["Careers", "/careers"],
    ],
  ],
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const country = useCountry();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const header = useRef<HTMLElement>(null);
  function close() {
    setOpen(false);
    setActive("");
  }
  useEffect(close, [path]);
  useEffect(() => {
    if (!open && !active) return;
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (active) {
        header.current
          ?.querySelector<HTMLButtonElement>(
            '[aria-controls="menu-' + active + '"]',
          )
          ?.focus();
        setActive("");
      } else {
        close();
        header.current?.querySelector<HTMLButtonElement>(".ds-toggle")?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [active, open]);
  return (
    <header
      className="ds-header"
      ref={header}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          close();
      }}
    >
      <a className="ds-skip" href="#main">
        Skip to content
      </a>
      <div className="ds-nav">
        <Link
          to="/"
          aria-label="Dastute home"
          className="ds-brand"
          onClick={close}
        >
          <svg viewBox="0 0 36 36" width="27" aria-hidden="true">
            <path
              fill="#087bea"
              d="M2 2h14a16 16 0 0 1 0 32H2l6-8h8a8 8 0 1 0 0-16H8Z"
            />
            <path fill="#4bb7ff" d="M2 12h10l5 6-5 6H2l5-6Z" />
          </svg>
          DASTUTE
        </Link>
        <button
          type="button"
          className="ds-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="primary"
          aria-expanded={open}
          onClick={() => {
            setActive("");
            setOpen(!open);
          }}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav id="primary" data-open={open} aria-label="Main">
          {menus.map(([title, items]) => (
            <div className="ds-group" key={title}>
              {title === "Resources" && (
                <Link to="/products" onClick={close}>
                  Products
                </Link>
              )}
              {title === "Company" && (
                <Link to="/pricing" onClick={close}>
                  Pricing
                </Link>
              )}
              <div className="ds-sub">
                <button
                  type="button"
                  aria-controls={"menu-" + title}
                  aria-expanded={active === title}
                  onClick={() => setActive(active === title ? "" : title)}
                >
                  {title}
                  <ChevronDown size={14} />
                </button>
                <div
                  className="ds-panel"
                  id={"menu-" + title}
                  hidden={active !== title}
                >
                  {items.map(([name, url]) => (
                    <Link key={url} to={url} onClick={close}>
                      {name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <Link
            className="ds-mobile-contact"
            to="/contact"
            hash="enquiry"
            onClick={close}
          >
            Contact us
          </Link>
        </nav>
        <div className="ds-tools">
          <a className="ds-call" href="tel:+447423021644" aria-label="Call Dastute on +44 7423 021644"><Phone size={17} /><span>+44 7423 021644</span></a>
          <div className="ds-regions">
            <button
              type="button"
              className="ds-region"
              aria-label={"Location: " + countries[country]}
              aria-expanded={active === "Region"}
              aria-controls="menu-Region"
              onClick={() => {
                setOpen(false);
                setActive(active === "Region" ? "" : "Region");
              }}
            >
              <Globe2 size={21} />
              <span>{countries[country]}</span>
              <ChevronDown size={14} />
            </button>
            <div
              className="ds-panel"
              hidden={active !== "Region"}
              id="menu-Region"
            >
              {(["GB", "IN", "SG"] as const).map((code) => (
                <button
                  type="button"
                  key={code}
                  aria-pressed={country === code}
                  onClick={(e) => {
                    setCountry(code);
                    setActive("");
                    e.currentTarget
                      .closest(".ds-regions")
                      ?.querySelector<HTMLButtonElement>(".ds-region")
                      ?.focus();
                  }}
                >
                  {countries[code]}
                  <span>{country === code ? "✓" : code}</span>
                </button>
              ))}
            </div>
          </div>
          <Link className="ds-contact-action" to="/contact" hash="enquiry" onClick={close}>
            Contact us
          </Link>
        </div>
      </div>
    </header>
  );
}
