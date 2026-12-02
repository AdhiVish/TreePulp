import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { BRAND, SERVICES } from "@/data/site";
import { Seo } from "@/lib/ui";
import { Chars, GridOverlay } from "@/components/cine/Chrome";
import { startStage } from "@/components/cine/stage";

/*
 * Cinematic home: a tree made of points of light on a black stage, circled by
 * the camera as you scroll a 500vh page. Four chapters fade in at scroll milestones:
 * Rooted Authority → Earned Links → Every Market → Grow Upward.
 * Canvas + overlay are fixed; the tall spacer only provides the scroll.
 */

const seo = SERVICES[0];
const intl = SERVICES.find((s) => s.slug === "international-multilingual-seo") ?? SERVICES[0];

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!rootRef.current || !canvasRef.current) return;
    document.documentElement.classList.add("cine-home");
    const stop = startStage({ canvas: canvasRef.current, root: rootRef.current });
    return () => {
      stop();
      document.documentElement.classList.remove("cine-home");
    };
  }, []);

  return (
    <div ref={rootRef} className="cine">
      <Seo
        title="TREE PULP & CO | International SEO & Editorial Link Building Agency"
        description={BRAND.tagline}
        path="/"
      />

      <div className="cinematic-container">
        <div className="slide" id="slide-1">
          <h1 className="slide-title">
            <Chars lines={["Rooted", "Authority"]} />
          </h1>
          <div className="desc-row">
            <p className="slide-desc col-1">
              {BRAND.tagline} Authority that grows from the roots up — patient, earned and built to last.
            </p>
            <p className="slide-desc col-2">
              Backlinks placed within editorially reviewed content on established, topically relevant publications — never on link
              farms or networks. For SaaS, cybersecurity, VPN, privacy and fintech brands.
            </p>
          </div>
        </div>

        <div className="slide" id="slide-2">
          <h2 className="slide-title">
            <Chars lines={["Earned", "Links"]} />
          </h2>
          <div className="slide-desc">
            <p>
              Every placement is researched, pitched and verified by hand — publication, anchor, target page, link attributes and live
              status, recorded in one clear report.
            </p>
            <Link to={`/services/${seo.slug}`} className="slide-link">
              {seo.name} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <div className="slide" id="slide-3">
          <h2 className="slide-title">
            <Chars lines={["Every Market"]} />
          </h2>
          <div className="slide-desc">
            <p>
              Native visibility across {BRAND.markets.slice(0, -1).join(", ")} and the {BRAND.markets.at(-1)} — with outreach and content
              coordinated in each publisher's own language.
            </p>
            <Link to={`/services/${intl.slug}`} className="slide-link">
              {intl.name} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <div className="slide" id="slide-4">
          <h2 className="slide-title">
            <Chars lines={["Grow Upward"]} />
          </h2>
          <div className="slide-desc">
            <p>
              Ready to strengthen your digital authority? Tell us about your markets and goals, and we'll come back with a clear, honest
              plan — no fixed packages, no inflated promises.
            </p>
            <div className="slide-ctas">
              <Link to="/contact" className="contact-btn">
                Discuss your project <span className="btn-circle" />
              </Link>
              <Link to="/services" className="slide-link">
                Explore all services <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* chapter 2 "image": the format of a placement record */}
      <div className="slide-image-mask" id="slide-2-img" aria-hidden>
        <div className="record">
          <p className="record-tag">Placement record · sample format</p>
          <dl>
            {[
              ["Publication", "Technology publication"],
              ["Anchor", "Planned & verified"],
              ["Target page", "/your-page"],
              ["Attributes", "Editorial · contextual"],
              ["Status", "Checked after publication"],
            ].map(([k, v]) => (
              <div key={k} className="record-row">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="record-root" />
        </div>
      </div>

      <GridOverlay dashes />
      <canvas ref={canvasRef} id="webgl" aria-hidden />
      <div className="cine-scroll" aria-hidden />
    </div>
  );
}
