const toneStyles = {
  ok: {
    bar: 'bg-emerald-500',
    text: 'text-emerald-700 dark:text-emerald-300',
  },
  warning: {
    bar: 'bg-amber-500',
    text: 'text-amber-700 dark:text-amber-300',
  },
  danger: {
    bar: 'bg-rose-500',
    text: 'text-rose-700 dark:text-rose-300',
  },
}

const LimitBars = ({ limits }) => (
  <div className="space-y-4">
    {limits.map((item) => {
      const tone = toneStyles[item.tone]

      return (
        <article key={item.id} className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <p className="font-semibold text-slate-700 dark:text-slate-100">{item.label}</p>
            <p className="text-slate-500 dark:text-slate-300">
              {item.used} / {item.limit}
            </p>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div className={`h-full rounded-full transition-all ${tone.bar}`} style={{ width: `${item.percent}%` }} />
          </div>
          <p className={`text-sm font-medium ${tone.text}`}>{item.status} символов</p>
        </article>
      )
    })}
  </div>
)

export default LimitBars
