import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import kleur from "kleur";
import prompts from "prompts";
import { CONFIG_FILENAME, readConfig } from "../utils/config";
import {
  detectPackageManager,
  getMissingDependencies,
  installDependencies,
} from "../utils/package-manager";
import {
  readRegistryComponentSource,
  readRegistryIndex,
  type RegistryComponent,
} from "../utils/registry";

export interface AddOptions {
  all?: boolean;
  overwrite?: boolean;
  skipInstall?: boolean;
}

function toPosixRelativeImport(fromDir: string, targetFile: string): string {
  const withoutExt = targetFile.replace(/\.(ts|tsx|js|jsx)$/, "");
  let rel = path.relative(fromDir, withoutExt).split(path.sep).join("/");
  if (!rel.startsWith(".")) {
    rel = `./${rel}`;
  }
  return rel;
}

function rewriteUtilsImport(
  source: string,
  componentsDirAbs: string,
  utilsPathAbs: string,
): string {
  const relativeUtils = toPosixRelativeImport(componentsDirAbs, utilsPathAbs);
  return source.replace(/from\s+["']\.\.\/lib\/utils["']/g, `from "${relativeUtils}"`);
}

export async function runAddCommand(
  componentNames: string[],
  options: AddOptions,
): Promise<void> {
  const cwd = process.cwd();
  const config = readConfig(cwd);

  if (!config) {
    console.error(
      kleur.red(
        `✖ Could not find ${kleur.bold(CONFIG_FILENAME)} in the current directory.`,
      ),
    );
    console.error(
      `  Run ${kleur.cyan("kain-ui init")} first to initialize your project.`,
    );
    process.exit(1);
  }

  const registry = readRegistryIndex();
  const registryMap = new Map<string, RegistryComponent>(
    registry.map((item) => [item.name.toLowerCase(), item]),
  );

  let selectedNames: string[] = [];

  if (options.all) {
    selectedNames = registry.map((item) => item.name);
  } else if (componentNames.length > 0) {
    selectedNames = componentNames.map((name) => name.trim().toLowerCase());
  } else {
    const response = await prompts(
      {
        type: "multiselect",
        name: "components",
        message: "Select the Kain UI components to add:",
        choices: registry.map((item) => ({
          title: item.name,
          description: item.description,
          value: item.name,
        })),
        hint: "- Space to select. Return to submit",
      },
      {
        onCancel: () => {
          console.log(kleur.yellow("\nOperation cancelled."));
          process.exit(0);
        },
      },
    );

    selectedNames = Array.isArray(response.components)
      ? (response.components as string[])
      : [];
  }

  if (selectedNames.length === 0) {
    console.log(kleur.yellow("No components selected."));
    return;
  }

  const unknownNames = selectedNames.filter((name) => !registryMap.has(name));
  if (unknownNames.length > 0) {
    console.error(
      kleur.red(`✖ Unknown component(s): ${unknownNames.join(", ")}`),
    );
    console.error(
      `  Run ${kleur.cyan("kain-ui list")} to see all available components.`,
    );
    process.exit(1);
  }

  const componentsDirAbs = path.resolve(cwd, config.componentsDir);
  const utilsPathAbs = path.resolve(cwd, config.utilsPath);
  mkdirSync(componentsDirAbs, { recursive: true });

  const requiredDeps = new Set<string>();
  let writtenCount = 0;

  console.log("");

  for (const name of selectedNames) {
    const item = registryMap.get(name);
    if (!item) continue;

    for (const dep of item.dependencies) {
      requiredDeps.add(dep);
    }

    const targetFile = path.join(componentsDirAbs, item.file);
    const displayPath = path.relative(cwd, targetFile);

    if (existsSync(targetFile) && !options.overwrite) {
      console.log(
        `${kleur.yellow("•")} Skipped ${kleur.bold(displayPath)} (already exists; use ${kleur.cyan("--overwrite")} to replace)`,
      );
      continue;
    }

    const rawSource = readRegistryComponentSource(item.file);
    const transformedSource = rewriteUtilsImport(
      rawSource,
      componentsDirAbs,
      utilsPathAbs,
    );

    writeFileSync(targetFile, transformedSource, "utf-8");
    writtenCount += 1;
    console.log(`${kleur.green("✔")} Added ${kleur.bold(displayPath)}`);
  }

  if (!options.skipInstall) {
    const missingDeps = getMissingDependencies(Array.from(requiredDeps), cwd);
    if (missingDeps.length > 0) {
      const pm = detectPackageManager(cwd);
      console.log(
        `\n${kleur.cyan("→")} Detected ${kleur.bold(pm)}. Installing required dependencies: ${missingDeps.join(", ")}`,
      );
      const result = installDependencies(missingDeps, pm, cwd);
      if (!result.success) {
        console.log(
          kleur.yellow(
            `⚠ Dependency installation failed. Please run manually:\n  ${kleur.bold(result.command)}`,
          ),
        );
      } else {
        console.log(`${kleur.green("✔")} Dependencies installed`);
      }
    }
  }

  console.log("");
  if (writtenCount > 0) {
    console.log(
      kleur.green().bold(`Done! Added ${writtenCount} component(s) to ${config.componentsDir}.`),
    );
  } else {
    console.log(kleur.dim("No files were modified."));
  }
  console.log("");
}
