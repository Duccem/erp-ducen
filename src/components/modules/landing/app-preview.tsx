import { BuildingIcon } from "lucide-react";
import { DASHBOARD_NAV_ITEMS } from "@/components/modules/dashboard/config";

/** Headline figures shown on the mock. Illustrative, not live data. */
const PREVIEW_TILES = [
  { label: "Revenue", value: "$48,320", delta: "+12.4%" },
  { label: "Open orders", value: "126", delta: "+8" },
  { label: "Low stock", value: "9", delta: "-3" },
];

/** Month labels and their relative bar heights, in percent, for the chart. */
const PREVIEW_BARS = [
  { month: "Jan", height: 38 },
  { month: "Feb", height: 52 },
  { month: "Mar", height: 44 },
  { month: "Apr", height: 68 },
  { month: "May", height: 57 },
  { month: "Jun", height: 81 },
  { month: "Jul", height: 64 },
  { month: "Aug", height: 92 },
  { month: "Sep", height: 74 },
  { month: "Oct", height: 88 },
  { month: "Nov", height: 96 },
  { month: "Dec", height: 79 },
];

/** The bar the mock highlights in the brand colour. */
const PREVIEW_HIGHLIGHTED_MONTH = "Nov";

const PREVIEW_ROWS = [
  { reference: "SO-2418", customer: "Distribuidora Andina", amount: "$4,120" },
  { reference: "SO-2417", customer: "Ferretería Central", amount: "$1,890" },
  { reference: "SO-2416", customer: "Comercial del Valle", amount: "$7,340" },
  { reference: "SO-2415", customer: "Almacenes Riera", amount: "$2,275" },
];

/**
 * A static facsimile of the app shell for the hero. It is decorative — the
 * numbers are made up and the whole thing is hidden from assistive tech — but
 * it is built from the real sidebar sections so it stays honest about what the
 * product looks like.
 */
export function AppPreview() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none overflow-hidden border border-foreground/10 bg-background shadow-lg"
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-foreground/10 px-4 py-3">
        <span className="size-2 bg-primary" />
        <span className="size-2 bg-foreground/15" />
        <span className="size-2 bg-foreground/15" />
        <span className="ml-3 text-[11px] tracking-tight text-foreground/40">
          app.erp-ducen.com/dashboard
        </span>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="hidden w-44 shrink-0 flex-col gap-6 border-r border-foreground/10 p-4 sm:flex">
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center bg-primary text-primary-foreground">
              <BuildingIcon className="size-3.5" />
            </span>
            <span className="text-xs font-semibold tracking-tight">
              Ducen S.A.
            </span>
          </div>

          <div className="flex flex-col gap-1">
            {DASHBOARD_NAV_ITEMS.map((item, index) => (
              <span
                key={item.href}
                className={`flex items-center gap-2 px-2 py-1.5 text-[11px] ${
                  index === 0
                    ? "bg-foreground/[0.06] text-foreground"
                    : "text-foreground/45"
                }`}
              >
                <item.icon className="size-3.5" />
                {item.label}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 md:p-5">
          <div className="grid grid-cols-3 gap-3">
            {PREVIEW_TILES.map((tile) => (
              <div
                key={tile.label}
                className="flex flex-col gap-1 border border-foreground/10 p-3"
              >
                <span className="text-[10px] uppercase tracking-widest text-foreground/40">
                  {tile.label}
                </span>
                <span className="text-sm font-semibold tracking-tight md:text-base">
                  {tile.value}
                </span>
                <span className="text-[10px] text-primary">{tile.delta}</span>
              </div>
            ))}
          </div>

          <div className="flex h-24 items-end gap-1.5 border border-foreground/10 p-3 md:h-28">
            {PREVIEW_BARS.map((bar) => (
              <span
                key={bar.month}
                style={{ height: `${bar.height}%` }}
                className={
                  bar.month === PREVIEW_HIGHLIGHTED_MONTH
                    ? "flex-1 bg-primary"
                    : "flex-1 bg-foreground/15"
                }
              />
            ))}
          </div>

          <div className="border border-foreground/10">
            {PREVIEW_ROWS.map((row) => (
              <div
                key={row.reference}
                className="flex items-center justify-between gap-3 border-b border-foreground/10 px-3 py-2 text-[11px] last:border-b-0"
              >
                <span className="text-foreground/40">{row.reference}</span>
                <span className="min-w-0 flex-1 truncate text-foreground/70">
                  {row.customer}
                </span>
                <span className="font-medium tracking-tight">{row.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
