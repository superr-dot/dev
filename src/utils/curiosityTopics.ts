export const CURIOSITY_STARTERS = [
  'AI agents & workflows',
  'Building my first app',
  'Open-source models',
  'Design & UX for AI',
  'AI in my major',
  'Weekend builds',
  'Ethics & AI policy',
] as const;

export type CuriosityStarter = (typeof CURIOSITY_STARTERS)[number];

/**
 * Pure helper to check whether a topic starter is currently represented in the
 * free-text curiosity note (case-insensitive substring check).
 */
export function hasCuriosityTopic(text: string, topic: string): boolean {
  return text.toLowerCase().includes(topic.toLowerCase());
}

/**
 * Pure helper to toggle a curiosity starter inside the user's free-text note
 * cleanly while preserving anything else they typed and respecting maxLength.
 */
export function toggleCuriosityTopic(
  currentText: string,
  topic: string,
  maxLength = 500
): string {
  const trimmed = currentText.trim();

  if (hasCuriosityTopic(trimmed, topic)) {
    const escaped = topic.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const removed = trimmed
      .replace(new RegExp(`(^|,\\s*)${escaped}(?=,|$)`, 'i'), '')
      .replace(/^,\s*/, '')
      .replace(/,\s*,/g, ',')
      .replace(/,\s*$/, '')
      .trim();
    return removed;
  }

  const next = trimmed.length === 0 ? topic : `${trimmed}, ${topic}`;
  return next.length <= maxLength ? next : currentText;
}
