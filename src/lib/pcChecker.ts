export type PcMode = 'Low' | 'Mid' | 'High';

export interface PcHardwareInfo {
  hardwareConcurrency?: number;
  deviceMemory?: number;
  userAgent?: string;
  gpuRenderer?: string;
}

export interface PcSuggestion {
  mode: PcMode;
  isWindows: boolean;
  hasNvidia: boolean;
  gpuName: string | null;
  ramNote: string;
  reason: string;
}

export function suggestPcMode(info: PcHardwareInfo): PcSuggestion {
  const ua = (info.userAgent || '').toLowerCase();
  const isWindows = ua.includes('windows');
  const renderer = (info.gpuRenderer || '').trim();
  const rendererLower = renderer.toLowerCase();
  const hasNvidia = rendererLower.includes('nvidia') || rendererLower.includes('geforce') || rendererLower.includes('rtx') || rendererLower.includes('gtx');

  const ram = typeof info.deviceMemory === 'number' && info.deviceMemory > 0 ? info.deviceMemory : null;
  const cores = typeof info.hardwareConcurrency === 'number' && info.hardwareConcurrency > 0 ? info.hardwareConcurrency : null;

  let mode: PcMode = 'Low';
  let reason = 'Your browser did not report an NVIDIA graphics card, so Low mode is the safest guess.';

  if (hasNvidia) {
    const highVramMatch = /rtx\s*(3080|3090|4070\s*ti|4080|4090|5070|5080|5090)|a4000|a5000|a6000/i.test(renderer);
    if (highVramMatch) {
      mode = 'High';
      reason = 'Your browser reported a high-end NVIDIA graphics card. High mode may work if it has 12 GB+ video memory and 24 GB+ RAM.';
    } else {
      mode = 'Mid';
      reason = 'Your browser reported an NVIDIA graphics card. Mid mode is a good fit if it has 4 GB+ video memory and 12 GB+ RAM.';
    }
  } else if (ram !== null && ram >= 8 && cores !== null && cores >= 4) {
    mode = 'Low';
    reason = 'No NVIDIA graphics card was detected, so Low mode is recommended for any 64-bit Windows PC.';
  }

  const ramNote =
    ram !== null
      ? `Browser reports ~${ram} GB RAM (browsers cap this at 8 GB).`
      : 'Browser did not share RAM size.';

  return {
    mode,
    isWindows,
    hasNvidia,
    gpuName: renderer || null,
    ramNote,
    reason,
  };
}
