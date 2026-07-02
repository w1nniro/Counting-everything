import { FiCopy } from 'react-icons/fi'

const CopyButton = ({ onCopy }) => (
  <button
    type="button"
    onClick={onCopy}
    className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 dark:bg-sky-500 dark:hover:bg-sky-400 dark:focus-visible:ring-sky-700"
  >
    <FiCopy className="size-4" />
    Копировать статистику
  </button>
)

export default CopyButton
