<p align="left">
  <img src="./apps/docs/public/logo-full.svg" alt="Kain UI" height="44" />
</p>

# kain-ui

Modern, accessible **SolidJS** UI component library built with **Tailwind CSS** and **@kobalte/core**.

[![Docs](https://img.shields.io/badge/Docs-dedypry.github.io%2Fkain--ui-006FEE?style=flat-square)](https://dedypry.github.io/kain-ui/)
[![npm kain-ui](https://img.shields.io/npm/v/kain-ui?style=flat-square&color=10B981&label=kain-ui)](https://www.npmjs.com/package/kain-ui)
[![npm kain-cli](https://img.shields.io/npm/v/kain-cli?style=flat-square&color=6366F1&label=kain-cli)](https://www.npmjs.com/package/kain-cli)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://github.com/dedypry/kain-ui/blob/main/LICENSE)

👉 **Live Documentation & Interactive Playground:** [https://dedypry.github.io/kain-ui/](https://dedypry.github.io/kain-ui/)

---

## Features

- **31 Polished SolidJS Components** in a single all-in-one package.
- **Accessible by Default** — built on `@kobalte/core` with keyboard navigation, focus traps, and WAI-ARIA semantics.
- **Semantic Design Tokens** — clean light & dark mode via CSS variables (`:root` / `.dark`) with zero runtime overhead.
- **Slot-based Styling** — customize internal parts with `classNames` without fighting specificity.
- **Full TypeScript Support** — strict types exported for every component and prop.

---

## Quick Start

Read the full interactive guide at [Quick Start Docs](https://dedypry.github.io/kain-ui/#/docs/quick-start).

### 1. Install

```bash
# Bun (recommended)
bun add kain-ui

# npm
npm install kain-ui

# pnpm
pnpm add kain-ui

# yarn
yarn add kain-ui
```

### 2. Import Theme Styles

Import the Kain UI stylesheet in your main CSS file (e.g. `src/index.css`):

```css
@import "kain-ui/styles/kain.css";

@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 3. Configure Tailwind Content

Add `kain-ui` to your `tailwind.config.ts` so Tailwind scans component classes:

```ts
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
    "./node_modules/kain-ui/src/**/*.{ts,tsx}",
  ],
};
```

### 4. Use Components

```tsx
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  notify,
  NotificationHost,
} from "kain-ui";

export function App() {
  return (
    <>
      <NotificationHost />
      <Card class="max-w-md">
        <CardHeader>
          <CardTitle>Welcome to Kain UI</CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <Input label="Email" placeholder="you@example.com" isRequired />
          <Button
            color="primary"
            onClick={() => notify.success("Saved", "Profile updated!")}
          >
            Save Changes
          </Button>
        </CardContent>
      </Card>
    </>
  );
}
```

---

## Components (31)

Explore interactive playgrounds and code examples for every component on the documentation site:

| Component | Docs Link |
| --- | --- |
| **Accordion** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/accordion) |
| **Alert** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/alert) |
| **Autocomplete** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/autocomplete) |
| **Avatar** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/avatar) |
| **Badge** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/badge) |
| **Button** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/button) |
| **Button Group** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/button-group) |
| **Card** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/card) |
| **Checkbox** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/checkbox) |
| **Confirm Dialog** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/confirm-dialog) |
| **Dialog** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/dialog) |
| **Dropdown** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/dropdown) |
| **File Upload** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/file-upload) |
| **Input** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/input) |
| **Input Debounce** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/input-debounce) |
| **Input Mask** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/input-mask) |
| **Input Number** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/input-number) |
| **Input OTP** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/input-otp) |
| **Input Password** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/input-password) |
| **Label** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/label) |
| **List** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/list) |
| **Navbar** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/navbar) |
| **Notification** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/notification) |
| **Popover** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/popover) |
| **Radio** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/radio) |
| **Select** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/select) |
| **Sidebar** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/sidebar) |
| **Switch** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/switch) |
| **Tabs** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/tabs) |
| **Textarea** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/textarea) |
| **Tooltip** | [View Docs](https://dedypry.github.io/kain-ui/#/docs/components/tooltip) |

---

## CLI (`kain-cli`)

```bash
bunx kain-cli init
bunx kain-cli list
bunx kain-cli add button input dialog
```

---

## Monorepo Development

```bash
bun install
bun run dev:docs     # Start docs playground locally
bun run typecheck    # Typecheck all workspaces
bun run build        # Build CLI registry & docs
```

## Links

- **Documentation**: https://dedypry.github.io/kain-ui/
- **npm (`kain-ui`)**: https://www.npmjs.com/package/kain-ui
- **npm (`kain-cli`)**: https://www.npmjs.com/package/kain-cli

## License

MIT © [Kain UI](https://github.com/dedypry/kain-ui)
