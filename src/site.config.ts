import release from './data/release.json';

export const siteConfig = {
  DOWNLOAD_URL: import.meta.env.PUBLIC_DOWNLOAD_URL || release.downloadUrl,
  VERSION: release.version,
  INSTALLER_SIZE: release.installerSize,
  SHA256: release.sha256,
  CONTACT_EMAIL: import.meta.env.PUBLIC_CONTACT_EMAIL || '[CONTACT_EMAIL]',
  GITHUB_URL: import.meta.env.PUBLIC_GITHUB_URL || '[GITHUB_URL]',
  SETTINGS_FILE_PATH: '[SETTINGS_FILE_PATH]',
  DEMO_VIDEO: '[DEMO_VIDEO]',
  PRICE_NOTE: '[PRICE_NOTE]',
} as const;

export type ConfigKey = keyof typeof siteConfig;

export function isPlaceholder(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.length === 0 ||
    /^\[[A-Z0-9_]+\]$/.test(trimmed) ||
    trimmed.includes('TODO') ||
    trimmed.includes('REPLACE_WITH')
  );
}
