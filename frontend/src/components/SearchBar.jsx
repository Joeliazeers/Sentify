import { useState } from 'react'
import { Search, Youtube, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useLanguage } from '../contexts/LanguageContext'

function isValidYouTubeUrl(url) {
  return /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|shorts\/|embed\/)|youtu\.be\/)[\w-]{11}/.test(url)
}

export default function SearchBar({ onAnalyze, isLoading }) {
  const [url, setUrl] = useState('')
  const [touched, setTouched] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const { t } = useLanguage()

  const isValid = isValidYouTubeUrl(url)
  const showError = !isValid && (submitted || (touched && url.length > 0))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    if (!isValid || isLoading) return
    onAnalyze(url.trim())
  }

  return (
    <form onSubmit={handleSubmit} className="w-full" id="search-form" noValidate>
      <label htmlFor="youtube-url-input" className="mb-2 block font-semibold">{t('urlLabel')}</label>
      <div className="flex flex-col items-stretch gap-2 sm:flex-row">
        <div className={cn(
          "flex min-w-0 flex-1 items-center gap-2 rounded-lg border bg-card pl-3 focus-within:ring-2 focus-within:ring-ring",
          showError ? "border-negative" : "border-input"
        )}>
          <Youtube size={20} className="shrink-0 text-muted-foreground" aria-hidden />
          <input
            id="youtube-url-input"
            type="url"
            placeholder={t('placeholderUrl')}
            value={url}
            onChange={e => setUrl(e.target.value)}
            onBlur={() => setTouched(true)}
            disabled={isLoading}
            autoComplete="off"
            spellCheck="false"
            aria-invalid={showError}
            aria-describedby={showError ? 'url-error' : undefined}
            className="h-12 min-w-0 flex-1 border-none bg-transparent text-base outline-none placeholder:text-muted-foreground disabled:opacity-60"
          />
          {url && (
            <button
              type="button"
              onClick={() => { setUrl(''); setTouched(false); setSubmitted(false) }}
              aria-label={t('clearSearch')}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <Button id="analyze-btn" type="submit" size="lg" disabled={isLoading} className="shrink-0">
          <Search size={18} aria-hidden />
          {isLoading ? t('analyzing') : t('analyze')}
        </Button>
      </div>

      {showError && (
        <p id="url-error" role="alert" className="mt-2 text-negative">{t('invalidUrl')}</p>
      )}
    </form>
  )
}
