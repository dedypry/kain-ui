import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

export interface KainConfig {
  $schema?: string;
  componentsDir: string;
  cssFile: string;
  utilsPath: string;
}

export const CONFIG_FILENAME = "kain.json";

export const DEFAULT_CONFIG: KainConfig = {
  componentsDir: "src/components/ui",
  cssFile: "src/index.css",
  utilsPath: "src/lib/utils.ts",
};

export function getConfigPath(cwd: string = process.cwd()): string {
  return path.join(cwd, CONFIG_FILENAME);
}

export function readConfig(cwd: string = process.cwd()): KainConfig | null {
  const configPath = getConfigPath(cwd);
  if (!existsSync(configPath)) {
    return null;
  }

  const raw = readFileSync(configPath, "utf-8");
  const parsed = JSON.parse(raw) as Partial<KainConfig>;

  return {
    componentsDir: parsed.componentsDir ?? DEFAULT_CONFIG.componentsDir,
    cssFile: parsed.cssFile ?? DEFAULT_CONFIG.cssFile,
    utilsPath: parsed.utilsPath ?? DEFAULT_CONFIG.utilsPath,
  };
}

export function writeConfig(
  config: KainConfig,
  cwd: string = process.cwd(),
): string {
  const configPath = getConfigPath(cwd);
  writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`, "utf-8");
  return configPath;
}
