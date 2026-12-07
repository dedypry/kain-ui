import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import kleur from "kleur";
import prompts from "prompts";
import {
  DEFAULT_CONFIG,
  type KainConfig,
  writeConfig,
} from "../utils/config";
import {
  detectPackageManager,
  getMissingDependencies,
  installDependencies,
} from "../utils/package-manager";

const STYLE_IMPORT = '@import "@kain-ui/ui/styles/kain.css";';

export interface InitOptions {
  yes?: boolean;
  skipInstall?: boolean;
}

function injectStyleImport(cssFilePath: string): "created" | "injected" | "skipped" {
  if (!existsSync(cssFilePath)) {
    mkdirSync(path.dirname(cssFilePath), { recursive: true });
    const initialCss = `${STYLE_IMPORT}\n\n@tailwind base;\n@tailwind components;\n@tailwind utilities;\n`;
    writeFileSync(cssFilePath, initialCss, "utf-8");
    return "created";
  }

  const existingCss = readFileSync(cssFilePath, "utf-8");
  if (existingCss.includes("@kain-ui/ui/styles")) {
    return "skipped";
  }

  writeFileSync(cssFilePath, `${STYLE_IMPORT}\n\n${existingCss}`, "utf-8");
  return "injected";
}

export async function runInitCommand(options: InitOptions): Promise<void> {
  const cwd = process.cwd();

  console.log("");
  console.log(kleur.bold().cyan("  Kain UI") + kleur.dim(" — All-in-One Setup"));
  console.log("");

  let cssFile = DEFAULT_CONFIG.cssFile;

  if (!options.yes) {
    const response = await prompts(
      [
        {
          type: "text",
          name: "cssFile",
          message: "Where is your main CSS file located?",
          initial: DEFAULT_CONFIG.cssFile,
        },
      ],
      {
        onCancel: () => {
          console.log(kleur.yellow("\nInitialization cancelled."));
          process.exit(0);
        },
      },
    );

    if (typeof response.cssFile === "string" && response.cssFile.trim()) {
      cssFile = response.cssFile.trim();
    }
  }

  const config: KainConfig = {
    ...DEFAULT_CONFIG,
    cssFile,
  };

  // 1. Write kain.json
  writeConfig(config, cwd);
  console.log(`${kleur.green("✔")} Created ${kleur.bold("kain.json")}`);

  // 2. Inject @import "@kain-ui/ui/styles/kain.css"; without overwriting existing CSS
  const fullCssPath = path.resolve(cwd, config.cssFile);
  const cssStatus = injectStyleImport(fullCssPath);

  if (cssStatus === "created") {
    console.log(
      `${kleur.green("✔")} Created ${kleur.bold(config.cssFile)} with Kain UI styles`,
    );
  } else if (cssStatus === "injected") {
    console.log(
      `${kleur.green("✔")} Added Kain UI styles import to ${kleur.bold(config.cssFile)}`,
    );
  } else {
    console.log(
      `${kleur.dim("•")} Kain UI styles already imported in ${kleur.bold(config.cssFile)}`,
    );
  }

  // 3. Install @kain-ui/ui (includes all components at once)
  if (!options.skipInstall) {
    const missingDeps = getMissingDependencies(["@kain-ui/ui"], cwd);
    if (missingDeps.length > 0) {
      const pm = detectPackageManager(cwd);
      console.log(
        `\n${kleur.cyan("→")} Installing ${kleur.bold("@kain-ui/ui")} with ${kleur.bold(pm)}...`,
      );
      const result = installDependencies(missingDeps, pm, cwd);
      if (!result.success) {
        console.log(
          kleur.yellow(
            `⚠ Automatic install failed. Please run: ${kleur.bold(result.command)}`,
          ),
        );
      } else {
        console.log(`${kleur.green("✔")} Installed @kain-ui/ui (all components included)`);
      }
    }
  }

  console.log("");
  console.log(kleur.green().bold("Kain UI is ready! All components are installed."));
  console.log(
    `Import directly: ${kleur.cyan('import { Button, Input } from "@kain-ui/ui";')}`,
  );
  console.log("");
}
