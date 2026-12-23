import { describe, expect, it } from 'vitest';
import { DEMO_AUTOMATION_STEPS, demoSearch } from '../../src/lib/demoSearch';
import { suggestPcMode } from '../../src/lib/pcChecker';
import { filterFaq } from '../../src/lib/faqFilter';
import { getReleaseInfo, formatPowerShellVerifyCommand } from '../../src/lib/release';
import faqContent from '../../src/content/faq.json';

describe('demoSearch', () => {
  it('uses demo queries that show one, two, then three results', () => {
    const resultCounts = DEMO_AUTOMATION_STEPS.map((query) => demoSearch(query).results.length);
    expect(resultCounts).toEqual([1, 2, 3]);
  });

  it('returns empty status for blank query', () => {
    const res = demoSearch('   ');
    expect(res.status).toBe('empty');
    expect(res.results).toHaveLength(0);
  });

  it('returns ONE card when a single file is clearly ahead and >= 0.55', () => {
    const res = demoSearch('speech to text page');
    expect(res.status).toBe('one');
    expect(res.results).toHaveLength(1);
    expect(res.results[0].file.name).toBe('Screenshot (482).png');
    expect(res.results[0].score).toBeGreaterThanOrEqual(0.55);
  });

  it('returns up to THREE cards when query is broad or files are close', () => {
    const res = demoSearch('pdf');
    expect(res.status).toBe('three');
    expect(res.results.length).toBeGreaterThan(1);
    expect(res.results.length).toBeLessThanOrEqual(3);
  });

  it('returns none when nothing is close', () => {
    const res = demoSearch('quantum astrophysics telescope');
    expect(res.status).toBe('none');
    expect(res.results).toHaveLength(0);
  });
});

describe('suggestPcMode', () => {
  it('suggests Low mode when no NVIDIA GPU is reported', () => {
    const res = suggestPcMode({
      hardwareConcurrency: 8,
      deviceMemory: 8,
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      gpuRenderer: 'ANGLE (Intel, Intel(R) UHD Graphics 620 Direct3D11)',
    });
    expect(res.mode).toBe('Low');
    expect(res.isWindows).toBe(true);
    expect(res.hasNvidia).toBe(false);
  });

  it('suggests Mid mode for standard NVIDIA GPU', () => {
    const res = suggestPcMode({
      hardwareConcurrency: 12,
      deviceMemory: 8,
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      gpuRenderer: 'ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 Laptop GPU Direct3D11)',
    });
    expect(res.mode).toBe('Mid');
    expect(res.hasNvidia).toBe(true);
  });

  it('suggests High mode for high-end NVIDIA RTX GPU', () => {
    const res = suggestPcMode({
      hardwareConcurrency: 16,
      deviceMemory: 8,
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      gpuRenderer: 'ANGLE (NVIDIA, NVIDIA GeForce RTX 4090 Direct3D11)',
    });
    expect(res.mode).toBe('High');
  });
});

describe('filterFaq', () => {
  it('returns all items when query is empty', () => {
    expect(filterFaq(faqContent.items, '')).toHaveLength(faqContent.items.length);
  });

  it('filters by question or answer text', () => {
    const filtered = filterFaq(faqContent.items, 'internet');
    expect(filtered.length).toBeGreaterThanOrEqual(1);
    expect(filtered.some((i) => i.id === 'internet')).toBe(true);
  });

  it('returns empty array when nothing matches', () => {
    expect(filterFaq(faqContent.items, 'zzzzzzzzzz')).toHaveLength(0);
  });
});

describe('release reader', () => {
  it('reads release.json fields cleanly', () => {
    const info = getReleaseInfo();
    expect(info.version).toBeTruthy();
    expect(info.releaseDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(info.installerFileName).toBe('SmartFileFinderSetup.exe');
  });

  it('formats PowerShell Get-FileHash command', () => {
    const cmd = formatPowerShellVerifyCommand('SmartFileFinderSetup.exe');
    expect(cmd).toContain('Get-FileHash');
    expect(cmd).toContain('SmartFileFinderSetup.exe');
    expect(cmd).toContain('SHA256');
  });
});
