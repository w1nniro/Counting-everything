import { FiAlignLeft, FiBookOpen, FiClock, FiHash, FiType } from 'react-icons/fi'
import LimitBars from './LimitBars'

const statsCards = [
  { key: 'charsWithSpaces', title: 'Символы (с пробелами)', icon: FiHash },
  { key: 'charsWithoutSpaces', title: 'Символы (без пробелов)', icon: FiType },
  { key: 'words', title: 'Слова', icon: FiBookOpen },
  { key: 'sentences', title: 'Предложения', icon: FiAlignLeft },
  { key: 'paragraphs', title: 'Абзацы', icon: FiAlignLeft },
]

const StatsPanel = ({ stats, limits }) => (
  <aside className="space-y-4">
    <section className="grid gap-3 sm:grid-cols-2">
      {statsCards.map((card) => {
        const Icon = card.icon

        return (
          <article
            key={card.key}
            className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900"
          >
            <p className="mb-2 inline-flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Icon className="size-3.5" />
              {card.title}
            </p>
            <p className="text-2xl font-semibold text-slate-900 dark:text-slate-100">{stats[card.key]}</p>
          </article>
        )
      })}
      <article className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:col-span-2">
        <p className="mb-2 inline-flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <FiClock className="size-3.5" />
          Время чтения
        </p>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Про себя: {stats.readingSilent}</p>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Вслух: {stats.readingAloud}</p>
      </article>
    </section>

    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <h2 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-100">Лимиты платформ</h2>
      <LimitBars limits={limits} />
    </section>
  </aside>
)

export default StatsPanel
