import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import TranslatedText from './TranslatedText'
import { Check, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

function formatEta(seconds) {
  if (!isFinite(seconds) || seconds <= 0) return null
  if (seconds < 60) return `~${Math.round(seconds)}s`
  const m = Math.floor(seconds / 60)
  const s = Math.round(seconds % 60)
  return s > 0 ? `~${m}m ${s}s` : `~${m}m`
}

export default function LoadingOverlay({ progress, message, onCancel }) {
  const { t } = useLanguage()

  // ETA: recalculate rate only when progress changes, then count down each second
  const lastSnapshotRef = useRef({ p: -1, t: 0 })
  const [etaSeconds, setEtaSeconds] = useState(null)

  useEffect(() => {
    const { p: prevP, t: prevT } = lastSnapshotRef.current
    const now = Date.now()

    if (progress > 0 && prevP >= 0 && progress > prevP) {
      const dp = progress - prevP
      const dt = (now - prevT) / 1000
      // Sanity: ignore stale snapshots (>2 min gap means something paused)
      if (dt > 0 && dt < 120) {
        const rate = dp / dt
        const remaining = Math.round((100 - progress) / rate)
        setEtaSeconds(remaining > 0 ? remaining : null)
      }
    }

    lastSnapshotRef.current = { p: progress, t: now }
  }, [progress])

  // Count ETA down by 1 each second
  useEffect(() => {
    if (!etaSeconds || etaSeconds <= 0) return
    const id = setTimeout(() => setEtaSeconds(s => (s > 1 ? s - 1 : null)), 1000)
    return () => clearTimeout(id)
  }, [etaSeconds])

  const STEPS = [
    { label: t('step1'), threshold: 5 },
    { label: t('step2'), threshold: 40 },
    { label: t('step3'), threshold: 50 },
    { label: t('step4'), threshold: 90 },
  ]

  let activeStep = 0
  for (let i = 0; i < STEPS.length; i++) {
    if (progress >= STEPS[i].threshold) activeStep = i
  }

  return (
    <div className="mx-auto w-full max-w-md animate-fade-in" id="loading-overlay">
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="text-2xl font-bold">{t('analyzingComments')}</h1>
        <span className="font-display text-2xl font-bold tabular-nums">{progress}%</span>
      </div>

      <div
        role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label={t('analyzingComments')}
        className="mt-3 h-2 overflow-hidden rounded-full bg-secondary"
      >
        <div className="h-full rounded-full bg-primary transition-[width] duration-700" style={{ width: `${progress}%` }} />
      </div>

      <p className="mt-3 min-h-[1.5rem] text-muted-foreground" aria-live="polite">
        <TranslatedText text={message} auto={true} />
      </p>

      <ol className="mt-4 divide-y border-y">
        {STEPS.map((step, i) => {
          const isDone = i < activeStep
          const isActive = i === activeStep
          return (
            <li
              key={i}
              aria-current={isActive ? 'step' : undefined}
              className={`flex items-center gap-3 py-3 ${isActive ? 'font-semibold' : isDone ? '' : 'text-muted-foreground'}`}
            >
              <span className="flex w-5 shrink-0 justify-center">
                {isDone ? <Check size={18} className="text-positive" aria-label={t('done')} />
                  : isActive ? <Loader2 size={18} className="animate-spin text-primary" aria-hidden />
                  : <span className="h-1.5 w-1.5 rounded-full bg-border" aria-hidden />}
              </span>
              {step.label}
            </li>
          )
        })}
      </ol>

      <p className="mt-3 min-h-[1.5rem] text-sm text-muted-foreground tabular-nums">
        {etaSeconds ? `${t('eta')}: ${formatEta(etaSeconds)}` : progress > 0 ? t('etaCalculating') : null}
      </p>

      {onCancel && (
        <Button variant="outline" className="mt-4" onClick={onCancel}>{t('cancel')}</Button>
      )}
    </div>
  )
}
