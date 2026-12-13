import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import SentimentChart from '../components/SentimentChart'
import StatsCard from '../components/StatsCard'
import CommentHighlight from '../components/CommentHighlight'
import WordCloudPanel from '../components/WordCloudPanel'
import SentimentTimeline from '../components/SentimentTimeline'
import LanguageToggle from '../components/LanguageToggle'
import { useLanguage } from '../contexts/LanguageContext'

export default function Results() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const result = state?.result

  useEffect(() => {
    if (!result) navigate('/', { replace: true })
  }, [result, navigate])

  if (!result) return null

  const dist = result.sentiment_distribution
  const hasTimeline = [...(result.all_comments?.positive ?? []), ...(result.all_comments?.negative ?? [])]
    .some(c => c.position != null)

  return (
    <div className="mx-auto min-h-screen max-w-5xl animate-fade-in px-5 pb-16 sm:px-8">
      <header className="flex flex-wrap items-center gap-3 py-4">
        <Button id="back-btn" variant="outline" size="sm" onClick={() => navigate('/')}>
          <ArrowLeft size={16} aria-hidden />
          {t('analyzeOther')}
        </Button>
        {result.cached && <Badge variant="secondary">{t('fromCache')}</Badge>}
        <div className="ml-auto">
          <LanguageToggle />
        </div>
      </header>

      <main className="space-y-14">
        <section>
          <div id="video-info" className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
            {result.video_thumbnail && (
              <img
                src={result.video_thumbnail}
                alt=""
                className="aspect-video w-full rounded-lg object-cover sm:w-48"
              />
            )}
            <div className="min-w-0">
              <p className="text-muted-foreground">{result.channel_name}</p>
              <h1 className="break-words text-xl font-bold leading-snug sm:text-2xl">{result.video_title}</h1>
              <a
                href={`https://www.youtube.com/watch?v=${result.video_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-primary hover:underline"
              >
                <ExternalLink size={16} aria-hidden />
                {t('openYoutube')}
              </a>
            </div>
          </div>

          <SentimentChart distribution={dist} />
          <StatsCard result={result} />
        </section>

        <CommentHighlight
          topComments={result.top_comments}
          videoId={result.video_id}
          sentimentCounts={{ positive: dist.positive.count, negative: dist.negative.count }}
        />

        {hasTimeline && <SentimentTimeline allComments={result.all_comments} />}

        <WordCloudPanel wordFrequencies={result.word_frequencies} />
      </main>

      <footer className="mt-14 flex items-center justify-between gap-4 border-t pt-6 text-sm text-muted-foreground">
        <p>{t('finishedIn')} {result.analysis_time_seconds}s</p>
        <Button id="reanalyze-btn" variant="outline" size="sm" onClick={() => navigate('/')}>
          {t('reanalyze')}
        </Button>
      </footer>
    </div>
  )
}
