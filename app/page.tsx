import ConnectorApp from "./components/ConnectorApp";

const RAIL = ["Home", "Orders", "Products", "Customers", "Analytics", "Apps"];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* concept strip */}
      <div className="bg-ink text-center text-[11px] font-medium tracking-wide text-cream/85">
        <div className="mx-auto max-w-6xl px-4 py-2">
          Concept preview by Orchanta for Chasing Creative — an interactive idea, not a live Shopify app
        </div>
      </div>

      {/* mocked admin top bar */}
      <div className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-olive">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-forest text-[11px] text-cream">CC</span>
            chasing-creative-demo.myshopify.com
          </div>
          <span className="rounded-full bg-cream2 px-3 py-1 text-[11.5px] font-medium text-muted">Shopify admin · concept</span>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl gap-6 px-4 py-7">
        {/* slim left rail */}
        <aside className="hidden w-44 shrink-0 lg:block">
          <nav className="space-y-1">
            {RAIL.map((r) => (
              <div
                key={r}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] ${
                  r === "Apps" ? "bg-forest/10 font-semibold text-forest" : "text-muted"
                }`}
              >
                <span className="h-3.5 w-3.5 rounded-sm border border-current opacity-50" />
                {r}
              </div>
            ))}
          </nav>
        </aside>

        {/* content */}
        <div className="min-w-0 flex-1">
          <header className="mb-5">
            <h1 className="text-[19px] font-bold tracking-tight text-ink">Productions AI</h1>
            <p className="mt-1 max-w-2xl text-[13.5px] leading-relaxed text-muted">
              A working concept of how a rock-solid, review-ready Shopify store connector could look
              and behave for Chasing Creative Productions AI. Click through the install, the synced
              catalog, and the App Store readiness checks.
            </p>
          </header>
          <ConnectorApp />
          <p className="mt-6 text-[11.5px] text-muted">
            Built by Orchanta as a concept for Blake at Chasing Creative. All data is mocked; no real
            store, tokens, or Shopify connection are used.
          </p>
        </div>
      </div>
    </div>
  );
}
