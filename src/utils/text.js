export function splitLastWord(text) {
  const words = text.trim().split(' ');
  if (words.length < 2) return { start: '', last: text };
  return { start: `${words.slice(0, -1).join(' ')} `, last: words[words.length - 1] };
}

export function splitSteps(text) {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !/^step\s*\d+$/i.test(line));
}

export function formatNumber(index) {
  return String(index + 1).padStart(2, '0');
}
