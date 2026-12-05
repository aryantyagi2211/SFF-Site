import { useState } from 'react';
import SegmentedControl from '../ui/SegmentedControl';
import { suggestPcMode, type PcMode, type PcSuggestion } from '../../lib/pcChecker';
import { IconSvg } from '../IconSvg';

export interface ModeGateInfo {
  id: PcMode;
  title: string;
  ram: string;
  gpu: string;
  summary: string;
}

interface Props {
  modes: ModeGateInfo[];
  vramNote: string;
}

function readWebGlRenderer(): string {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl || !('getExtension' in gl)) return '';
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

export default function PcCheckerIsland({ modes, vramNote }: Props) {
  const [selectedMode, setSelectedMode] = useState<PcMode>('Mid');
  const [suggestion, setSuggestion] = useState<PcSuggestion | null>(null);

  function handleCheckPc() {
    const nav = navigator as Navigator & { deviceMemory?: number };
    const result = suggestPcMode({
      hardwareConcurrency: nav.hardwareConcurrency,
      deviceMemory: nav.deviceMemory,
      userAgent: nav.userAgent,
      gpuRenderer: readWebGlRenderer(),
    });
    setSuggestion(result);
    setSelectedMode(result.mode);
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Check my PC + Three Mode Levers */}
      <div className="bg-surface border-4 border-outline p-6 shadow-[inset_2px_2px_0_#FFFFFF,6px_6px_0_#1B1F3B] flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">Check your PC mode</h2>
            <p className="text-body-md text-on-surface-muted mt-1">
              Runs only in your browser. Nothing is sent anywhere.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCheckPc}
            className="min-h-[44px] px-6 py-3 bg-primary text-on-primary border-4 border-outline shadow-[inset_2px_2px_0_rgba(255,255,255,0.75),4px_4px_0_#1B1F3B] hover:-translate-y-1 active:translate-y-1 active:shadow-none transition-transform duration-state-change font-label text-label-lg inline-flex items-center gap-2 focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary"
          >
            <IconSvg name="computer" className="text-title-md" />
            <span>Check my PC</span>
          </button>
        </div>

        {suggestion && (
          <div
            role="status"
            aria-live="polite"
            className="bg-surface-container-low border-4 border-outline p-4 flex flex-col gap-2"
          >
            <p className="font-title text-title-md text-on-surface">
              Suggested mode: {suggestion.mode} (this is only a guess)
            </p>
            <p className="text-body-md text-on-surface-muted">{suggestion.reason}</p>
            <p className="text-label-sm text-on-surface-muted">
              {suggestion.ramNote}
              {suggestion.gpuName ? ` · GPU: ${suggestion.gpuName}` : ''}
            </p>
            <p className="text-body-md text-on-surface font-semibold mt-1">{vramNote}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t-4 border-outline-subtle">
          <span className="font-label text-label-lg text-on-surface">Mode levers:</span>
          <SegmentedControl
            label="Select PC mode"
            options={modes.map((m) => ({ id: m.id, label: m.id }))}
            value={selectedMode}
            onChange={(id) => setSelectedMode(id as PcMode)}
          />
        </div>
      </div>

      {/* Three Mode Gates */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {modes.map((gate) => {
          const isSelected = gate.id === selectedMode;
          return (
            <article
              key={gate.id}
              className={`border-4 border-outline p-6 flex flex-col gap-3 transition-transform duration-state-change ${
                isSelected
                  ? 'bg-primary/25 shadow-[inset_2px_2px_0_#FFFFFF,6px_6px_0_#1B1F3B] -translate-y-1'
                  : 'bg-surface shadow-[inset_2px_2px_0_#FFFFFF,4px_4px_0_#1B1F3B]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-title text-title-lg text-on-surface">{gate.title}</h3>
                <span
                  className={`px-2 py-0.5 border-2 border-outline font-hud text-[10px] ${
                    isSelected ? 'bg-green-text text-white' : 'bg-surface-container-high text-on-surface'
                  }`}
                >
                  {isSelected ? 'OPEN' : 'GATE'}
                </span>
              </div>
              <p className="text-label-sm font-bold text-blue-text">{gate.ram}</p>
              <p className="text-label-sm font-bold text-purple-text">{gate.gpu}</p>
              <p className="text-body-md text-on-surface-muted">{gate.summary}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
