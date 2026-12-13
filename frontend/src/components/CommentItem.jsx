import { ThumbsUp } from 'lucide-react'
import TranslatedText from './TranslatedText'
import { useLanguage } from '../contexts/LanguageContext'
import { formatNumber } from '../lib/sentiment'

export default function CommentItem({ comment, textClassName = '' }) {
  const { t, lang } = useLanguage()
  return (
    <article className="min-w-0 py-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="truncate font-semibold">{comment.author || t('anonymous')}</span>
        {comment.like_count > 0 && (
          <span className="flex shrink-0 items-center gap-1 text-sm text-muted-foreground tabular-nums">
            <ThumbsUp size={13} aria-hidden />
            {formatNumber(comment.like_count, lang)}
            <span className="sr-only">{t('likes')}</span>
          </span>
        )}
      </div>
      <TranslatedText text={comment.text} className={`mt-1 block break-words leading-relaxed ${textClassName}`} />
      <p className="mt-1 text-sm text-muted-foreground tabular-nums">
        {Math.round(comment.score * 100)}% {t('confidence')}
      </p>
    </article>
  )
}
