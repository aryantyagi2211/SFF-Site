import iconsData from '@iconify-json/material-symbols/icons.json';

type IconEntry = {
  body: string;
  width?: number;
  height?: number;
};

const icons = iconsData.icons as Record<string, IconEntry>;
const aliases = (iconsData as { aliases?: Record<string, { parent: string }> }).aliases || {};

const NAME_OVERRIDES: Record<string, string> = {
  // Material Symbols names that map to specific iconify keys if needed
};

export function getIconSvg(name: string): { body: string; viewBox: string } {
  const normalized = (NAME_OVERRIDES[name] || name).replace(/_/g, '-');
  const candidates = [
    `${normalized}-outline`,
    normalized,
    `${normalized}-rounded`,
  ];

  for (const key of candidates) {
    if (icons[key]) {
      const w = icons[key].width ?? iconsData.width ?? 24;
      const h = icons[key].height ?? iconsData.height ?? 24;
      return { body: icons[key].body, viewBox: `0 0 ${w} ${h}` };
    }
    if (aliases[key]?.parent && icons[aliases[key].parent]) {
      const parent = icons[aliases[key].parent];
      const w = parent.width ?? iconsData.width ?? 24;
      const h = parent.height ?? iconsData.height ?? 24;
      return { body: parent.body, viewBox: `0 0 ${w} ${h}` };
    }
  }

  // Fallback to search-outline or empty circle
  const fallback = icons['help-outline'] || icons['search'];
  return {
    body: fallback?.body ?? '<circle cx="12" cy="12" r="8" fill="currentColor" />',
    viewBox: '0 0 24 24',
  };
}
