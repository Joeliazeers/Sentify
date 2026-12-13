import { useMemo } from 'react'
import SectionHeader from './SectionHeader'
import { useLanguage } from '../contexts/LanguageContext'
import { SENTIMENT } from '../lib/sentiment'

function WordCloud({ words }) {
  const { t } = useLanguage()

  const sized = useMemo(() => {
    const max = words[0]?.count || 1
    const min = words[words.length - 1]?.count || 1
    const list = words.slice(0, 60).map(w => {
      const ratio = max === min ? 0.5 : (w.count - min) / (max - min)
      return { ...w, size: 15 + ratio * 21 }
    })
    // Spread big words around in a stable order (no reshuffle between renders).
    return list
      .map((w, i) => ({ w, rank: (i * 37) % 61 }))
      .sort((a, b) => a.rank - b.rank)
      .map(({ w }) => w)
  }, [words])

  if (!sized.length) {
    return <p className="py-8 text-muted-foreground">{t('notEnoughData')}</p>
  }

  return (
    <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      {sized.map(w => (
        <li
          key={w.word}
          title={`${w.word}: ${w.count}x`}
          className="break-all font-semibold leading-tight"
          style={{ fontSize: w.size }}
        >
          {w.word}
          <span className="sr-only"> {w.count}x</span>
        </li>
      ))}
    </ul>
  )
}

export default function WordCloudPanel({ wordFrequencies }) {
  const { t } = useLanguage()

  return (
    <section id="word-cloud-panel">
      <SectionHeader title={t('wordCloudTitle')} sub={t('wordCloudDesc')} />

      <div className="grid gap-5 md:grid-cols-2">
        {['positive', 'negative'].map(key => {
          const words = wordFrequencies[key] ?? []
          const { Icon, text } = SENTIMENT[key]
          return (
            <div key={key} className="rounded-lg border bg-card p-5">
              <h3 className={`mb-4 flex items-center gap-2 text-lg font-bold ${text}`}>
                <Icon size={20} aria-hidden />
                {t(key)}
                <span className="ml-auto font-sans text-sm font-normal text-muted-foreground">
                  {words.length} {t('uniqueWords')}
                </span>
              </h3>
              <div className={text}>
                <WordCloud words={words} />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
