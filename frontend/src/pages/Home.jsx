import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'
import { useAnalysis } from '../hooks/useAnalysis'
import { useLanguage } from '../contexts/LanguageContext'
import SearchBar from '../components/SearchBar'
import LoadingOverlay from '../components/LoadingOverlay'
import LanguageToggle from '../components/LanguageToggle'
import RatioBar from '../components/RatioBar'
import { SENTIMENT, SENTIMENT_ORDER } from '../lib/sentiment'

// Illustration only: shows what a reading looks like before the user runs one.
function Example() {
  const { t } = useLanguage()
  const rows = [['positive', t('example1')], ['neutral', t('example2')], ['negative', t('example3')]]

  return (
    <figure className="rounded-lg border bg-card p-5">
      <figcaption className="mb-4 text-sm text-muted-foreground">{t('exampleTitle')}</figcaption>
      <RatioBar shares={{ positive: 62, neutral: 23, negative: 15 }} />
      <ul className="mt-2 divide-y">
        {rows.map(([key, text]) => {
          const { Icon, text: color } = SENTIMENT[key]
          return (
            <li key={key} className="flex gap-3 py-3">
              <Icon size={20} className={`mt-0.5 shrink-0 ${color}`} aria-hidden />
              <div>
                <p className={`text-sm font-semibold ${color}`}>{t(key)}</p>
                <p>{text}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </figure>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const { status, progress, message, result, error, analyze, reset } = useAnalysis()
  const isLoading = status === 'pending' || status === 'processing'

  useEffect(() => {
    if (status === 'completed' && result) navigate('/results', { state: { result } })
  }, [status, result, navigate])

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-5 sm:px-8">
      <header className="flex items-center justify-between py-4">
        <span className="font-display text-xl font-bold">Sentify</span>
        <LanguageToggle />
      </header>

      <main className="flex-1 py-10 lg:py-20">
        {isLoading ? (
          <LoadingOverlay progress={progress} message={message} onCancel={reset} />
        ) : (
          <div className="grid items-start gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div>
              <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">{t('title')}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{t('subtitle')}</p>

              <div className="mt-8">
                <SearchBar onAnalyze={analyze} isLoading={isLoading} />
                {error && (
                  <div role="alert" className="mt-3 flex items-center gap-2 rounded-lg border border-negative/30 bg-negative-muted px-4 py-3 text-negative">
                    <AlertCircle size={18} className="shrink-0" aria-hidden />
                    {error}
                  </div>
                )}
              </div>

              <ul className="mt-10 divide-y border-y">
                {['pointHighlight', 'pointWords', 'pointTranslate'].map(key => (
                  <li key={key} className="py-3">{t(key)}</li>
                ))}
              </ul>
            </div>

            <Example />
          </div>
        )}
      </main>

      <footer className="flex flex-wrap justify-between gap-2 border-t py-6 text-sm text-muted-foreground">
        <p>{t('footer')}</p>
        <p>{t('model')}</p>
      </footer>
    </div>
  )
}
