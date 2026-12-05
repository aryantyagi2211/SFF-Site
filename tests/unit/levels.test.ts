import { describe, expect, it } from 'vitest';
import {
  LEVELS,
  computePlatformRect,
  computeRingRect,
  getLayoutSignature,
} from '../../src/levels';

describe('src/levels.ts fixed level-screen configs', () => {
  it('gives every route a unique layout signature', () => {
    const signatures = Object.values(LEVELS).map((lvl) => getLayoutSignature(lvl));
    expect(new Set(signatures).size).toBe(signatures.length);
  });

  it('verifies exact desktop counts for all 21 levels', () => {
    expect(LEVELS.home.platforms).toHaveLength(4);
    expect(LEVELS.home.rings).toHaveLength(3);
    expect(LEVELS.home.extras.filter((e) => e.kind === 'cloud')).toHaveLength(5);
    expect(LEVELS.home.extras.filter((e) => e.kind === 'hill')).toHaveLength(2);

    expect(LEVELS['how-it-works'].platforms).toHaveLength(4);
    expect(LEVELS['how-it-works'].rings).toHaveLength(4);
    expect(LEVELS['how-it-works'].extras.filter((e) => e.kind === 'torch')).toHaveLength(2);

    expect(LEVELS.features.platforms).toHaveLength(5);
    expect(LEVELS.features.rings).toHaveLength(3);
    expect(LEVELS.features.extras.filter((e) => e.kind === 'cloud')).toHaveLength(3);

    expect(LEVELS['who-its-for'].platforms).toHaveLength(4);
    expect(LEVELS['who-its-for'].rings).toHaveLength(3);
    expect(LEVELS['who-its-for'].extras.filter((e) => e.kind === 'cactus')).toHaveLength(2);
    expect(LEVELS['who-its-for'].extras.filter((e) => e.kind === 'house')).toHaveLength(1);

    expect(LEVELS['why-different'].platforms).toHaveLength(4);
    expect(LEVELS['why-different'].rings).toHaveLength(3);
    expect(LEVELS['why-different'].extras.filter((e) => e.kind === 'snow')).toHaveLength(6);

    expect(LEVELS.devices.platforms).toHaveLength(4);
    expect(LEVELS.devices.rings).toHaveLength(3);
    expect(LEVELS.devices.extras.filter((e) => e.kind === 'gear')).toHaveLength(2);

    expect(LEVELS.download.platforms).toHaveLength(3);
    expect(LEVELS.download.rings).toHaveLength(3);
    expect(LEVELS.download.extras.filter((e) => e.kind === 'tower')).toHaveLength(2);

    expect(LEVELS['voice-guide'].platforms).toHaveLength(4);
    expect(LEVELS['voice-guide'].rings).toHaveLength(3);
    expect(LEVELS['voice-guide'].extras.filter((e) => e.kind === 'star')).toHaveLength(8);
    expect(LEVELS['voice-guide'].extras.filter((e) => e.kind === 'arcade')).toHaveLength(2);

    expect(LEVELS.privacy.platforms).toHaveLength(3);
    expect(LEVELS.privacy.rings).toHaveLength(2);
    expect(LEVELS.privacy.extras.filter((e) => e.kind === 'shield')).toHaveLength(2);

    expect(LEVELS.faq.platforms).toHaveLength(3);
    expect(LEVELS.faq.rings).toHaveLength(5);

    expect(LEVELS.roadmap.frameSides).toHaveLength(0);
    expect(LEVELS.roadmap.platforms).toHaveLength(5);
    expect(LEVELS.roadmap.rings).toHaveLength(3);

    expect(LEVELS.about.platforms).toHaveLength(3);
    expect(LEVELS.about.rings).toHaveLength(2);

    expect(LEVELS['download-started'].platforms).toHaveLength(3);
    expect(LEVELS['download-started'].rings).toHaveLength(4);
    expect(LEVELS['download-started'].extras.filter((e) => e.kind === 'confetti')).toHaveLength(10);

    expect(LEVELS['quick-start'].platforms).toHaveLength(3);
    expect(LEVELS['quick-start'].rings).toHaveLength(3);
    expect(LEVELS['quick-start'].extras.filter((e) => e.kind === 'cloud')).toHaveLength(4);

    expect(LEVELS['results-and-tips'].platforms).toHaveLength(3);
    expect(LEVELS['results-and-tips'].rings).toHaveLength(3);

    expect(LEVELS.speed.platforms).toHaveLength(3);
    expect(LEVELS.speed.rings).toHaveLength(3);

    expect(LEVELS['under-the-hood'].platforms).toHaveLength(3);
    expect(LEVELS['under-the-hood'].rings).toHaveLength(3);

    expect(LEVELS.settings.platforms).toHaveLength(3);
    expect(LEVELS.settings.rings).toHaveLength(2);

    expect(LEVELS['test-results'].platforms).toHaveLength(3);
    expect(LEVELS['test-results'].rings).toHaveLength(4);
    expect(LEVELS['test-results'].extras.filter((e) => e.kind === 'trophy')).toHaveLength(3);

    expect(LEVELS['whats-new'].platforms).toHaveLength(3);
    expect(LEVELS['whats-new'].rings).toHaveLength(2);

    expect(LEVELS.licenses.platforms).toHaveLength(3);
    expect(LEVELS.licenses.rings).toHaveLength(3);
  });

  it('keeps every platform and ring strictly inside the free side margins at 1440 px and 1920 px', () => {
    for (const vw of [1440, 1920]) {
      for (const level of Object.values(LEVELS)) {
        for (const p of level.platforms) {
          expect(p.bricks).toBeGreaterThanOrEqual(3);
          expect(p.bricks).toBeLessThanOrEqual(6);
          const rect = computePlatformRect(vw, 900, p, level.frameSides);
          expect(rect.x).toBeGreaterThanOrEqual(rect.bounds.start);
          expect(rect.x + rect.width).toBeLessThanOrEqual(rect.bounds.end + 0.01);
        }
        for (const r of level.rings) {
          const rect = computeRingRect(vw, 900, r, level.frameSides);
          expect(rect.x).toBeGreaterThanOrEqual(rect.bounds.start);
          expect(rect.x + rect.width).toBeLessThanOrEqual(rect.bounds.end + 0.01);
        }
      }
    }
  });
});
