import { ArrowDown, Check, RotateCcw, TriangleAlert } from 'lucide-react'
import { CAPTION, Frame, PANEL } from './visuals/primitives'

/* Coded illustrations for the "Why Teams Choose GenosAI" section.
   Each one shows the idea in its paragraph instead of using a stock photo.
   Figures inside are illustrative UI content, not performance claims. */

/* ─── 1. Capabilities wired into existing systems ─────────────── */

const CAPABILITIES = ['Chat', 'Voice', 'Vision', 'Recommenders', 'Decisions']
const SYSTEMS = ['CRM', 'Helpdesk', 'ERP', 'Email']

// Vertical centre (in %) of item i when n equal-height items are spaced with justify-around
function rowCentre(i: number, n: number) {
  return ((i + 0.5) / n) * 100
}

const CHIP =
  'block overflow-hidden text-ellipsis whitespace-nowrap rounded-lg border border-white/[0.08] bg-[#131318] px-2 py-2 text-[0.6875rem] text-white/70 md:text-[0.75rem] lg:text-[0.6875rem] xl:text-[0.75rem]'

export function IntegrationsVisual() {
  return (
    <Frame glow="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      <div className="flex h-full flex-col px-5 py-6">
        <div className={`flex justify-between ${CAPTION}`}>
          <span>AI capabilities</span>
          <span>Your systems</span>
        </div>

        <div className="relative mt-4 mb-2 flex-1">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full text-violet-400/35"
          >
            {CAPABILITIES.map((name, i) => {
              const y = rowCentre(i, CAPABILITIES.length)
              return (
                <path
                  key={name}
                  d={`M40 ${y} C46 ${y} 44 50 50 50`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              )
            })}
            {SYSTEMS.map((name, i) => {
              const y = rowCentre(i, SYSTEMS.length)
              return (
                <path
                  key={name}
                  d={`M50 50 C56 50 54 ${y} 60 ${y}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              )
            })}
          </svg>

          <div className="absolute inset-y-0 left-0 flex w-[40%] flex-col justify-around">
            {CAPABILITIES.map((name) => (
              <span key={name} className={CHIP}>
                {name}
              </span>
            ))}
          </div>

          <div className="absolute inset-y-0 right-0 flex w-[40%] flex-col justify-around">
            {SYSTEMS.map((name) => (
              <span key={name} className={`${CHIP} text-white/55`}>
                {name}
              </span>
            ))}
          </div>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="absolute inset-0 rounded-full bg-violet-400/20 motion-safe:animate-ping" />
            <span className="relative grid size-9 place-items-center rounded-full border border-violet-300/40 bg-[#1a1626]">
              <span className="size-2.5 rounded-full bg-violet-300" />
            </span>
          </div>
        </div>
      </div>
    </Frame>
  )
}

/* ─── 2. Messy input turned into a structured record ───────────── */

const FIELDS = [
  { name: 'Vendor', value: 'Acme Corp', confidence: 96 },
  { name: 'Invoice', value: 'INV-0042', confidence: 98 },
  { name: 'Amount', value: '$1,240.00', confidence: 93 },
  { name: 'Due date', value: '14 Nov 2026', confidence: 84 },
]

export function DataVisual() {
  return (
    <Frame glow="-left-24 bottom-0">
      <div className="flex h-full flex-col justify-center px-5 py-6">
        <p className={CAPTION}>Forwarded email</p>
        <div className="mt-2 -rotate-[1.5deg] rounded-lg border border-dashed border-white/[0.14] bg-white/[0.02] px-3 py-2.5 font-mono text-[0.6875rem] leading-[1.7] text-white/45">
          fwd: inv 0042 - acme corp.
          <br />
          amt due 1,240.00 (vat incl??)
          <br />
          pls pay by nxt fri, 14/11
        </div>

        <div className="my-3 flex items-center justify-center gap-1.5 text-[0.6875rem] text-violet-300/80">
          <ArrowDown className="size-3.5" />
          <span>Structured</span>
        </div>

        <div className={`divide-y divide-white/[0.06] ${PANEL}`}>
          {FIELDS.map((field) => (
            <div key={field.name} className="flex items-center gap-3 px-3.5 py-2.5">
              <span className="w-16 shrink-0 text-[0.6875rem] text-white/35">{field.name}</span>
              <span className="flex-1 text-[0.78rem] tabular-nums text-white/80">{field.value}</span>
              <span className="h-1 w-10 overflow-hidden rounded-full bg-white/[0.08]">
                <span className="block h-full rounded-full bg-violet-400/70" style={{ width: `${field.confidence}%` }} />
              </span>
            </div>
          ))}
          <div className="flex items-center gap-3 px-3.5 py-2.5">
            <span className="w-16 shrink-0 text-[0.6875rem] text-white/35">VAT</span>
            <span className="flex-1 text-[0.78rem] text-white/50">Unclear</span>
            <span className="flex items-center gap-1 rounded-full bg-amber-400/10 px-2 py-0.5 text-[0.625rem] text-amber-200/90">
              <TriangleAlert className="size-3" />
              Needs review
            </span>
          </div>
        </div>
      </div>
    </Frame>
  )
}

/* ─── 3. Production runs, monitored from day one ───────────────── */

const HOURLY_LOAD = [18, 14, 11, 9, 8, 10, 16, 28, 44, 58, 63, 60, 57, 61, 66, 62, 55, 49, 41, 35, 30, 26, 22, 20]

const RUNS = [
  { task: 'Lead qualified', system: 'CRM', duration: '1.2s', retried: false },
  { task: 'Ticket routed', system: 'Helpdesk', duration: '0.8s', retried: false },
  { task: 'Call summarised', system: 'Phone', duration: '3.4s', retried: true },
  { task: 'Invoice parsed', system: 'Accounting', duration: '2.1s', retried: false },
]

export function ProductionVisual() {
  const peak = Math.max(...HOURLY_LOAD)

  return (
    <Frame glow="-left-20 -top-28">
      <div className={`absolute inset-x-4 top-5 bottom-5 flex flex-col lg:inset-x-6 lg:top-6 ${PANEL}`}>
        <div className="flex items-center justify-between px-4 pt-3.5">
          <p className="text-[0.8125rem] font-medium text-white/80">Production runs</p>
          <span className="flex items-center gap-1.5 text-[0.6875rem] text-white/45">
            <span className="size-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
            Live
          </span>
        </div>

        <div className="px-4 pt-4">
          <div aria-hidden="true" className="flex h-16 items-end gap-[3px] md:h-20">
            {HOURLY_LOAD.map((load, hour) => (
              <span
                key={hour}
                className={`flex-1 rounded-[2px] ${hour === HOURLY_LOAD.length - 1 ? 'bg-violet-300' : 'bg-violet-400/30'}`}
                style={{ height: `${(load / peak) * 100}%` }}
              />
            ))}
          </div>
          <div className={`mt-1.5 flex justify-between ${CAPTION}`}>
            <span>00:00</span>
            <span>12:00</span>
            <span>Now</span>
          </div>
        </div>

        <div className="mt-3 divide-y divide-white/[0.05] border-t border-white/[0.06]">
          {RUNS.map((run) => (
            <div key={run.task} className="flex items-center gap-3 px-4 py-2.5 text-[0.75rem]">
              {run.retried ? (
                <span className="grid size-4 shrink-0 place-items-center rounded-full bg-amber-400/15 text-amber-200">
                  <RotateCcw className="size-2.5" strokeWidth={3} />
                </span>
              ) : (
                <span className="grid size-4 shrink-0 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
                  <Check className="size-2.5" strokeWidth={3} />
                </span>
              )}
              <span className="text-white/75">{run.task}</span>
              <span className="hidden text-white/30 sm:inline">{run.system}</span>
              <span className="ml-auto text-white/35">{run.retried ? 'Retried, then passed' : ''}</span>
              <span className="w-8 text-right tabular-nums text-white/45">{run.duration}</span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  )
}

