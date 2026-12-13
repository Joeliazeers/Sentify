import { useLanguage } from '../contexts/LanguageContext'
import { formatNumber } from '../lib/sentiment'

export default function StatsCard({ result }) {
  const { t, lang } = useLanguage()
  const {
    total_comments_fetched: fetched,
    total_comments_filtered: filtered,
    total_comments_analyzed: analyzed,
    analysis_time_seconds: seconds,
    cached,
  } = result

  const filterRate = fetched > 0 ? ((filtered / fetched) * 100).toFixed(1) : 0

  const items = [
    [t('totalAnalyzed'), formatNumber(analyzed, lang), `${t('from')} ${formatNumber(fetched, lang)} ${t('comments')}`],
    [t('filteredComments'), formatNumber(filtered, lang), `${filterRate}% ${t('spamPromo')}`],
    [t('analysisTime'), `${seconds.toFixed(1)}s`, cached ? t('fromCache') : t('realTime')],
    [t('speed'), (analyzed / Math.max(seconds, 0.1)).toFixed(0), t('commentsPerSec')],
  ]

  return (
    <dl id="stats-card" className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-y py-5 md:grid-cols-4">
      {items.map(([label, value, sub]) => (
        <div key={label}>
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd>
            <span className="block font-display text-2xl font-bold tabular-nums">{value}</span>
            <span className="text-sm text-muted-foreground">{sub}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}
