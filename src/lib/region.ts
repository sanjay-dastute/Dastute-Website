import { useSyncExternalStore } from "react";

export const countries = {
  GB: "United Kingdom",
  IN: "India",
  SG: "Singapore",
} as const;
type Country = keyof typeof countries;
export type Region = "in" | "intl";
export type Localised = string | Record<Region, string>;

let country: Country = "GB";
let currency: Region | undefined;
let started = false;
let chosen = false;
const listeners = new Set<() => void>();
function notify() {
  listeners.forEach((fn) => fn());
}
function valid(code: unknown): code is Country {
  return code === "GB" || code === "IN" || code === "SG";
}
function detect() {
  if (started) return;
  started = true;
  try {
    const previous = localStorage.getItem("dastute-currency");
    if (previous === "in" || previous === "intl") currency = previous;
    const saved =
      localStorage.getItem("dastute-country") ??
      sessionStorage.getItem("dastute-geo-country");
    if (valid(saved)) {
      country = saved;
      notify();
      return;
    }
  } catch {
    /* Storage can be unavailable. */
  }
  fetch("/api/geo")
    .then((r) => r.json())
    .then((data) => {
      if (chosen) return;
      country = valid(data.country) ? data.country : "GB";
      try {
        sessionStorage.setItem("dastute-geo-country", country);
      } catch {
        /* Session only. */
      }
      notify();
    })
    .catch(() => {});
}
function subscribe(fn: () => void) {
  listeners.add(fn);
  detect();
  return () => {
    listeners.delete(fn);
  };
}
export function setCountry(next: Country) {
  chosen = true;
  country = next;
  currency = undefined;
  try {
    localStorage.setItem("dastute-country", next);
    localStorage.removeItem("dastute-currency");
  } catch {
    /* Session only. */
  }
  notify();
}
export function setRegion(next: Region) {
  currency = next;
  try {
    localStorage.setItem("dastute-currency", next);
  } catch {
    /* Session only. */
  }
  notify();
}
export function useCountry() {
  return useSyncExternalStore(
    subscribe,
    () => country,
    () => "GB" as const,
  );
}
export function useRegion(): Region {
  return useSyncExternalStore(
    subscribe,
    () => currency ?? (country === "IN" ? "in" : "intl"),
    () => "intl" as const,
  );
}
export function useLocalise() {
  const r = useRegion();
  return (v: Localised) => (typeof v === "string" ? v : v[r]);
}
