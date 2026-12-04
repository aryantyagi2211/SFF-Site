import React, { useState } from 'react';
import { SegmentedControl } from '../ui/SegmentedControl';
import { suggestPcMode, type PcMode, type PcSuggestion } from '../../lib/pcChecker';
import { IconSvg } from '../IconSvg';

export interface ModeCardData {
  mode: PcMode;
  badge: string;
  title: string;
  bullets: string[];
  accent: 'green' | 'blue' | 'purple';
}

interface PcCheckerIslandProps {
  modes: ModeCardData[];
}

function getWebGLRenderer(): string {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return '';
    const webgl = gl as WebGLRenderingContext;
    const ext = webgl.getExtension('WEBGL_debug_renderer_info');
    if (ext) {
      return String(webgl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
    }
    return String(webgl.getParameter(webgl.RENDERER) || '');
  } catch {
    return '';
  }
}

export const PcCheckerIsland: React.FC<PcCheckerIslandProps> = ({ modes }) => {
  const [selectedMode, setSelectedMode] = useState<PcMode>('Low');
  const [suggestion, setSuggestion] = useState<PcSuggestion | null>(null);

  const handleCheckPc = () => {
    const nav = navigator as Navigator & { deviceMemory?: number };
    const result = suggestPcMode({
      hardwareConcurrency: navigator.hardwareConcurrency,
      deviceMemory: nav.deviceMemory,
      userAgent: navigator.userAgent,
      gpuRenderer: getWebGLRenderer(),
    });
    setSuggestion(result);
    setSelectedMode(result.mode);
  };

  const borderFor = (accent: ModeCardData['accent'], active: boolean) => {
    if (!active) return 'border-outline-subtle opacity-80';
    if (accent === 'green') return 'border-accent-green ring-2 ring-accent-green/25';
    if (accent === 'blue') return 'border-accent-blue ring-2 ring-accent-blue/25';
    return 'border-accent-purple ring-2 ring-accent-purple/25';
  };

  const badgeFor = (accent: ModeCardData['accent']) => {
    if (accent === 'green') return 'bg-green-tint text-green-text';
    if (accent === 'blue') return 'bg-blue-tint text-on-surface border border-accent-blue/30';
    return 'bg-purple-tint text-on-surface border border-accent-purple/30';
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SegmentedControl
          ariaLabel="PC Mode"
          value={selectedMode}
          onChange={(v) => setSelectedMode(v as PcMode)}
          options={[
            { value: 'Low', label: 'Low' },
            { value: 'Mid', label: 'Mid' },
            { value: 'High', label: 'High' },
          ]}
        />
        <button
          type="button"
          onClick={handleCheckPc}
          className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple text-on-primary font-label text-label-lg shadow-sm hover:-translate-y-0.5 transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <IconSvg name="computer" className="text-title-md" />
          <span>Check my PC</span>
        </button>
      </div>

      {suggestion && (
        <div
          role="status"
          className="rounded-lg bg-surface-container/95 border border-accent-blue/40 p-5 shadow-sm flex flex-col gap-2"
        >
          <p className="font-title text-title-md text-on-surface">
            Suggested mode: {suggestion.mode} (this is only a guess)
          </p>
          <p className="text-body-md text-on-surface-muted">{suggestion.reason}</p>
          <ul className="text-label-sm text-on-surface-muted flex flex-col gap-1 pt-1">
            <li>• System: {suggestion.isWindows ? 'Windows detected' : 'Non-Windows browser detected (app is Windows-only)'}</li>
            <li>• {suggestion.ramNote}</li>
            <li>• Graphics: {suggestion.gpuName ? suggestion.gpuName : 'Not reported by browser'}</li>
            <li>• Note: Video memory (VRAM) cannot be read by a website. Check it in Task Manager (Ctrl+Shift+Esc → Performance → Memory and GPU).</li>
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
        {modes.map((m) => {
          const active = m.mode === selectedMode;
          return (
            <article
              key={m.mode}
              className={`rounded-lg bg-surface-container/90 border shadow-sm p-5 flex flex-col gap-3 transition-all ${borderFor(
                m.accent,
                active,
              )}`}
            >
              <span className={`px-3 py-1 rounded-full font-label text-label-sm w-fit ${badgeFor(m.accent)}`}>
                {m.badge}
              </span>
              <h2 className="font-title text-title-lg text-on-surface">{m.title}</h2>
              <ul className="flex flex-col gap-2 text-body-md text-on-surface-muted">
                {m.bullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
};
