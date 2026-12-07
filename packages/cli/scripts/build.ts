import {
  chmodSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

interface RegistryItem {
  name: string;
  file: string;
  description: string;
  dependencies: string[];
}

const COMPONENT_DESCRIPTIONS: Record<string, string> = {
  accordion:
    "Collapsible accordion powered by @kobalte/core/accordion with smooth height animation and 4 visual variants.",
  alert:
    "Inline feedback banner supporting semantic colors, variants (flat, solid, outline, faded), radius, closable state, and classNames.",
  autocomplete:
    "Searchable combobox powered by @kobalte/core/combobox with filtering, clear button, and validation.",
  avatar:
    "User Avatar and overlapping AvatarGroup with image fallback, initials, sizes, radius, semantic colors, borders, and online status indicator.",
  badge: "Compact status indicator with semantic colors, variants, sizes, and radius.",
  button: "Accessible button with semantic colors, variants, sizes, and radius.",
  "button-group":
    "Groups related buttons with shared color, variant, size, radius, and horizontal/vertical orientation.",
  card: "Elevated surface container with header, title, description, content, and footer.",
  checkbox:
    "Accessible Checkbox and CheckboxGroup powered by @kobalte/core/checkbox with colors, sizes, indeterminate, and validation.",
  "confirm-dialog":
    "Imperative SweetAlert-style confirm() dialog returning a Promise with icons and custom button colors.",
  dialog: "Accessible dialog powered by @kobalte/core/dialog with sizes, backdrops, and smooth transitions.",
  dropdown:
    "Accessible dropdown menu powered by @kobalte/core/dropdown-menu with icons, shortcuts, checkboxes, and colors.",
  "file-upload":
    "Drag-and-drop file & image upload dropzone with max count, maxSize validation, inside previews, and classNames.",
  input: "Clean, refined text input with label, start/end content, classNames, and validation.",
  "input-debounce":
    "Debounced text input (default 1000ms) inheriting all Input props with optional pending indicator and clear button.",
  "input-mask":
    "Pattern-masked input (e.g. 000.00-000.00, NPWP, phone) supporting digits, letters, alphanumeric tokens, and validation.",
  "input-number":
    "IDR-formatted numeric input displaying thousands separators (e.g. 1.000) while outputting a clean JavaScript number (1000).",
  "input-otp":
    "Accessible one-time password input with paste support, keyboard navigation, masking, and validation.",
  "input-password":
    "Password input with built-in show/hide eye toggle, optional 4-bar strength meter, validation, and classNames.",
  label: "Accessible form label with peer-disabled styling.",
  list: "Composable List, ListItem, ListSection, and ListSeparator supporting variants, dividers, single/multiple selection, icons, shortcuts, and semantic colors.",
  navbar:
    "Responsive top Navbar supporting data-driven brand/items/endContent props, composable subcomponents, variants (default, floating, transparent), active state, and animated mobile drawer.",
  notification:
    "Imperative toast notification system via notify() with colors, placements, hover pause, and actions.",
  popover:
    "Accessible floating popover powered by @kobalte/core/popover with arrow, close button, and smooth transitions.",
  radio:
    "Accessible Radio and RadioGroup powered by @kobalte/core/radio-group with colors, sizes, orientation, and validation.",
  select: "Accessible dropdown select powered by @kobalte/core/select with label and validation.",
  sidebar:
    "Collapsible application Sidebar with header, scrollable content, footer, grouped navigation, nested submenus, badges, active state, and icon-rail mode.",
  switch: "Smooth toggle switch powered by @kobalte/core/switch.",
  tabs: "Keyboard-navigable tabbed interface powered by @kobalte/core/tabs.",
  textarea:
    "Multi-line textarea with thin border, autoResize, character counter, label, validation, and classNames.",
  tooltip:
    "Accessible hover/focus Tooltip powered by @kobalte/core/tooltip with placements, semantic colors, sizes, radius, arrow, and custom delays.",
};

const KNOWN_PACKAGES = [
  "@kobalte/core",
  "class-variance-authority",
  "clsx",
  "tailwind-merge",
  "lucide-solid",
];

function detectDependencies(source: string): string[] {
  const deps = new Set<string>(["clsx", "tailwind-merge"]);
  for (const pkg of KNOWN_PACKAGES) {
    if (
      source.includes(`"${pkg}"`) ||
      source.includes(`"${pkg}/`) ||
      source.includes(`'${pkg}'`) ||
      source.includes(`'${pkg}/`)
    ) {
      deps.add(pkg);
    }
  }
  return Array.from(deps).sort();
}

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const cliRoot = path.resolve(scriptDir, "..");
const uiRoot = path.resolve(cliRoot, "..", "ui");
const registryDir = path.join(cliRoot, "registry");
const registryComponentsDir = path.join(registryDir, "components");
const registryLibDir = path.join(registryDir, "lib");
const registryStylesDir = path.join(registryDir, "styles");
const distDir = path.join(cliRoot, "dist");

// 1. Clean previous build artifacts
rmSync(registryDir, { recursive: true, force: true });
rmSync(distDir, { recursive: true, force: true });

mkdirSync(registryComponentsDir, { recursive: true });
mkdirSync(registryLibDir, { recursive: true });
mkdirSync(registryStylesDir, { recursive: true });
mkdirSync(distDir, { recursive: true });

// 2. Copy components, utils, and CSS theme from packages/ui
const uiComponentsDir = path.join(uiRoot, "src", "components");
const uiUtilsFile = path.join(uiRoot, "src", "lib", "utils.ts");
const uiCssFile = path.join(uiRoot, "src", "styles", "kain.css");

if (!existsSync(uiComponentsDir)) {
  throw new Error(`UI components directory not found: ${uiComponentsDir}`);
}

cpSync(uiComponentsDir, registryComponentsDir, { recursive: true });
cpSync(uiUtilsFile, path.join(registryLibDir, "utils.ts"));
cpSync(uiCssFile, path.join(registryStylesDir, "kain.css"));

// 3. Generate registry/index.json
const componentFiles = readdirSync(registryComponentsDir)
  .filter((file) => file.endsWith(".tsx"))
  .sort();

const registryIndex: RegistryItem[] = componentFiles.map((file) => {
  const name = path.basename(file, ".tsx");
  const source = readFileSync(path.join(registryComponentsDir, file), "utf-8");
  return {
    name,
    file,
    description: COMPONENT_DESCRIPTIONS[name] ?? `${name} component for Kain UI.`,
    dependencies: detectDependencies(source),
  };
});

writeFileSync(
  path.join(registryDir, "index.json"),
  `${JSON.stringify(registryIndex, null, 2)}\n`,
  "utf-8",
);

console.log(
  `[kain-ui] Copied ${registryIndex.length} components to packages/cli/registry`,
);

// 4. Bundle CLI entrypoint with Bun.build
const buildResult = await Bun.build({
  entrypoints: [path.join(cliRoot, "src", "index.ts")],
  outdir: distDir,
  target: "node",
  format: "esm",
  minify: false,
  sourcemap: "none",
  external: ["commander", "prompts", "kleur"],
});

if (!buildResult.success) {
  for (const log of buildResult.logs) {
    console.error(log);
  }
  process.exit(1);
}

// 5. Ensure #!/usr/bin/env node shebang & executable bit on dist/index.js
const outFile = path.join(distDir, "index.js");
const builtCode = readFileSync(outFile, "utf-8");
const normalizedCode = builtCode.startsWith("#!/usr/bin/env node")
  ? builtCode
  : `#!/usr/bin/env node\n${builtCode}`;

writeFileSync(outFile, normalizedCode, "utf-8");
chmodSync(outFile, 0o755);

console.log("[kain-ui] Bundled CLI to packages/cli/dist/index.js");
