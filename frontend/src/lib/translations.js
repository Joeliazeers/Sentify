export const translations = {
  id: {
    title: 'Baca suasana kolom komentar YouTube',
    urlLabel: 'Link video YouTube',
    exampleTitle: 'Contoh pembacaan',
    example1: 'Penjelasannya runtut banget, langsung paham.',
    example2: 'Ada yang tahu lagu di menit 2:10?',
    example3: 'Suaranya kekecilan, susah diikuti.',
    pointHighlight: 'Komentar paling mewakili dari tiap sentimen',
    pointWords: 'Kata yang paling sering muncul',
    pointTranslate: 'Terjemahan ke Indonesia atau Inggris',
    model: 'Model: XLM-RoBERTa',
    neutral: 'Netral',
    verdict_positive: 'komentar bernada positif',
    verdict_neutral: 'komentar bernada netral',
    verdict_negative: 'komentar bernada negatif',
    distributionTitle: 'Distribusi sentimen',
    step3: 'Menjalankan model AI (XLM-RoBERTa)',
    highlightDesc: 'Lima komentar dengan tingkat keyakinan model tertinggi di tiap sentimen',
    wordCloudTitle: 'Kata yang sering muncul',
    timelineDesc: 'Rasio positif dan negatif mengikuti urutan komentar yang diambil',
    allComments: 'Semua komentar',
    confidence: 'yakin',
    likes: 'suka',
    done: 'selesai',
    cancel: 'Batalkan analisis',
    etaCalculating: 'Menghitung estimasi...',
    eta: 'Perkiraan sisa waktu',

    // Home.jsx
    subtitle: 'Masukkan link video YouTube dan biarkan AI menganalisis ribuan komentar dalam hitungan detik.',
    footer: 'Sentify • Analisis Sentimen Multilingual (Indonesia & Inggris)',
    invalidUrl: 'URL YouTube tidak valid. Contoh: https://www.youtube.com/watch?v=...',

    // SearchBar.jsx
    placeholderUrl: 'Tempel link YouTube di sini...',
    analyzing: 'Menganalisis...',
    analyze: 'Analisis',

    // Results.jsx
    analyzeOther: 'Analisis Video Lain',
    fromCache: 'Dari Cache',
    openYoutube: 'Buka di YouTube',
    finishedIn: 'Selesai dalam',
    reanalyze: 'Analisis Ulang',

    // SentimentChart.jsx
    positive: 'Positif',
    negative: 'Negatif',
    comments: 'komentar',

    // StatsCard.jsx
    statsTitle: 'Statistik Analisis',
    totalAnalyzed: 'Total Dianalisis',
    from: 'dari',
    filteredComments: 'Komentar Difilter',
    spamPromo: '(spam/promo/emoji)',
    analysisTime: 'Waktu Analisis',
    realTime: 'Waktu nyata',
    speed: 'Kecepatan',
    commentsPerSec: 'komentar/detik',

    // CommentHighlight.jsx
    highlightTitle: 'Komentar Representatif',
    anonymous: 'Anonim',
    positiveComments: 'Komentar Positif',
    negativeComments: 'Komentar Negatif',
    showMore: 'Lihat Semua',
    showAll: 'Tampilkan Semua',
    comments2: 'Komentar',

    // CommentsPage.jsx
    allPositiveComments: 'Semua Komentar Positif',
    allNegativeComments: 'Semua Komentar Negatif',
    backToResults: 'Kembali ke Hasil',
    page: 'Halaman',
    of: 'dari',
    prev: 'Sebelumnya',
    next: 'Berikutnya',
    pageFirst: 'Halaman pertama',
    pageLast: 'Halaman terakhir',
    noComments: 'Tidak ada komentar.',
    sortBy: 'Urutkan',
    sortConfidence: 'Konfidensi (Tinggi ke Rendah)',
    sortLikes: 'Like (Terbanyak ke Sedikit)',
    loadError: 'Gagal memuat komentar. Pastikan analisis sudah selesai.',
    loadingPage: 'Memuat halaman',
    showing: 'Menampilkan',
    outOf: 'dari',

    // WordCloudPanel.jsx
    wordCloudDesc: 'Kata yang paling sering muncul di komentar positif dan negatif',
    uniqueWords: 'kata unik',
    notEnoughData: 'Tidak cukup data kata',

    // LanguageToggle.jsx
    hideOriginal: 'Sembunyikan Asli',
    showOriginal: 'Lihat Asli',
    
    // TranslatedText.jsx
    translating: 'Menerjemahkan...',
    translate: 'Terjemahkan',

    // LoadingOverlay.jsx
    analyzingComments: 'Menganalisis Komentar...',
    step1: 'Mengambil komentar dari YouTube',
    step2: 'Memfilter spam & komentar tidak relevan',
    step4: 'Menyusun hasil analisis',

    // SentimentTimeline.jsx
    timelineTitle: 'Timeline Sentimen',
    timelineBatch: 'Kelompok',
    timelineNoData: 'Data timeline tidak tersedia untuk hasil dari cache lama.',

    // CommentsPage.jsx (search)
    searchPlaceholder: 'Cari komentar atau nama pengguna...',
    searchResultsFor: 'hasil untuk',
    clearSearch: 'Hapus',
    noSearchResults: 'Tidak ada komentar yang cocok.',
  },
  en: {
    title: 'Read the mood of a YouTube comment section',
    urlLabel: 'YouTube video link',
    exampleTitle: 'Example reading',
    example1: 'Such a clear explanation, I got it right away.',
    example2: 'Anyone know the song at 2:10?',
    example3: 'The audio is too quiet, hard to follow.',
    pointHighlight: 'The most representative comments for each sentiment',
    pointWords: 'The words that come up most',
    pointTranslate: 'Translation into Indonesian or English',
    model: 'Model: XLM-RoBERTa',
    neutral: 'Neutral',
    verdict_positive: 'of comments are positive',
    verdict_neutral: 'of comments are neutral',
    verdict_negative: 'of comments are negative',
    distributionTitle: 'Sentiment distribution',
    step3: 'Running AI model (XLM-RoBERTa)',
    highlightDesc: 'The five comments the model is most confident about, per sentiment',
    wordCloudTitle: 'Frequent words',
    timelineDesc: 'Positive and negative ratio across the order comments were fetched',
    allComments: 'All comments',
    confidence: 'confident',
    likes: 'likes',
    done: 'done',
    cancel: 'Cancel analysis',
    etaCalculating: 'Calculating estimate...',
    eta: 'Estimated time remaining',

    // Home.jsx
    subtitle: 'Paste a YouTube video link and let AI analyze thousands of comments in seconds.',
    footer: 'Sentify • Multilingual Sentiment Analysis (Indonesian & English)',
    invalidUrl: 'Invalid YouTube URL. Example: https://www.youtube.com/watch?v=...',

    // SearchBar.jsx
    placeholderUrl: 'Paste YouTube link here...',
    analyzing: 'Analyzing...',
    analyze: 'Analyze',

    // Results.jsx
    analyzeOther: 'Analyze Another Video',
    fromCache: 'From Cache',
    openYoutube: 'Open in YouTube',
    finishedIn: 'Finished in',
    reanalyze: 'Reanalyze',

    // SentimentChart.jsx
    positive: 'Positive',
    negative: 'Negative',
    comments: 'comments',

    // StatsCard.jsx
    statsTitle: 'Analysis Statistics',
    totalAnalyzed: 'Total Analyzed',
    from: 'out of',
    filteredComments: 'Filtered Comments',
    spamPromo: '(spam/promo/emoji)',
    analysisTime: 'Analysis Time',
    realTime: 'Real-time',
    speed: 'Speed',
    commentsPerSec: 'comments/sec',

    // CommentHighlight.jsx
    highlightTitle: 'Representative Comments',
    anonymous: 'Anonymous',
    positiveComments: 'Positive Comments',
    negativeComments: 'Negative Comments',
    showMore: 'Show All',
    showAll: 'Show All',
    comments2: 'Comments',

    // CommentsPage.jsx
    allPositiveComments: 'All Positive Comments',
    allNegativeComments: 'All Negative Comments',
    backToResults: 'Back to Results',
    page: 'Page',
    of: 'of',
    prev: 'Previous',
    next: 'Next',
    pageFirst: 'First page',
    pageLast: 'Last page',
    noComments: 'No comments found.',
    sortBy: 'Sort by',
    sortConfidence: 'Confidence (High to Low)',
    sortLikes: 'Likes (Most to Least)',
    loadError: 'Failed to load comments. Make sure the analysis is complete.',
    loadingPage: 'Loading page',
    showing: 'Showing',
    outOf: 'of',

    // WordCloudPanel.jsx
    wordCloudDesc: 'Most frequently used words in positive and negative comments',
    uniqueWords: 'unique words',
    notEnoughData: 'Not enough word data',

    // LanguageToggle.jsx
    hideOriginal: 'Hide Original',
    showOriginal: 'Show Original',
    
    // TranslatedText.jsx
    translating: 'Translating...',
    translate: 'Translate',

    // LoadingOverlay.jsx
    analyzingComments: 'Analyzing Comments...',
    step1: 'Fetching comments from YouTube',
    step2: 'Filtering spam & irrelevant comments',
    step4: 'Compiling analysis results',

    // SentimentTimeline.jsx
    timelineTitle: 'Sentiment Timeline',
    timelineBatch: 'Batch',
    timelineNoData: 'Timeline data is not available for older cached results.',

    // CommentsPage.jsx (search)
    searchPlaceholder: 'Search comments or usernames...',
    searchResultsFor: 'results for',
    clearSearch: 'Clear',
    noSearchResults: 'No comments match your search.',
  }
}
