export interface FaqEntry {
  id: string;
  icon: string;
  question: string;
  answer: string;
}

export function filterFaq(items: FaqEntry[], query: string): FaqEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter(
    (item) =>
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q),
  );
}
