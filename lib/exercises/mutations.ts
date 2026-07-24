/**
 * Breton initial-consonant mutations (soft/lenition, spirant, hard) that
 * commonly show up right after the words taught in early lessons
 * (possessives, "an"/"ar"/"al", etc.). Keyed by the unmutated initial
 * sequence, each entry lists the forms it can mutate into.
 *
 * This is intentionally a flat lookup rather than a full mutation grammar:
 * enough to recognize "the learner produced a correctly mutated form" for
 * QCM/reorder exercises without implementing the full trigger rules.
 */
const MUTATION_MAP: Record<string, string[]> = {
  k: ["g", "c'h"],
  t: ["d", "z"],
  p: ["b", "f"],
  g: ["c'h", "'h"],
  gw: ["w", "kw"],
  b: ["v", "p"],
  d: ["z", "t"],
  m: ["v"],
};

function splitInitial(word: string): { initial: string; rest: string } | null {
  const lower = word.toLowerCase();
  for (const initial of Object.keys(MUTATION_MAP).sort((a, b) => b.length - a.length)) {
    if (lower.startsWith(initial)) {
      return { initial, rest: lower.slice(initial.length) };
    }
  }
  return null;
}

/**
 * If `candidate` is a plausible mutated form of `base` (or vice versa),
 * returns a human-readable rule description for feedback. Otherwise null.
 */
export function detectMutation(base: string, candidate: string): string | null {
  const baseWord = base.trim().split(/\s+/).pop() ?? base;
  const candidateWord = candidate.trim().split(/\s+/).pop() ?? candidate;

  if (baseWord.toLowerCase() === candidateWord.toLowerCase()) return null;

  const baseSplit = splitInitial(baseWord);
  const candidateSplit = splitInitial(candidateWord);
  if (!baseSplit || !candidateSplit) return null;
  if (baseSplit.rest !== candidateSplit.rest) return null;

  const mutations = MUTATION_MAP[baseSplit.initial] ?? [];
  if (mutations.includes(candidateSplit.initial)) {
    return `mutation : "${baseSplit.initial}" devient "${candidateSplit.initial}" (ex. "${baseWord}" → "${candidateWord}")`;
  }

  const reverseMutations = MUTATION_MAP[candidateSplit.initial] ?? [];
  if (reverseMutations.includes(baseSplit.initial)) {
    return `mutation : "${candidateSplit.initial}" devient "${baseSplit.initial}" (ex. "${candidateWord}" → "${baseWord}")`;
  }

  return null;
}
