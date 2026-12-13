import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CommentItem from './CommentItem'
import SectionHeader from './SectionHeader'
import { useLanguage } from '../contexts/LanguageContext'
import { SENTIMENT, formatNumber } from '../lib/sentiment'

export default function CommentHighlight({ topComments, videoId, sentimentCounts }) {
  const { t, lang } = useLanguage()
  const navigate = useNavigate()

  return (
    <section id="comment-highlight">
      <SectionHeader title={t('highlightTitle')} sub={t('highlightDesc')} />

      <div className="grid gap-5 md:grid-cols-2">
        {['positive', 'negative'].map(key => {
          const comments = topComments[key] || []
          if (!comments.length) return null
          const total = sentimentCounts?.[key] ?? 0
          const { Icon, text } = SENTIMENT[key]

          return (
            <div key={key} className="flex flex-col rounded-lg border bg-card px-5 pb-4">
              <h3 className={`flex items-center gap-2 border-b py-4 text-lg font-bold ${text}`}>
                <Icon size={20} aria-hidden />
                {t(key)}
              </h3>
              <div className="flex-1 divide-y">
                {comments.map((c, i) => (
                  <CommentItem key={i} comment={c} textClassName="line-clamp-4" />
                ))}
              </div>
              {total > comments.length && (
                <Button
                  id={`show-all-${key}-btn`}
                  variant="outline"
                  className="mt-2 h-auto min-h-[2.75rem] w-full whitespace-normal"
                  onClick={() => navigate(`/comments/${videoId}/${key}`)}
                >
                  {t('showAll')} {formatNumber(total, lang)}{' '}
                  {lang === 'id' ? `komentar ${t(key).toLowerCase()}` : `${t(key).toLowerCase()} comments`}
                  <ArrowRight size={16} aria-hidden />
                </Button>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
