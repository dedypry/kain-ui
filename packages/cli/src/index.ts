#!/usr/bin/env node
import { Command } from "commander";
import { runAddCommand } from "./commands/add";
import { runInitCommand } from "./commands/init";
import { runListCommand } from "./commands/list";

const program = new Command();

program
  .name("kain-cli")
  .description(
    "CLI for adding accessible, softly designed SolidJS components from Kain UI.",
  )
  .version("0.1.0");

program
  .command("init")
  .description("Initialize Kain UI configuration, utils, and CSS theme variables")
  .option("-y, --yes", "Skip prompts and use default paths", false)
  .option("--skip-install", "Skip installing base utility packages", false)
  .action(async (options: { yes?: boolean; skipInstall?: boolean }) => {
    await runInitCommand(options);
  });

program
  .command("add")
  .description("Add one or more Kain UI components to your project")
  .argument("[components...]", "Names of components to add")
  .option("-a, --all", "Add all available components", false)
  .option("-o, --overwrite", "Overwrite existing component files", false)
  .option("--skip-install", "Skip automatic dependency installation", false)
  .action(
    async (
      components: string[],
      options: { all?: boolean; overwrite?: boolean; skipInstall?: boolean },
    ) => {
      await runAddCommand(components, options);
    },
  );

program
  .command("list")
  .description("List all available Kain UI components in the registry")
  .action(() => {
    runListCommand();
  });

program.parse();
