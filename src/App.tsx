import { motion } from 'framer-motion'
import { ArrowUpRight, QrCode, Wallet } from 'lucide-react'
import { MobileShell } from './components/layout/MobileShell'

const TOTAL_STAMPS = 8
const COMPLETED_STAMPS = 0

export function App() {
  return (
    <MobileShell className="justify-between px-5 pt-safe-4 pb-safe-6">
      {/* Minimal Top Header */}
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="flex items-center justify-between pt-2 pb-4"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface border border-hairline">
            <Wallet className="h-4 w-4 text-ink-primary" aria-hidden="true" />
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-ink-primary">
            Reward
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 border border-hairline font-mono text-[11px] font-medium tracking-wide text-ink-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          PASS READY
        </span>
      </motion.header>

      {/* Centered Physical Loyalty Card */}
      <main className="flex flex-1 flex-col items-center justify-center py-6">
        <motion.section
          aria-label="Digital loyalty card"
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 24,
            mass: 0.9,
          }}
          className="w-full rounded-[22px] bg-surface border border-hairline shadow-card p-6 flex flex-col justify-between aspect-[1.586/1]"
        >
          {/* Card Top Row */}
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                Member Pass
              </p>
              <h1 className="mt-1 text-lg font-semibold tracking-tight text-ink-primary">
                Reward Card
              </h1>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-obsidian border border-hairline">
              <QrCode className="h-4 w-4 text-ink-muted" aria-hidden="true" />
            </div>
          </div>

          {/* Tactile Stamp Track */}
          <div
            className="grid grid-cols-8 gap-2 py-2"
            role="img"
            aria-label={`${COMPLETED_STAMPS} of ${TOTAL_STAMPS} visits completed`}
          >
            {Array.from({ length: TOTAL_STAMPS }).map((_, index) => (
              <div
                key={index}
                className="aspect-square rounded-full bg-obsidian border border-hairline flex items-center justify-center"
              >
                <span className="h-1 w-1 rounded-full bg-white/15" />
              </div>
            ))}
          </div>

          {/* Card Bottom Row */}
          <div className="flex items-end justify-between pt-2 border-t border-hairline">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Visits
              </p>
              <p className="mt-0.5 font-mono text-2xl font-semibold tracking-tight text-ink-primary tabular-nums">
                00 <span className="text-ink-muted/60">/</span> 08
              </p>
            </div>

            <div className="text-right">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Pass ID
              </p>
              <p className="mt-0.5 font-mono text-xs font-medium tracking-wider text-ink-muted">
                RWD-0001
              </p>
            </div>
          </div>
        </motion.section>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.18, duration: 0.35 }}
          className="mt-5 text-center text-xs text-ink-muted max-w-[280px]"
        >
          Present your pass at checkout to log visits and unlock rewards.
        </motion.p>
      </main>

      {/* Thumb-Zone Primary CTA */}
      <motion.footer
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 26, delay: 0.08 }}
        className="pt-4"
      >
        <motion.button
          type="button"
          whileTap={{ scale: 0.985 }}
          className="w-full min-h-[52px] rounded-2xl bg-ink-primary text-obsidian font-semibold text-[15px] tracking-tight shadow-cta-tactile flex items-center justify-center gap-2 transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
        >
          <span>Check In</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      </motion.footer>
    </MobileShell>
  )
}

export default App
