import { SENTIMENT, SENTIMENT_ORDER } from '../lib/sentiment'
import { cn } from '@/lib/utils'

/** One bar, split by share. Always pair it with a text legend. */
export default function RatioBar({ shares, className }) {
  return (
    <div className={cn('flex h-4 w-full gap-0.5 overflow-hidden rounded-full bg-secondary', className)} aria-hidden>
      {SENTIMENT_ORDER.filter(k => shares[k] > 0).map(k => (
        <div key={k} className={SENTIMENT[k].bg} style={{ flexGrow: shares[k], flexBasis: 0 }} />
      ))}
    </div>
  )
}
