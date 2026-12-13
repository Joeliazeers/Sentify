import { Smile, Meh, Frown } from 'lucide-react'

// Every sentiment has an icon and a label so meaning never relies on color alone.
export const SENTIMENT = {
  positive: { Icon: Smile, text: 'text-positive', bg: 'bg-positive' },
  neutral:  { Icon: Meh,   text: 'text-neutral_s', bg: 'bg-neutral_s' },
  negative: { Icon: Frown, text: 'text-negative', bg: 'bg-negative' },
}

export const SENTIMENT_ORDER = ['positive', 'neutral', 'negative']

export const formatNumber = (n, lang) => n.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')
