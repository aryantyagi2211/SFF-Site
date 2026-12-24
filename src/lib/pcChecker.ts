export type PcMode = 'Low' | 'Mid' | 'High';
export type GpuBrand = 'nvidia' | 'amd' | 'intel' | 'integrated' | 'unknown';

export interface PcSpecs {
  pcBrand: string;
  ramGb: number;
  gpuBrand: GpuBrand;
  gpuModel: string;
  vramGb: number | null;
  freeSpaceGb: number;
}

export interface PcSuggestion {
  mode: PcMode | null;
  pcBrand: string | null;
  gpuName: string | null;
  reason: string;
}

export function suggestPcMode(specs: PcSpecs): PcSuggestion {
  let mode: PcMode = 'Low';
  let reason: string;

  if (specs.gpuBrand === 'nvidia' && specs.vramGb !== null) {
    if (specs.vramGb >= 12 && specs.ramGb >= 24) {
      mode = 'High';
      reason = 'Your NVIDIA GPU, VRAM, and RAM meet the published High mode requirements.';
    } else if (specs.vramGb >= 4 && specs.ramGb >= 12) {
      mode = 'Mid';
      reason = 'Your NVIDIA GPU, VRAM, and RAM meet the published Mid mode requirements.';
    } else {
      reason = 'Your specs do not meet the published Mid or High requirements, so Low mode is the safest fit.';
    }
  } else if (specs.gpuBrand === 'nvidia') {
    reason = 'Without a VRAM value, Low mode is the safest fit. Check your GPU memory to see if Mid or High may work.';
  } else if (specs.gpuBrand === 'unknown') {
    reason = 'Without knowing your GPU, Low mode is the safest fit. Check your GPU details to see if a higher mode may work.';
  } else {
    reason = 'The published requirements currently list AMD, Intel, and integrated graphics for Low mode.';
  }

  if (specs.freeSpaceGb < 6) {
    return {
      mode: null,
      pcBrand: specs.pcBrand.trim() || null,
      gpuName: getGpuName(specs),
      reason: `Free up at least 6 GB of disk space before downloading any mode. You entered ${specs.freeSpaceGb} GB available.`,
    };
  }

  if (specs.freeSpaceGb < 9 && mode !== 'Low') {
    mode = 'Low';
    reason = `Your specs may support a higher mode, but this needs at least 9 GB free. With ${specs.freeSpaceGb} GB available, Low mode is the fit.`;
  }

  return {
    mode,
    pcBrand: specs.pcBrand.trim() || null,
    gpuName: getGpuName(specs),
    reason,
  };
}

function getGpuName(specs: PcSpecs): string | null {
  const details = [specs.gpuBrand === 'integrated' ? 'Integrated graphics' : specs.gpuBrand === 'unknown' ? 'GPU not sure' : specs.gpuBrand.toUpperCase()];
  if (specs.gpuModel.trim()) details.push(specs.gpuModel.trim());
  if (specs.gpuBrand === 'nvidia' && specs.vramGb !== null) details.push(`${specs.vramGb} GB VRAM`);
  return details.join(' · ');
}
