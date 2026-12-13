import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, ChevronLeft, ChevronRight,
  ChevronsLeft, ChevronsRight, Loader2, AlertCircle, Search, X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import CommentItem from '@/components/CommentItem'
import LanguageToggle from '@/components/LanguageToggle'
import { SENTIMENT, formatNumber } from '@/lib/sentiment'
import { getComments } from '@/lib/api'
import { cn } from '@/lib/utils'
import { useLanguage } from '../contexts/LanguageContext'

const PER_PAGE = 20

// ─── Pagination controls ──────────────────────────────────────────────────────
function Pagination({ page, totalPages, onPageChange, isLoading, t }) {
  const range = useMemo(() => {
    const delta = 2
    const r = []
    for (let i = Math.max(2, page - delta); i <= Math.min(totalPages - 1, page + delta); i++) {
      r.push(i)
    }
    return r
  }, [page, totalPages])

  if (totalPages <= 1) return null

  const showLeftDots  = range[0] > 2
  const showRightDots = range[range.length - 1] < totalPages - 1
  const btnCls = 'h-11 w-11 p-0 text-sm tabular-nums'

  return (
    <div className="flex items-center justify-center gap-1.5 flex-wrap mt-8">
      <Button id="page-first" variant="outline" size="icon" className={btnCls}
        onClick={() => onPageChange(1)} disabled={page === 1 || isLoading} aria-label={t('pageFirst')}>
        <ChevronsLeft size={14} />
      </Button>
      <Button id="page-prev" variant="outline" size="icon" className={btnCls}
        onClick={() => onPageChange(page - 1)} disabled={page === 1 || isLoading} aria-label={t('prev')}>
        <ChevronLeft size={14} />
      </Button>

      <Button id="page-btn-1" variant={page === 1 ? 'default' : 'outline'} size="sm" className={btnCls}
        onClick={() => onPageChange(1)} disabled={isLoading}>1</Button>

      {showLeftDots && <span className="text-muted-foreground text-xs px-0.5 select-none">…</span>}

      {range.map(n => (
        <Button key={n} id={`page-btn-${n}`} variant={page === n ? 'default' : 'outline'} size="sm"
          className={btnCls} onClick={() => onPageChange(n)} disabled={isLoading}>{n}</Button>
      ))}

      {showRightDots && <span className="text-muted-foreground text-xs px-0.5 select-none">…</span>}

      {totalPages > 1 && (
        <Button id={`page-btn-${totalPages}`} variant={page === totalPages ? 'default' : 'outline'}
          size="sm" className={btnCls} onClick={() => onPageChange(totalPages)} disabled={isLoading}>
          {totalPages}
        </Button>
      )}

      <Button id="page-next" variant="outline" size="icon" className={btnCls}
        onClick={() => onPageChange(page + 1)} disabled={page === totalPages || isLoading} aria-label={t('next')}>
        <ChevronRight size={14} />
      </Button>
      <Button id="page-last" variant="outline" size="icon" className={btnCls}
        onClick={() => onPageChange(totalPages)} disabled={page === totalPages || isLoading} aria-label={t('pageLast')}>
        <ChevronsRight size={14} />
      </Button>
    </div>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function CommentsPage() {
  const { videoId, sentiment } = useParams()
  const navigate  = useNavigate()
  const { t, lang } = useLanguage()

  const key = sentiment in SENTIMENT ? sentiment : 'positive'
  const { Icon: SentimentIcon, text: sentimentColor } = SENTIMENT[key]
  const sentimentLabel = t(key)

  const [page, setPage]           = useState(1)
  const [sortBy, setSortBy]       = useState('confidence')
  const [data, setData]           = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError]         = useState(null)
  const [search, setSearch]       = useState('')
  const searchTimerRef            = useRef(null)

  const fetchPage = useCallback(async (p, sort = sortBy, q = '') => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await getComments(videoId, sentiment, sort, p, PER_PAGE, q)
      setData(res)
      setPage(p)
      if (sort !== sortBy) setSortBy(sort)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      setError(err?.response?.data?.detail ?? t('loadError'))
    } finally {
      setIsLoading(false)
    }
  }, [videoId, sentiment, sortBy]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { fetchPage(1, 'confidence') }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const handleSearchChange = (value) => {
    setSearch(value)
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current)
    searchTimerRef.current = setTimeout(() => fetchPage(1, sortBy, value), 400)
  }

  return (
    <div className="mx-auto min-h-screen max-w-3xl animate-fade-in px-5 pb-16 sm:px-8">
      <header className="flex items-center justify-between gap-3 py-4">
        <Button id="back-to-results-btn" variant="outline" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} aria-hidden />
          {t('backToResults')}
        </Button>
        <LanguageToggle />
      </header>

      <main>
        {data && (
          <p className="mt-4 text-muted-foreground">
            {data.channel_name}: {data.video_title}
          </p>
        )}

        <h1 className={`mt-2 flex items-center gap-2 text-2xl font-bold sm:text-3xl ${sentimentColor}`}>
          <SentimentIcon size={28} className="shrink-0" aria-hidden />
          {t('allComments')}: {sentimentLabel}
        </h1>
        {data && (
          <p className="mt-1 text-muted-foreground tabular-nums">
            {formatNumber(data.total, lang)} {t('comments')}
            {data.total_pages > 1 && `, ${t('page').toLowerCase()} ${page} ${t('of')} ${data.total_pages}`}
          </p>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input
              type="text"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={t('searchPlaceholder')}
              aria-label={t('searchPlaceholder')}
              className="h-11 w-full rounded-lg border border-input bg-card pl-9 pr-11 text-base disabled:opacity-50"
              disabled={isLoading && !data}
            />
            {search && (
              <button
                onClick={() => handleSearchChange('')}
                className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-foreground"
                aria-label={t('clearSearch')}
              >
                <X size={16} />
              </button>
            )}
          </div>
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground">{t('sortBy')}</span>
            <select
              className="h-11 min-w-0 flex-1 rounded-lg border border-input bg-card px-3 text-base disabled:opacity-50"
              value={sortBy}
              onChange={(e) => fetchPage(1, e.target.value, search)}
              disabled={isLoading}
            >
              <option value="confidence">{t('sortConfidence')}</option>
              <option value="likes">{t('sortLikes')}</option>
            </select>
          </label>
        </div>
        {search && data && (
          <p className="mt-2 text-sm text-muted-foreground" aria-live="polite">
            {formatNumber(data.total, lang)} {t('searchResultsFor')} &ldquo;{search}&rdquo;
          </p>
        )}

        {error && (
          <div role="alert" className="mt-4 flex items-center gap-2 rounded-lg border border-negative/30 bg-negative-muted px-4 py-3 text-negative">
            <AlertCircle size={18} className="shrink-0" aria-hidden />
            {error}
          </div>
        )}

        {isLoading && !data && (
          <div className="mt-4 flex flex-col gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton h-24 rounded-lg" />
            ))}
          </div>
        )}

        {data && (
          <>
            <div className={cn(
              'mt-4 divide-y rounded-lg border bg-card px-5 transition-opacity',
              isLoading && 'pointer-events-none opacity-50',
            )}>
              {data.comments.length === 0 ? (
                <p className="py-16 text-center text-muted-foreground">
                  {search ? t('noSearchResults') : t('noComments')}
                </p>
              ) : (
                data.comments.map((c, i) => <CommentItem key={`${page}-${i}`} comment={c} />)
              )}
            </div>

            {isLoading && (
              <div className="flex items-center justify-center gap-2 py-4 text-muted-foreground" role="status">
                <Loader2 size={16} className="animate-spin" aria-hidden />
                {t('loadingPage')} {page}…
              </div>
            )}

            <Pagination
              page={page}
              totalPages={data.total_pages}
              onPageChange={(p) => fetchPage(p, sortBy, search)}
              isLoading={isLoading}
              t={t}
            />

            {data.total_pages > 1 && (
              <p className="mt-3 text-center text-sm text-muted-foreground tabular-nums">
                {t('showing')}{' '}
                {formatNumber((page - 1) * PER_PAGE + 1, lang)}–
                {formatNumber(Math.min(page * PER_PAGE, data.total), lang)}{' '}
                {t('outOf')} {formatNumber(data.total, lang)} {t('comments')}
              </p>
            )}
          </>
        )}
      </main>
    </div>
  )
}
