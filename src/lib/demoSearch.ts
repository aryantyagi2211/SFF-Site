export interface DemoFile {
  id: string;
  name: string;
  type: 'picture' | 'pdf' | 'text';
  folder: string;
  reason: string;
  content: string;
  tags: string[];
}

export interface DemoSearchResult {
  file: DemoFile;
  score: number;
  percent: number;
}

export interface DemoSearchResponse {
  status: 'empty' | 'one' | 'three' | 'none';
  results: DemoSearchResult[];
}

export const DEMO_CHIP_EXAMPLES = [
  'speech to text page',
  'the photo of the electricity bill',
  'the PDF about pricing',
  'my notes about corrective retrieval',
  'vacation receipt from hotel',
  'python error screenshot',
] as const;

export const DEMO_AUTOMATION_STEPS = [
  'speech to text page',
  'files about pricing and retrieval',
  'pdf',
] as const;

export const DEMO_FILES: DemoFile[] = [
  {
    id: 'screenshot-482',
    name: 'Screenshot (482).png',
    type: 'picture',
    folder: 'Pictures',
    reason: 'Speech to text settings page.',
    content: 'Screenshot of Windows speech to text microphone settings page with toggle and language dropdown.',
    tags: ['screenshot', 'speech', 'text', 'voice', 'settings', 'page', 'microphone'],
  },
  {
    id: 'electricity-bill-march',
    name: 'electricity_bill_march.jpg',
    type: 'picture',
    folder: 'Pictures / Bills',
    reason: 'Photo of a paper power bill showing amount due.',
    content: 'Photo of electricity bill for March showing meter reading, power company logo, and amount due.',
    tags: ['photo', 'picture', 'electricity', 'power', 'bill', 'utility', 'march', 'invoice'],
  },
  {
    id: 'pricing-plan-pdf',
    name: 'pricing_plan.pdf',
    type: 'pdf',
    folder: 'Documents / Work',
    reason: 'Monthly plan prices and tiers.',
    content: 'PDF document comparing monthly pricing plans, starter tier, pro tier, and annual discount.',
    tags: ['pdf', 'pricing', 'price', 'plan', 'monthly', 'tiers', 'cost'],
  },
  {
    id: 'rag-notes-md',
    name: 'rag_notes.md',
    type: 'text',
    folder: 'Documents / Notes',
    reason: 'Notes on corrective retrieval.',
    content: 'Markdown notes on corrective retrieval augmented generation, embeddings, and local search.',
    tags: ['notes', 'markdown', 'corrective', 'retrieval', 'rag', 'embeddings', 'search'],
  },
  {
    id: 'hotel-receipt-pdf',
    name: 'hotel_receipt_jaipur.pdf',
    type: 'pdf',
    folder: 'Documents / Travel',
    reason: 'Hotel stay invoice and check-out total.',
    content: 'Vacation hotel receipt from Jaipur stay including room nights, taxes, and payment confirmation.',
    tags: ['pdf', 'vacation', 'hotel', 'receipt', 'travel', 'invoice', 'stay'],
  },
  {
    id: 'python-traceback-png',
    name: 'Screenshot (519).png',
    type: 'picture',
    folder: 'Pictures / Screenshots',
    reason: 'Terminal window with Python traceback error.',
    content: 'Screenshot of terminal showing Python ModuleNotFoundError traceback and virtual environment path.',
    tags: ['screenshot', 'python', 'error', 'traceback', 'bug', 'terminal', 'code'],
  },
  {
    id: 'resume-aryan-pdf',
    name: 'Aryan_Resume_2026.pdf',
    type: 'pdf',
    folder: 'Documents / Career',
    reason: 'One-page CV with projects and skills.',
    content: 'Resume and curriculum vitae listing Python, PyQt6, Windows desktop apps, and university projects.',
    tags: ['pdf', 'resume', 'cv', 'work', 'career', 'job'],
  },
  {
    id: 'grocery-list-txt',
    name: 'weekend_groceries.txt',
    type: 'text',
    folder: 'Desktop',
    reason: 'Short shopping list for milk, bread, and fruit.',
    content: 'Plain text shopping list with milk, bread, coffee beans, apples, and tomatoes.',
    tags: ['text', 'groceries', 'shopping', 'list', 'food'],
  },
  {
    id: 'q3-budget-csv',
    name: 'q3_expenses.csv',
    type: 'text',
    folder: 'Documents / Finance',
    reason: 'Spreadsheet of monthly office expenses.',
    content: 'CSV spreadsheet tracking software subscriptions, internet bill, and office supplies for Q3.',
    tags: ['csv', 'spreadsheet', 'budget', 'expenses', 'finance', 'monthly'],
  },
  {
    id: 'lecture-slides-pdf',
    name: 'ml_lecture_04.pdf',
    type: 'pdf',
    folder: 'Documents / Study',
    reason: 'University slides on neural networks and vectors.',
    content: 'Lecture slides covering vector similarity, cosine distance, and dense embeddings.',
    tags: ['pdf', 'lecture', 'slides', 'study', 'vectors', 'embeddings'],
  },
  {
    id: 'wifi-password-jpg',
    name: 'router_label.jpg',
    type: 'picture',
    folder: 'Pictures',
    reason: 'Photo of router sticker with Wi-Fi name and key.',
    content: 'Close-up photo of home router back label showing SSID and Wi-Fi password.',
    tags: ['photo', 'picture', 'wifi', 'router', 'password', 'network'],
  },
  {
    id: 'meeting-notes-docx',
    name: 'client_brief_oct.docx',
    type: 'text',
    folder: 'Documents / Clients',
    reason: 'Client project brief and delivery dates.',
    content: 'Word document with client website requirements, launch timeline, and feedback notes.',
    tags: ['word', 'client', 'brief', 'contract', 'meeting', 'notes'],
  },
];

const SYNONYMS: Record<string, string[]> = {
  photo: ['picture', 'image', 'jpg', 'png'],
  picture: ['photo', 'image', 'screenshot', 'jpg', 'png'],
  screenshot: ['picture', 'image', 'screen', 'png'],
  bill: ['invoice', 'receipt', 'power', 'electricity'],
  electricity: ['power', 'utility', 'energy', 'bill'],
  pricing: ['price', 'cost', 'plan', 'tiers'],
  notes: ['note', 'markdown', 'md', 'writing'],
  resume: ['cv', 'career', 'job'],
  vacation: ['travel', 'trip', 'hotel'],
  error: ['bug', 'traceback', 'crash', 'issue'],
  rag: ['retrieval', 'corrective', 'embeddings'],
};

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'of', 'in', 'on', 'with', 'about', 'for', 'my', 'from', 'to', 'and', 'is', 'it',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

function scoreFile(tokens: string[], file: DemoFile): number {
  if (tokens.length === 0) return 0;

  const haystack = `${file.name} ${file.reason} ${file.content} ${file.folder} ${file.type}`.toLowerCase();
  const tagSet = new Set(file.tags.map((t) => t.toLowerCase()));

  let matchedWeight = 0;
  for (const token of tokens) {
    if (tagSet.has(token)) {
      matchedWeight += 1.0;
      continue;
    }
    if (haystack.includes(token)) {
      matchedWeight += 0.85;
      continue;
    }
    const syns = SYNONYMS[token] || [];
    const synMatch = syns.some((s) => tagSet.has(s) || haystack.includes(s));
    if (synMatch) {
      matchedWeight += 0.65;
    }
  }

  const baseScore = matchedWeight / tokens.length;
  // Slight boost if multiple tokens match strongly
  const coverageBonus = matchedWeight >= tokens.length ? 0.08 : 0;
  return Math.min(0.96, Number((baseScore * 0.88 + coverageBonus).toFixed(2)));
}

export function demoSearch(query: string): DemoSearchResponse {
  const trimmed = query.trim();
  if (!trimmed) {
    return { status: 'empty', results: [] };
  }

  const tokens = tokenize(trimmed);
  if (tokens.length === 0) {
    return { status: 'none', results: [] };
  }

  const scored = DEMO_FILES.map((file) => {
    const score = scoreFile(tokens, file);
    return {
      file,
      score,
      percent: Math.round(score * 100),
    };
  })
    .filter((item) => item.score >= 0.25)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return { status: 'none', results: [] };
  }

  const best = scored[0];
  const second = scored[1];

  if (best.score >= 0.55 && (!second || best.score - second.score >= 0.14)) {
    return { status: 'one', results: [best] };
  }

  return { status: 'three', results: scored.slice(0, 3) };
}
