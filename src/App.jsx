import { useEffect, useMemo, useState } from 'react'
import { FiMoon, FiSun } from 'react-icons/fi'
import CopyButton from './components/CopyButton'
import StatsPanel from './components/StatsPanel'
import TextInput from './components/TextInput'
import { copyTextWithFallback } from './utils/clipboard'
import { buildCopyText, getLimitsSummary, getStats } from './utils/textStats'

function App() {
  const [text, setText] = useState(localStorage.getItem('text-content') ?? '')
  const [theme, setTheme] = useState(localStorage.getItem('theme-mode') ?? 'light')
  const [copied, setCopied] = useState(false)

  const stats = useMemo(() => getStats(text), [text])
  const limits = useMemo(() => getLimitsSummary(stats.charsWithSpaces), [stats.charsWithSpaces])

  useEffect(() => {
    localStorage.setItem('text-content', text)
  }, [text])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme-mode', theme)
  }, [theme])

  const handleCopy = async () => {
    try {
      await copyTextWithFallback(buildCopyText(stats, limits))
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 text-slate-800 transition-colors dark:bg-slate-950 dark:text-slate-100 sm:px-6">
      <main className="mx-auto max-w-6xl space-y-5">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">Подсчёт всего</h1>
          </div>
          <button
            type="button"
            onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
          >
            {theme === 'light' ? <FiMoon className="size-4" /> : <FiSun className="size-4" />}
            {theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
          </button>
        </header>

        <section className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-3">
            <TextInput value={text} onChange={(event) => setText(event.target.value)} />
            <div className="flex items-center gap-3">
              <CopyButton onCopy={handleCopy} />
              {copied && (
                <span className="rounded-md bg-emerald-100 px-2 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                  Скопировано!
                </span>
              )}
            </div>
          </div>
          <StatsPanel stats={stats} limits={limits} />
        </section>
      </main>
    </div>
  )
}

export default App
