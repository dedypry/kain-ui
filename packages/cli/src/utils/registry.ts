import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export interface RegistryComponent {
  name: string;
  file: string;
  description: string;
  dependencies: string[];
}

export function getRegistryDir(): string {
  const currentDir = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    path.resolve(currentDir, "..", "registry"),
    path.resolve(currentDir, "..", "..", "registry"),
  ];

  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }

  throw new Error(
    "Kain UI registry directory not found. Run `bun run build` in packages/cli first.",
  );
}

export function readRegistryIndex(): RegistryComponent[] {
  const indexPath = path.join(getRegistryDir(), "index.json");
  if (!existsSync(indexPath)) {
    throw new Error(`Registry index not found at ${indexPath}`);
  }
  return JSON.parse(readFileSync(indexPath, "utf-8")) as RegistryComponent[];
}

export function readRegistryComponentSource(file: string): string {
  const componentPath = path.join(getRegistryDir(), "components", file);
  if (!existsSync(componentPath)) {
    throw new Error(`Component file not found in registry: ${file}`);
  }
  return readFileSync(componentPath, "utf-8");
}

export function readRegistryUtilsSource(): string {
  const utilsPath = path.join(getRegistryDir(), "lib", "utils.ts");
  if (!existsSync(utilsPath)) {
    throw new Error(`Utils file not found in registry: ${utilsPath}`);
  }
  return readFileSync(utilsPath, "utf-8");
}

export function readRegistryThemeCss(): string {
  const cssPath = path.join(getRegistryDir(), "styles", "kain.css");
  if (!existsSync(cssPath)) {
    throw new Error(`Theme CSS file not found in registry: ${cssPath}`);
  }
  return readFileSync(cssPath, "utf-8");
}
