const STOP_WORDS = new Set([
  'the',
  'a',
  'an',
  'is',
  'in',
  'it',
  'and',
  'to',
  'of'
]);

function topThreeWords (text) {
  const words = text.toLowerCase().match(/[a-z0-9]+/g) || [];
  const counts = new Map();

  for (const word of words) {
    if (!STOP_WORDS.has(word)) {
      counts.set(word, (counts.get(word) || 0) + 1);
    }
  }

  return [...counts.entries()]
    .sort((first, second) => second[1] - first[1])
    .slice(0, 3);
}

module.exports = topThreeWords;
