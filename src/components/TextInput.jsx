import { useEffect, useRef } from 'react'
import { FiFileText } from 'react-icons/fi'

const TextInput = ({ value, onChange }) => {
  const textAreaRef = useRef(null)

  useEffect(() => {
    if (!textAreaRef.current) {
      return
    }

    textAreaRef.current.style.height = 'auto'
    textAreaRef.current.style.height = `${textAreaRef.current.scrollHeight}px`
  }, [value])

  return (
    <section className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/90">
      <label htmlFor="text" className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
        <FiFileText className="size-4" />
        Текст для анализа
      </label>
      <textarea
        id="text"
        ref={textAreaRef}
        value={value}
        onChange={onChange}
        placeholder="Вставьте или напишите текст..."
        className="min-h-[280px] w-full resize-none rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-base leading-relaxed text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-900"
      />
    </section>
  )
}

export default TextInput
