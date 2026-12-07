import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

export type PackageManager = "bun" | "pnpm" | "yarn" | "npm";

export function detectPackageManager(cwd: string = process.cwd()): PackageManager {
  if (
    existsSync(path.join(cwd, "bun.lock")) ||
    existsSync(path.join(cwd, "bun.lockb"))
  ) {
    return "bun";
  }

  if (existsSync(path.join(cwd, "pnpm-lock.yaml"))) {
    return "pnpm";
  }

  if (existsSync(path.join(cwd, "yarn.lock"))) {
    return "yarn";
  }

  if (existsSync(path.join(cwd, "package-lock.json"))) {
    return "npm";
  }

  const userAgent = process.env.npm_config_user_agent ?? "";
  if (userAgent.startsWith("bun")) return "bun";
  if (userAgent.startsWith("pnpm")) return "pnpm";
  if (userAgent.startsWith("yarn")) return "yarn";

  return "npm";
}

export function getMissingDependencies(
  requiredDeps: string[],
  cwd: string = process.cwd(),
): string[] {
  const pkgJsonPath = path.join(cwd, "package.json");
  if (!existsSync(pkgJsonPath)) {
    return requiredDeps;
  }

  try {
    const pkgJson = JSON.parse(readFileSync(pkgJsonPath, "utf-8")) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
      peerDependencies?: Record<string, string>;
    };

    const installed = new Set<string>([
      ...Object.keys(pkgJson.dependencies ?? {}),
      ...Object.keys(pkgJson.devDependencies ?? {}),
      ...Object.keys(pkgJson.peerDependencies ?? {}),
    ]);

    return requiredDeps.filter((dep) => !installed.has(dep));
  } catch {
    return requiredDeps;
  }
}

export function installDependencies(
  deps: string[],
  pm: PackageManager,
  cwd: string = process.cwd(),
): { success: boolean; command: string } {
  if (deps.length === 0) {
    return { success: true, command: "" };
  }

  const subcommand = pm === "npm" ? "install" : "add";
  const args = [subcommand, ...deps];
  const command = `${pm} ${args.join(" ")}`;

  const result = spawnSync(pm, args, {
    cwd,
    stdio: "inherit",
    shell: process.platform === "win32",
  });

  return {
    success: result.status === 0,
    command,
  };
}
