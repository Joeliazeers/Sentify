import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAnalysis } from '../hooks/useAnalysis'
import { useLanguage } from '../contexts/LanguageContext'
import SearchBar from '../components/SearchBar'
import LoadingOverlay from '../components/LoadingOverlay'
import LanguageToggle from '../components/LanguageToggle'
import { BarChart2, MessageSquare, Globe, Zap, AlertCircle } from 'lucide-react'

export default function Home() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const { status, progress, message, result, error, analyze, reset } = useAnalysis()
  const isLoading = status === 'pending' || status === 'processing'

  const FEATURES = [
    {
      Icon: BarChart2,
      title: t('feat1Title'),
      desc: t('feat1Desc'),
    },
    {
      Icon: MessageSquare,
      title: t('feat2Title'),
      desc: t('feat2Desc'),
    },
    {
      Icon: Globe,
      title: t('feat3Title'),
      desc: t('feat3Desc'),
    },
    {
      Icon: Zap,
      title: t('feat4Title'),
      desc: t('feat4Desc'),
    },
  ]

  useEffect(() => {
    if (status === 'completed' && result) navigate('/results', { state: { result } })
  }, [status, result, navigate])

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">
      <div className="container max-w-4xl mx-auto px-6 relative z-10 flex flex-col flex-1">
        {/* Language toggle — fixed top right */}
        <div className="fixed top-4 right-5 z-50">
          <LanguageToggle />
        </div>

        {/* ── Hero ── */}
        <header className="text-center pt-20 pb-10 animate-fade-in-up">
          <h1 className="font-display font-bold tracking-tight mb-5">
            <span className="block text-4xl md:text-6xl lg:text-[4.5rem] text-foreground mb-2 leading-none">
              {t('title1')}
            </span>
            <span className="block text-5xl md:text-7xl lg:text-[5.5rem] text-primary leading-none">
              {t('title2')}
            </span>
          </h1>

          <p className="text-base md:text-lg text-muted-foreground max-w-lg mx-auto leading-relaxed">
            {t('subtitle')}
          </p>
        </header>

        {/* ── Search ── */}
        {!isLoading && (
          <div className="animate-fade-in-up delay-100 mb-14">
            <div className="rounded-2xl border border-border/70 bg-card p-4">
              <SearchBar onAnalyze={(url) => analyze(url)} isLoading={isLoading} />
            </div>
            {error && (
              <div className="flex items-center gap-2 mt-3 max-w-3xl mx-auto rounded-xl border border-negative/20 bg-negative/8 px-4 py-3 text-sm text-negative">
                <AlertCircle size={16} className="shrink-0" /> {error}
              </div>
            )}
          </div>
        )}

        {/* ── Loading overlay ── */}
        {isLoading && <LoadingOverlay progress={progress} message={message} onCancel={reset} />}

        {/* ── Feature cards ── */}
        {!isLoading && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12 animate-fade-in-up delay-200">
            {FEATURES.map(({ Icon, title, desc }, i) => (
              <div
                key={i}
                className="rounded-xl border border-border bg-card p-5"
              >
                <Icon size={18} className="mb-3 text-muted-foreground" />
                <div className="font-display text-sm font-bold mb-1 leading-tight">{title}</div>
                <div className="text-xs text-muted-foreground leading-relaxed">{desc}</div>
              </div>
            ))}
          </div>
        )}

        <footer className="mt-auto py-6 text-center text-xs text-muted-foreground">
          <p className="mb-1">{t('poweredBy')}</p>
          {t('footer')}
        </footer>
      </div>
    </div>
  )
}
