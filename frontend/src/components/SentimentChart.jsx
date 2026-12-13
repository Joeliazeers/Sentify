import RatioBar from './RatioBar'
import { useLanguage } from '../contexts/LanguageContext'
import { SENTIMENT, SENTIMENT_ORDER, formatNumber } from '../lib/sentiment'

export default function SentimentChart({ distribution }) {
  const { t, lang } = useLanguage()

  const dominant = SENTIMENT_ORDER.reduce((a, b) =>
    distribution[b].percentage > distribution[a].percentage ? b : a
  )
  const shares = Object.fromEntries(SENTIMENT_ORDER.map(k => [k, distribution[k].percentage]))

  return (
    <div className="mt-8 rounded-lg border bg-card p-5 sm:p-7" aria-label={t('distributionTitle')} role="group">
      <p className="font-display text-2xl font-bold leading-tight sm:text-4xl">
        <span className={`tabular-nums ${SENTIMENT[dominant].text}`}>
          {Math.round(distribution[dominant].percentage)}%
        </span>{' '}
        {t(`verdict_${dominant}`)}
      </p>

      <RatioBar shares={shares} className="mt-5 h-6" />

      <dl className="mt-4 grid grid-cols-3 gap-3">
        {SENTIMENT_ORDER.map(k => {
          const { Icon, text } = SENTIMENT[k]
          return (
            <div key={k}>
              <dt className={`flex items-center gap-1.5 font-semibold ${text}`}>
                <Icon size={18} aria-hidden />
                {t(k)}
              </dt>
              <dd className="mt-0.5 tabular-nums">
                <span className="text-lg font-bold">{distribution[k].percentage.toFixed(1)}%</span>
                <span className="block text-sm text-muted-foreground">
                  {formatNumber(distribution[k].count, lang)} {t('comments')}
                </span>
              </dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}
