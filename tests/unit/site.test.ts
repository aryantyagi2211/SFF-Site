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
  it('suggests High when the entered NVIDIA VRAM, RAM, and free space meet High requirements', () => {
    const res = suggestPcMode({
      pcBrand: 'Dell',
      ramGb: 24,
      gpuBrand: 'nvidia',
      gpuModel: 'RTX 4090',
      vramGb: 12,
      freeSpaceGb: 9,
    });
    expect(res.mode).toBe('High');
    expect(res.pcBrand).toBe('Dell');
    expect(res.gpuName).toContain('RTX 4090');
  });

  it('suggests Mid when the entered NVIDIA VRAM, RAM, and free space meet Mid requirements', () => {
    const res = suggestPcMode({
      pcBrand: '',
      ramGb: 12,
      gpuBrand: 'nvidia',
      gpuModel: '',
      vramGb: 4,
      freeSpaceGb: 9,
    });
    expect(res.mode).toBe('Mid');
  });

  it('limits a higher hardware recommendation to Low when only 6–8 GB is free', () => {
    const res = suggestPcMode({
      pcBrand: '',
      ramGb: 24,
      gpuBrand: 'nvidia',
      gpuModel: '',
      vramGb: 12,
      freeSpaceGb: 8,
    });
    expect(res.mode).toBe('Low');
    expect(res.reason).toContain('at least 9 GB free');
  });

  it('reports that no mode fits when less than 6 GB is free', () => {
    const res = suggestPcMode({
      pcBrand: '',
      ramGb: 8,
      gpuBrand: 'integrated',
      gpuModel: '',
      vramGb: null,
      freeSpaceGb: 5.5,
    });
    expect(res.mode).toBeNull();
    expect(res.reason).toContain('at least 6 GB');
  });

  it('recommends Low for unsupported GPU brands', () => {
    const res = suggestPcMode({
      pcBrand: '',
      ramGb: 32,
      gpuBrand: 'amd',
      gpuModel: '',
      vramGb: null,
      freeSpaceGb: 10,
    });
    expect(res.mode).toBe('Low');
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
