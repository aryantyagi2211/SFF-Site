import releaseData from '../data/release.json';

export interface ReleaseInfo {
  version: string;
  releaseDate: string;
  installerSize: string;
  installerFileName: string;
  sha256: string;
  downloadUrl: string;
}

export function getReleaseInfo(override?: Partial<ReleaseInfo>): ReleaseInfo {
  return {
    version: override?.version ?? releaseData.version,
    releaseDate: override?.releaseDate ?? releaseData.releaseDate,
    installerSize: override?.installerSize ?? releaseData.installerSize,
    installerFileName: override?.installerFileName ?? releaseData.installerFileName,
    sha256: override?.sha256 ?? releaseData.sha256,
    downloadUrl: override?.downloadUrl ?? releaseData.downloadUrl,
  };
}

export function formatPowerShellVerifyCommand(fileName: string): string {
  return `Get-FileHash "$HOME\\Downloads\\${fileName}" -Algorithm SHA256`;
}
