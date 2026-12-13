import { Globe } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { cn } from '@/lib/utils'

export default function LanguageToggle() {
  const { lang, toggleLang } = useLanguage()

  return (
    <div className="flex items-center gap-2">
      {/* Language toggle pill */}
      <button
        id="lang-toggle-btn"
        onClick={toggleLang}
        className="flex items-center gap-1.5 h-10 px-3 rounded-lg border bg-card text-sm font-semibold text-muted-foreground hover:bg-accent transition-colors"
        title={lang === 'id' ? 'Switch to English' : 'Ganti ke Indonesia'}
      >
        <Globe size={15} aria-hidden />
        <span className="flex items-center gap-1">
          <span className={cn('transition-all', lang === 'id' ? 'text-primary font-bold' : '')}>ID</span>
          <span aria-hidden>/</span>
          <span className={cn('transition-all', lang === 'en' ? 'text-primary font-bold' : '')}>EN</span>
        </span>
      </button>
    </div>
  )
}
