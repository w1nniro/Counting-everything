import { PLATFORM_LIMITS, READING_SPEED } from '../constants/config'

export const countCharsWithSpaces = (text) => text.length

export const countCharsWithoutSpaces = (text) => text.replace(/\s/g, '').length

export const countWords = (text) => text.split(/\s+/).filter(Boolean).length

export const countSentences = (text) =>
  text
    .split(/[.!?]+/)
    .map((chunk) => chunk.trim())
    .filter(Boolean).length

export const countParagraphs = (text) =>
  text
    .split(/\n+/)
    .map((chunk) => chunk.trim())
    .filter(Boolean).length

export const formatReadingTime = (words, wordsPerMinute) => {
  if (!words) {
    return '0 мин 0 сек'
  }

  const totalSeconds = Math.ceil((words / wordsPerMinute) * 60)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return `${minutes} мин ${seconds} сек`
}

export const getLimitState = (current, limit) => {
  const ratio = current / limit

  if (ratio > 1) {
    return {
      tone: 'danger',
      status: `Превышено на ${current - limit}`,
      percent: 100,
    }
  }

  if (ratio >= 0.8) {
    return {
      tone: 'warning',
      status: `Осталось ${limit - current}`,
      percent: ratio * 100,
    }
  }

  return {
    tone: 'ok',
    status: `Осталось ${limit - current}`,
    percent: ratio * 100,
  }
}

export const getStats = (text) => {
  const charsWithSpaces = countCharsWithSpaces(text)
  const words = countWords(text)

  return {
    charsWithSpaces,
    charsWithoutSpaces: countCharsWithoutSpaces(text),
    words,
    sentences: countSentences(text),
    paragraphs: countParagraphs(text),
    readingSilent: formatReadingTime(words, READING_SPEED.silent),
    readingAloud: formatReadingTime(words, READING_SPEED.aloud),
  }
}

export const getLimitsSummary = (charsWithSpaces) =>
  PLATFORM_LIMITS.map((platform) => ({
    ...platform,
    ...getLimitState(charsWithSpaces, platform.limit),
    used: charsWithSpaces,
  }))

export const buildCopyText = (stats, limits) =>
  [
    `Символов: ${stats.charsWithSpaces} (без пробелов: ${stats.charsWithoutSpaces})`,
    `Слов: ${stats.words}`,
    `Предложений: ${stats.sentences}`,
    `Абзацев: ${stats.paragraphs}`,
    `Время чтения про себя: ${stats.readingSilent}`,
    `Время чтения вслух: ${stats.readingAloud}`,
    'Лимиты:',
    ...limits.map((limit) => `- ${limit.label}: ${limit.used} / ${limit.limit} (${limit.status.toLowerCase()})`),
  ].join('\n')
