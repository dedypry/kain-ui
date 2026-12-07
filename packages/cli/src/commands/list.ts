import kleur from "kleur";
import { readRegistryIndex } from "../utils/registry";

export function runListCommand(): void {
  const registry = readRegistryIndex();

  console.log("");
  console.log(
    kleur.bold().cyan("  Kain UI") +
      kleur.dim(` — ${registry.length} Available Components`),
  );
  console.log("");

  const maxNameLen = Math.max(...registry.map((item) => item.name.length), 10);

  for (const item of registry) {
    const paddedName = item.name.padEnd(maxNameLen + 2, " ");
    console.log(
      `  ${kleur.bold().white(paddedName)} ${kleur.dim(item.description)}`,
    );
    if (item.dependencies.length > 0) {
      console.log(
        `  ${" ".repeat(maxNameLen + 2)} ${kleur.dim("deps:")} ${kleur.cyan(item.dependencies.join(", "))}`,
      );
    }
  }

  console.log("");
  console.log(
    `  Install any component with: ${kleur.cyan("kain-ui add <component>")}`,
  );
  console.log("");
}
