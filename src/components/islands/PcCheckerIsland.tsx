import { useState, type FormEvent } from 'react';
import SegmentedControl from '../ui/SegmentedControl';
import { suggestPcMode, type GpuBrand, type PcMode, type PcSuggestion } from '../../lib/pcChecker';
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
}

function isGpuBrand(value: string): value is GpuBrand {
  return value === 'nvidia' || value === 'amd' || value === 'intel' || value === 'integrated' || value === 'unknown';
}

export default function PcCheckerIsland({ modes }: Props) {
  const [selectedMode, setSelectedMode] = useState<PcMode>('Mid');
  const [gpuBrand, setGpuBrand] = useState<GpuBrand>('nvidia');
  const [suggestion, setSuggestion] = useState<PcSuggestion | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const vramValue = formData.get('vramGb');
    const result = suggestPcMode({
      pcBrand: String(formData.get('pcBrand') || ''),
      ramGb: Number(formData.get('ramGb')),
      gpuBrand,
      gpuModel: String(formData.get('gpuModel') || ''),
      vramGb: gpuBrand === 'nvidia' && vramValue !== null && String(vramValue) !== ''
        ? Number(vramValue)
        : null,
      freeSpaceGb: Number(formData.get('freeSpaceGb')),
    });

    setSuggestion(result);
    setSelectedMode(result.mode ?? 'Low');
  }

  const fieldClass =
    'min-h-[50px] w-full rounded-[8px] border border-[#111214] bg-[#1F2124] px-4 py-3 font-mono text-[14px] text-[#F4F2ED] shadow-[inset_0_3px_8px_rgba(0,0,0,.65)] transition-colors duration-150 placeholder:text-[#858B94] hover:border-[#666A70] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5A00] focus-visible:outline-offset-2 scheme-dark';
  const labelClass = 'flex flex-col gap-2 font-mono text-[11px] uppercase tracking-wider text-[#565A60]';

  return (
    <div className="flex flex-col gap-6">
      <div className="alu-plate p-6 flex flex-col gap-5">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface">Check your PC mode</h2>
          <p className="text-body-md text-on-surface-muted mt-1">
            Enter your specs for a local recommendation. Nothing is sent anywhere.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className={labelClass}>
            PC manufacturer <span className="font-normal text-on-surface-muted">(optional)</span>
            <input name="pcBrand" type="text" maxLength={60} placeholder="e.g. Dell, HP, Lenovo" className={fieldClass} />
          </label>

          <label className={labelClass}>
            Installed RAM (GB)
            <input name="ramGb" type="number" min="0" max="1024" step="1" required className={fieldClass} />
          </label>

          <label className={labelClass}>
            Graphics card brand
            <span className="relative block">
              <select
                name="gpuBrand"
                value={gpuBrand}
                onChange={(event) => {
                  if (isGpuBrand(event.target.value)) setGpuBrand(event.target.value);
                }}
                className={`${fieldClass} appearance-none pr-10`}
              >
                <option value="nvidia">NVIDIA</option>
                <option value="amd">AMD</option>
                <option value="intel">Intel</option>
                <option value="integrated">Integrated / no dedicated GPU</option>
                <option value="unknown">I'm not sure</option>
              </select>
              <IconSvg
                name="expand_more"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#A1A6AE]"
              />
            </span>
          </label>

          <label className={labelClass}>
            GPU model <span className="font-normal text-on-surface-muted">(optional)</span>
            <input name="gpuModel" type="text" maxLength={100} placeholder="e.g. GeForce GTX 1650" className={fieldClass} />
          </label>

          {gpuBrand === 'nvidia' && (
            <label className={labelClass}>
              NVIDIA video memory / VRAM (GB) <span className="font-normal text-on-surface-muted">(if known)</span>
              <input name="vramGb" type="number" min="0" max="256" step="0.5" placeholder="Leave blank if unsure" className={fieldClass} />
            </label>
          )}

          <label className={labelClass}>
            Available free disk space (GB)
            <input name="freeSpaceGb" type="number" min="0" max="1000000" step="0.5" required className={fieldClass} />
          </label>

          <p className="sm:col-span-2 text-label-sm text-on-surface-muted">
            Find RAM and GPU details in Task Manager → Performance. Find free space in Settings → System → Storage or File Explorer → This PC.
          </p>

          <button
            type="submit"
            className="hardware-orange min-h-[44px] px-6 py-3 font-label text-label-lg inline-flex items-center justify-center gap-2 sm:col-span-2 sm:justify-self-start"
          >
            <IconSvg name="computer" className="text-title-md" />
            <span>Analyze my specs</span>
          </button>
        </form>

        {suggestion && (
          <div
            role="status"
            aria-live="polite"
            className="bg-surface-container-low border-4 border-outline p-4 flex flex-col gap-2"
          >
            <p className="font-title text-title-md text-on-surface">
              {suggestion.mode ? `Suggested mode: ${suggestion.mode}` : 'Free up space before downloading'}
            </p>
            <p className="text-body-md text-on-surface-muted">{suggestion.reason}</p>
            {(suggestion.pcBrand || suggestion.gpuName) && (
              <p className="text-label-sm text-on-surface-muted">
                {suggestion.pcBrand ? `PC: ${suggestion.pcBrand}` : ''}
                {suggestion.pcBrand && suggestion.gpuName ? ' · ' : ''}
                {suggestion.gpuName || ''}
              </p>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t-4 border-outline-subtle">
          <span className="font-label text-label-lg text-on-surface">Choose a mode:</span>
          <SegmentedControl
            label="Select PC mode"
            options={modes.map((mode) => ({ id: mode.id, label: mode.id }))}
            value={selectedMode}
            onChange={(id) => setSelectedMode(id as PcMode)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {modes.map((gate) => {
          const isSelected = gate.id === selectedMode;
          return (
            <article
              key={gate.id}
              className={`alu-plate p-6 flex flex-col gap-3 transition-transform duration-state-change ${
                isSelected ? 'ring-1 ring-[#1A1D21] -translate-y-1' : ''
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
