const modes = {
  upper: (t) => t.toUpperCase(),
  lower: (t) => t.toLowerCase(),
  title: (t) =>
    t.replace(/\S+/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()),
  sentence: (t) =>
    t.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, (m) => m.toUpperCase()),
  toggle: (t) =>
    t.replace(/./g, (ch) => (ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase())),
}

export function convertCase(text, mode) {
  const fn = modes[mode]
  if (!fn) return text
  return fn(text)
}

export const CASE_MODES = ['upper', 'lower', 'title', 'sentence', 'toggle']