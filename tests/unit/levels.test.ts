import { describe, expect, it } from 'vitest';
import { LEVELS } from '../../src/lib/levels';

describe('LevelScene configs', () => {
  it('Home (WORLD 1-1 SUNNY HILLS) has exactly 9 clouds, 2 trees, and 3 bushes', () => {
    const home = LEVELS.home;
    expect(home.worldLabel).toBe('WORLD 1-1 SUNNY HILLS');
    const clouds = home.props.filter((p) => p.kind === 'cloud').length;
    const trees = home.props.filter((p) => p.kind === 'tree').length;
    const bushes = home.props.filter((p) => p.kind === 'bush').length;
    expect(clouds).toBe(9);
    expect(trees).toBe(2);
    expect(bushes).toBe(3);
  });

  it('defines all 21 Stitch levels plus 404 with banded sky colors', () => {
    const expectedIds = [
      'home',
      'how-it-works',
      'features',
      'who-its-for',
      'why-different',
      'devices',
      'download',
      'voice-guide',
      'privacy',
      'faq',
      'roadmap',
      'about',
      'download-started',
      'quick-start',
      'results-and-tips',
      'speed',
      'under-the-hood',
      'settings',
      'test-results',
      'whats-new',
      'licenses',
      '404',
    ];
    for (const id of expectedIds) {
      expect(LEVELS[id]).toBeDefined();
      expect(LEVELS[id].skyBands.length).toBeGreaterThanOrEqual(4);
      expect(LEVELS[id].worldLabel.length).toBeGreaterThan(0);
    }
  });
});
