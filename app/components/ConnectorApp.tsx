"use client";

import { useState } from "react";

type Step = "connect" | "authorizing" | "connected";
type Tab = "products" | "health" | "plan";

const SCOPES = [
  { scope: "read_products", why: "Read the store catalog to build production plans" },
  { scope: "read_inventory", why: "Reflect what is in stock when planning shoots" },
  { scope: "read_content", why: "Pull store content and brand assets" },
];

const PRODUCTS = [
  { name: "Trailhead Jacket", price: "$148", sku: "TRL-JKT-01", tone: "#3d5a3e", initial: "T" },
  { name: "Summit Hoodie", price: "$92", sku: "SMT-HD-04", tone: "#425237", initial: "S" },
  { name: "Daybreak Tee", price: "$36", sku: "DAY-TEE-12", tone: "#bdc99a", initial: "D" },
  { name: "Range Cap", price: "$28", sku: "RNG-CAP-02", tone: "#6b6f66", initial: "R" },
  { name: "Field Tote", price: "$54", sku: "FLD-TOT-07", tone: "#d2b483", initial: "F" },
  { name: "Ridgeline Bottle", price: "$32", sku: "RDG-BTL-03", tone: "#2f4731", initial: "R" },
];

const CHECKS = [
  { label: "OAuth install (online token)", note: "Authorization code grant, token stored encrypted", status: "Ready" },
  { label: "Offline access token", note: "For background product sync after install", status: "Ready" },
  { label: "HMAC request verification", note: "Every request and callback signature checked", status: "Ready" },
  { label: "App Bridge session tokens", note: "Embedded auth inside Shopify admin", status: "Ready" },
  { label: "Webhook: app/uninstalled", note: "Cleans up store data on uninstall", status: "Subscribed" },
  { label: "GDPR: customers/data_request", note: "Mandatory compliance webhook", status: "Subscribed" },
  { label: "GDPR: customers/redact", note: "Mandatory compliance webhook", status: "Subscribed" },
  { label: "GDPR: shop/redact", note: "Mandatory compliance webhook", status: "Subscribed" },
  { label: "Product sync (create / update)", note: "Catalog stays in step with the store", status: "Active" },
  { label: "TLS / valid SSL certificate", note: "Required for App Store review", status: "Ready" },
];

const PLAN = [
  { scene: "Scene 01 — Trailhead", shots: "Hero pack shot of the Trailhead Jacket, 3 angles, natural light" },
  { scene: "Scene 02 — On the move", shots: "Summit Hoodie and Range Cap, walking b-roll, 60 and 24 fps" },
  { scene: "Scene 03 — Studio flatlay", shots: "Daybreak Tee and Field Tote, top-down, brand-green backdrop" },
];

function Stepper({ step }: { step: Step }) {
  const idx = step === "connect" ? 0 : step === "authorizing" ? 1 : 2;
  const labels = ["Connect", "Authorize", "Review-ready"];
  return (
    <div className="flex items-center gap-2">
      {labels.map((l, i) => (
        <div key={l} className="flex items-center gap-2">
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
              i <= idx ? "bg-forest text-cream" : "bg-line text-muted"
            }`}
          >
            {i < idx ? "✓" : i + 1}
          </span>
          <span className={`text-[12px] font-medium ${i <= idx ? "text-ink" : "text-muted"}`}>{l}</span>
          {i < labels.length - 1 && <span className="mx-1 h-px w-6 bg-line" />}
        </div>
      ))}
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-forest/10 px-2.5 py-1 text-[11px] font-semibold text-forest">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6L9 17l-5-5" />
      </svg>
      {status}
    </span>
  );
}

export default function ConnectorApp() {
  const [step, setStep] = useState<Step>("connect");
  const [tab, setTab] = useState<Tab>("health");
  const [planOpen, setPlanOpen] = useState(false);

  function startAuth() {
    setStep("authorizing");
  }
  function install() {
    setStep("authorizing");
    setTimeout(() => setStep("connected"), 1100);
  }

  return (
    <div className="rounded-2xl border border-line bg-white shadow-sm">
      {/* app header */}
      <div className="flex flex-col gap-3 border-b border-line p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-forest">
            <svg width="16" height="16" viewBox="0 0 48 48"><path d="M20 16.5 L34 24 L20 31.5 Z" fill="#fbf7f4" /></svg>
          </span>
          <div>
            <p className="text-[14px] font-bold text-ink">Chasing Creative · Productions AI</p>
            <p className="text-[11.5px] text-muted">Shopify store connector</p>
          </div>
        </div>
        <Stepper step={step} />
      </div>

      {/* CONNECT */}
      {step === "connect" && (
        <div className="fade-in p-6 sm:p-8">
          <h2 className="text-[22px] font-bold tracking-tight text-ink">Connect your Shopify store</h2>
          <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-muted">
            Link a store so Productions AI can read its catalog and turn it into pre-production plans.
            One install, then it stays in sync on its own.
          </p>

          <label className="mt-6 block text-[12px] font-semibold text-olive">Store domain</label>
          <div className="mt-1.5 flex max-w-md items-center rounded-lg border border-line bg-cream px-3.5 py-3">
            <span className="text-[14px] text-forest">🛍</span>
            <input
              readOnly
              value="chasing-creative-demo.myshopify.com"
              className="ml-2 w-full bg-transparent text-[14px] text-ink outline-none"
              aria-label="Store domain"
            />
          </div>

          <p className="mt-6 text-[12px] font-semibold text-olive">This app will request</p>
          <ul className="mt-2 space-y-2">
            {SCOPES.map((s) => (
              <li key={s.scope} className="flex items-start gap-2.5 text-[13px]">
                <code className="rounded bg-sage/30 px-1.5 py-0.5 text-[12px] font-semibold text-olive">{s.scope}</code>
                <span className="text-muted">{s.why}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={startAuth}
            className="mt-7 rounded-lg bg-forest px-5 py-3 text-[14px] font-semibold text-cream transition-colors hover:bg-forest-700"
          >
            Connect your Shopify store
          </button>
        </div>
      )}

      {/* AUTHORIZING (OAuth consent) */}
      {step === "authorizing" && (
        <div className="fade-in p-6 sm:p-10">
          <div className="mx-auto max-w-md rounded-xl border border-line bg-cream p-6">
            <p className="text-[12px] font-semibold uppercase tracking-wide text-muted">Shopify · install</p>
            <h3 className="mt-2 text-[18px] font-bold text-ink">
              Productions AI wants to access chasing-creative-demo.myshopify.com
            </h3>
            <ul className="mt-4 space-y-1.5 text-[13px] text-olive">
              {SCOPES.map((s) => (
                <li key={s.scope} className="flex items-center gap-2">
                  <span className="text-forest">•</span>
                  <code className="text-[12px] font-semibold">{s.scope}</code>
                </li>
              ))}
            </ul>
            <button
              onClick={install}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-forest px-5 py-3 text-[14px] font-semibold text-cream transition-colors hover:bg-forest-700"
            >
              <span className="spin inline-block h-4 w-4 rounded-full border-2 border-cream/40 border-t-cream" />
              Install app
            </button>
            <p className="mt-3 text-center text-[11px] text-muted">
              Mocked OAuth consent. No real store is contacted.
            </p>
          </div>
        </div>
      )}

      {/* CONNECTED */}
      {step === "connected" && (
        <div className="fade-in">
          <div className="flex flex-col gap-2 border-b border-line bg-forest/5 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest text-cream">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
              </span>
              <div>
                <p className="text-[14px] font-bold text-ink">Store connected</p>
                <p className="text-[11.5px] text-muted">chasing-creative-demo.myshopify.com · 6 products synced · last sync just now</p>
              </div>
            </div>
            <button
              onClick={() => setStep("connect")}
              className="self-start rounded-md border border-line bg-white px-3 py-1.5 text-[12px] font-semibold text-olive hover:border-forest sm:self-auto"
            >
              Reset demo
            </button>
          </div>

          {/* tabs */}
          <div className="flex gap-1 border-b border-line px-4 pt-3">
            {([
              ["health", "Connector health"],
              ["products", "Synced products"],
              ["plan", "Production plan"],
            ] as [Tab, string][]).map(([t, label]) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-t-lg px-4 py-2.5 text-[13px] font-semibold transition-colors ${
                  tab === t ? "bg-cream text-forest" : "text-muted hover:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-7">
            {tab === "health" && (
              <div className="fade-in">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[16px] font-bold text-ink">App Store submission readiness</h3>
                  <span className="rounded-full bg-forest px-3 py-1 text-[12px] font-bold text-cream">10 / 10 checks passing</span>
                </div>
                <p className="mt-1.5 text-[13px] text-muted">The exact gates Shopify reviews against, each handled and verifiable.</p>
                <div className="mt-5 divide-y divide-line overflow-hidden rounded-xl border border-line">
                  {CHECKS.map((c) => (
                    <div key={c.label} className="flex items-center justify-between gap-4 bg-white px-4 py-3">
                      <div>
                        <p className="text-[13.5px] font-semibold text-ink">{c.label}</p>
                        <p className="text-[12px] text-muted">{c.note}</p>
                      </div>
                      <StatusPill status={c.status} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "products" && (
              <div className="fade-in">
                <h3 className="text-[16px] font-bold text-ink">Synced from the store</h3>
                <p className="mt-1.5 text-[13px] text-muted">Pulled via read_products. This is the catalog Productions AI plans against.</p>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {PRODUCTS.map((p) => (
                    <div key={p.sku} className="overflow-hidden rounded-xl border border-line bg-white">
                      <div className="flex h-24 items-center justify-center text-[26px] font-bold text-white" style={{ background: p.tone }}>
                        {p.initial}
                      </div>
                      <div className="p-3">
                        <p className="truncate text-[13px] font-semibold text-ink">{p.name}</p>
                        <p className="mt-0.5 text-[12px] text-muted">{p.sku}</p>
                        <p className="mt-1 text-[13px] font-bold text-forest">{p.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "plan" && (
              <div className="fade-in">
                <h3 className="text-[16px] font-bold text-ink">From catalog to production plan</h3>
                <p className="mt-1.5 max-w-lg text-[13px] text-muted">
                  This is where the connector pays off. The synced catalog feeds straight into what
                  Productions AI already does best: turning inputs into a pre-production plan.
                </p>
                {!planOpen ? (
                  <button
                    onClick={() => setPlanOpen(true)}
                    className="mt-5 rounded-lg bg-amber px-5 py-3 text-[14px] font-semibold text-ink transition-opacity hover:opacity-90"
                  >
                    Generate production plan from these products
                  </button>
                ) : (
                  <div className="fade-in mt-5 space-y-3">
                    {PLAN.map((s) => (
                      <div key={s.scene} className="rounded-xl border border-line bg-cream p-4">
                        <p className="text-[13.5px] font-bold text-olive">{s.scene}</p>
                        <p className="mt-1 text-[13px] text-muted">{s.shots}</p>
                      </div>
                    ))}
                    <p className="text-[12px] text-muted">Illustrative plan generated from the synced demo catalog.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
