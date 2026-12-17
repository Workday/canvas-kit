import fileNames from './config.json';

export interface UpgradePathGuide {
  version: string;
  file: string;
  uri: string;
  title: string;
}

export interface UpgradePathResult {
  fromVersion: string | null;
  toVersion: string;
  guides: UpgradePathGuide[];
  codemods: string[];
  notes: string[];
}

const FIRST_CODEMOD_MAJOR = 5;

const GUIDE_VERSION_PATTERN = /upgrade-guides\/(\d+)\.0-UPGRADE-GUIDE\.md$/;
const guidesByVersion = fileNames.upgradeGuideFiles
  .map(file => ({file, version: parseGuideVersion(file)}))
  .filter((entry): entry is {file: string; version: number} => entry.version !== null);
const latestGuideMajor = Math.max(...guidesByVersion.map(entry => entry.version));

function parseGuideVersion(fileName: string): number | null {
  const match = fileName.match(GUIDE_VERSION_PATTERN);
  return match ? Number(match[1]) : null;
}

function parseMajor(version: string | null | undefined): number | null {
  if (!version) {
    return null;
  }

  const match = version.match(/^(\d+)/);
  return match ? Number(match[1]) : null;
}

function guideTitle(fileName: string): string {
  const version = parseGuideVersion(fileName);
  return version ? `Canvas Kit v${version}.0 Upgrade Guide` : fileName;
}

export function getCanvasUpgradePath(options: {
  fromVersion: string | null;
  toVersion: string;
}): UpgradePathResult {
  const fromMajor = parseMajor(options.fromVersion);
  const toMajor = parseMajor(options.toVersion);

  if (toMajor === null || toMajor < 1 || toMajor > latestGuideMajor) {
    return {
      fromVersion: options.fromVersion,
      toVersion: options.toVersion,
      guides: [],
      codemods: [],
      notes: [
        `Unsupported target Canvas Kit version. This MCP supports targets through v${latestGuideMajor}.`,
      ],
    };
  }

  const guides = guidesByVersion
    .filter(entry => {
      if (fromMajor === null) {
        return entry.version <= toMajor;
      }

      return entry.version > fromMajor && entry.version <= toMajor;
    })
    .map(entry => ({
      version: `${entry.version}.0`,
      file: entry.file,
      uri: `docs://${entry.file.replace(/^upgrade-guides\//, 'upgrade-guides/').replace('.md', '')}`,
      title: guideTitle(entry.file),
    }));

  const codemods: string[] = [];
  const notes: string[] = [];

  if (fromMajor !== null) {
    for (let major = Math.max(fromMajor + 1, FIRST_CODEMOD_MAJOR); major <= toMajor; major += 1) {
      if (major !== 10) {
        codemods.push(`npx @workday/canvas-kit-codemod@${toMajor} v${major} <path>`);
      }
    }
    if (codemods.length > 0) {
      notes.push(
        'Run codemods one major at a time, in order, and commit after each. There is no v10 codemod; v11 covers v10 → v11.'
      );
    }
  }

  if (guides.some(guide => guide.version.startsWith('14'))) {
    notes.push(
      'v14 migration moves tokens from @workday/canvas-kit-react/tokens to @workday/canvas-tokens-web (codemod: v14-tokens). See docs://llm-token-migration-14.'
    );
  }

  if (guides.some(guide => guide.version.startsWith('15'))) {
    notes.push(
      'v15 introduces expressive icons and preview package promotions. Review icon migration docs if upgrading system icons.'
    );
  }

  if (guides.some(guide => guide.version.startsWith('16'))) {
    notes.push(
      'v16 requires @workday/canvas-tokens-web ^4.4.0, adds the opt-in Sana Canvas theme (data-theme="sana-canvas"), and adds Tabs to Preview and KBD to Labs.'
    );
  }

  return {
    fromVersion: options.fromVersion,
    toVersion: options.toVersion,
    guides,
    codemods,
    notes,
  };
}
