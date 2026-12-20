import { useEffect, useState, type CSSProperties } from "react";
import { MapPin, Phone } from "lucide-react";

export function OfficeSkyline() {
  return (
    <div className="office-skyline" aria-hidden="true">
      <svg viewBox="0 0 540 360" fill="none">
        <defs>
          <linearGradient id="building" x2="0" y2="1">
            <stop stopColor="#a3daff" />
            <stop offset="1" stopColor="#147bf3" />
          </linearGradient>
          <linearGradient id="sky" x2="0" y2="1">
            <stop stopColor="#f7fcff" />
            <stop offset="1" stopColor="#a9d6ff" />
          </linearGradient>
        </defs>
        <rect width="540" height="360" fill="url(#sky)" />
        <circle cx="413" cy="111" r="64" fill="#fff" opacity=".85" />
        <path
          d="M0 270V205H41V167H92V206H152V188H197V221H240V141H275V203H320V184H356V200H405V185H482V157H515V213H540V270"
          fill="#98caff"
        />
        <g fill="url(#building)" stroke="#116bd1" strokeWidth="2">
          <path d="M15 270V220H128V270M39 220V197H61V220M105 220V197H123V220" />
          <path d="M69 270V137L63 128H111L105 137V270ZM67 126L87 78L108 126ZM87 78V54" />
          <circle cx="87" cy="154" r="14" fill="white" />
          <path d="M87 145V154L95 157" />
          <path d="M200 270V249H208V225H217V201H225V178H234V156H241V135H251V116H270V135H281V156H288V178H296V201H305V225H314V249H322V270Z" />
          <path d="M372 270L390 132H409L396 270ZM424 270L432 132H451L448 270ZM481 270L474 132H493L505 270Z" />
          <path d="M365 117Q430 126 515 112L496 135H389Z" />
        </g>
        <path
          stroke="#eff9ff"
          strokeWidth="4"
          d="M82 188V265M94 188V265M231 186H291M223 209H299M215 233H307M242 162H281M401 142L386 263M442 142L436 263M484 142L494 263"
        />
        <path d="M15 270H525" stroke="#1562c6" strokeWidth="3" />
        <path
          id="flight"
          d="M86 60Q174 -4 260 80Q352 -5 441 66"
          stroke="#338aff"
          strokeDasharray="5 6"
          strokeWidth="2"
        />
        <circle
          className="sky-flight"
          r="6"
          fill="#126ef2"
          stroke="white"
          strokeWidth="3"
        />
        <g fill="#093570" fontSize="17" textAnchor="middle" fontWeight="650">
          <text x="87" y="316">
            UK
          </text>
          <text x="261" y="316">
            India
          </text>
          <text x="440" y="316">
            Singapore
          </text>
        </g>
      </svg>
    </div>
  );
}

/** Story told as chapters on a line that draws itself as the section scrolls into view. */
export function StoryTimeline({
  chapters,
}: {
  chapters: { label: string; text: string }[];
}) {
  return (
    <ol className="ab-story">
      {chapters.map((c, i) => (
        <li
          key={c.label}
          data-reveal="left"
          className="ab-chapter"
          style={{ "--i": i } as CSSProperties}
        >
          <span className="ab-chapter-dot" aria-hidden="true" />
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-emerald-600">
            {c.label}
          </p>
          <p className="mt-3 text-lg leading-relaxed text-slate-600">
            {c.text}
          </p>
        </li>
      ))}
    </ol>
  );
}

interface Office {
  region: string;
  offices: string[];
  phone: string;
  tz: string;
  hue: string;
}

/** Office cards with each office's live local time (rendered after mount to avoid SSR mismatch). */
export function OfficeCards({ offices }: { offices: Office[] }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {offices.map((loc, i) => {
        const time = now
          ? now.toLocaleTimeString("en-GB", {
              timeZone: loc.tz,
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            })
          : "--:--:--";
        const hour = now
          ? Number(
              now.toLocaleString("en-GB", {
                timeZone: loc.tz,
                hour: "2-digit",
                hour12: false,
              }),
            )
          : 12;
        const open = hour >= 9 && hour < 18;
        return (
          <article
            key={loc.region}
            data-reveal="rise"
            className="ab-office"
            style={{ "--hue": loc.hue, "--i": i } as CSSProperties}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="ab-pin">
                <MapPin aria-hidden="true" className="h-5 w-5" />
              </span>
              <span className={`ab-status ${open ? "is-open" : ""}`}>
                {open ? "Office hours" : "After hours"}
              </span>
            </div>
            <h3 className="mt-6 font-mono text-xs uppercase tracking-[0.25em] text-slate-500">
              {loc.region}
            </h3>
            <p className="ab-clock" aria-label={`Local time in ${loc.region}`}>
              {time}
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {loc.offices.map((o) => (
                <li
                  key={o}
                  className="flex items-center gap-2 font-medium text-slate-700"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: loc.hue }}
                  />
                  {o}
                </li>
              ))}
            </ul>
            <a
              href={`tel:${loc.phone.replace(/\s/g, "")}`}
              className="ab-phone"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              {loc.phone}
            </a>
          </article>
        );
      })}
    </div>
  );
}
