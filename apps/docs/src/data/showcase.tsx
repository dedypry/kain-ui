import { createSignal, type JSX } from "solid-js";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  Autocomplete,
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  CheckboxGroup,
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  Dropdown,
  DropdownCheckboxItem,
  DropdownContent,
  DropdownGroup,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
  DropdownTrigger,
  FileTypeIcon,
  FileUpload,
  Input,
  InputDebounce,
  InputMask,
  InputNumber,
  InputOtp,
  InputPassword,
  Label,
  List,
  ListItem,
  ListSection,
  ListSeparator,
  Navbar,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  Radio,
  RadioGroup,
  Select,
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Tooltip,
  cn,
  confirm,
  notify,
  useDisclosure,
  useSidebar,
  type DialogBackdrop,
  type DialogPlacement,
  type DialogSize,
  type FileUploadItem,
  type ListSelectionMode,
  type ListVariant,
  type NotifyPlacement,
  type AccordionVariant,
  type AvatarRadius,
  type NavbarItemConfig,
  type NavbarVariant,
  type SidebarItemConfig,
  type SidebarVariant,
  type TooltipSize,
} from "@kain";
import {
  BarChart3,
  Bell,
  ChevronDown,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  FolderKanban,
  Globe,
  Home,
  Lock,
  LogOut,
  Mail,
  Plus,
  Search,
  Settings,
  Sparkles,
  Trash2,
  User,
  Users,
} from "lucide-solid";

export interface ComponentShowcaseItem {
  id: string;
  name: string;
  category: "Action" | "Form" | "Layout" | "Feedback" | "Overlay" | "Navigation";
  description: string;
  installCommand: string;
  importStatement: string;
  globalCss?: string;
  preview: () => JSX.Element;
  code: string;
}

const RAW_SHOWCASE_ITEMS: ComponentShowcaseItem[] = [
  {
    id: "button",
    name: "Button",
    category: "Action",
    description:
      "Accessible button supporting semantic colors, variants (solid, outline, ghost, flat), sizes, and radius options.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { Button } from "@kain";',
    preview: () => {
      const [clicks, setClicks] = createSignal(0);

      return (
        <div class="flex w-full flex-col items-center gap-6">
          {/* Colors */}
          <div class="space-y-2 text-center">
            <p class="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Colors
            </p>
            <div class="flex flex-wrap items-center justify-center gap-2.5">
              <Button color="primary" onClick={() => setClicks((c) => c + 1)}>
                <Sparkles class="size-4" />
                Primary {clicks() > 0 ? `(${clicks()})` : ""}
              </Button>
              <Button color="secondary">Secondary</Button>
              <Button color="success">Success</Button>
              <Button color="warning">Warning</Button>
              <Button color="info">Info</Button>
              <Button color="danger">
                <Trash2 class="size-4" />
                Danger
              </Button>
            </div>
          </div>

          {/* Variants */}
          <div class="space-y-2 border-t border-border/70 pt-5 text-center">
            <p class="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Variants
            </p>
            <div class="flex flex-wrap items-center justify-center gap-2.5">
              <Button color="info" variant="solid">Solid</Button>
              <Button color="info" variant="outline">Outline</Button>
              <Button color="info" variant="ghost">Ghost</Button>
              <Button color="info" variant="flat">Flat</Button>
            </div>
          </div>

          {/* Sizes */}
          <div class="space-y-2 border-t border-border/70 pt-5 text-center">
            <p class="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Sizes
            </p>
            <div class="flex flex-wrap items-center justify-center gap-2.5">
              <Button size="sm" variant="outline">Small</Button>
              <Button size="md" variant="outline">Medium</Button>
              <Button size="lg" variant="outline">Large</Button>
              <Button size="icon" color="secondary" aria-label="Add item">
                <Plus class="size-4" />
              </Button>
            </div>
          </div>

          {/* Radius */}
          <div class="space-y-2 border-t border-border/70 pt-5 text-center">
            <p class="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Radius
            </p>
            <div class="flex flex-wrap items-center justify-center gap-2.5">
              <Button radius="none" color="secondary">None</Button>
              <Button radius="sm" color="secondary">Small</Button>
              <Button radius="md" color="secondary">Medium</Button>
              <Button radius="lg" color="secondary">Large (5px)</Button>
              <Button radius="full" color="secondary">Full</Button>
            </div>
          </div>
        </div>
      );
    },
    code: `import { Button } from "@kain";

export function ButtonDemo() {
  return (
    <div class="flex flex-wrap items-center gap-3">
      {/* Colors */}
      <Button color="primary">Primary</Button>
      <Button color="secondary">Secondary</Button>
      <Button color="success">Success</Button>
      <Button color="warning">Warning</Button>
      <Button color="info">Info</Button>
      <Button color="danger">Danger</Button>

      {/* Variants */}
      <Button color="info" variant="outline">Outline</Button>
      <Button color="info" variant="ghost">Ghost</Button>
      <Button color="info" variant="flat">Flat</Button>

      {/* Sizes & Radius */}
      <Button size="sm" radius="full">Small Pill</Button>
      <Button size="lg" radius="none">Large Sharp</Button>
    </div>
  );
}`,
  },
  {
    id: "input",
    name: "Input",
    category: "Form",
    description:
      "Clean text input with a thin border line, built-in label, required asterisk, start/end content slots, and validation error state.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { Input } from "@kain";',
    preview: () => {
      const [email, setEmail] = createSignal("hello@kain.dev");
      const [invalidEmail, setInvalidEmail] = createSignal("invalid-email");
      const [showPassword, setShowPassword] = createSignal(false);
      const isEmailInvalid = () =>
        email().length > 0 && !email().includes("@");
      const isValidationInvalid = () =>
        invalidEmail().trim().length === 0 || !invalidEmail().includes("@");

      return (
        <div class="w-full max-w-sm space-y-4">
          <Input
            label="Workspace Email"
            type="email"
            isRequired
            startContent={<Mail />}
            value={email()}
            onInput={(e) => setEmail(e.currentTarget.value)}
            placeholder="name@company.com"
            isInvalid={isEmailInvalid()}
            errorMessage="Please enter a valid email address."
          />
          <Input
            label="Validation State (Invalid)"
            type="email"
            isRequired
            startContent={<Mail />}
            value={invalidEmail()}
            onInput={(e) => setInvalidEmail(e.currentTarget.value)}
            placeholder="name@company.com"
            isInvalid={isValidationInvalid()}
            errorMessage="Email must include an '@' symbol."
          />
          <Input
            label="Password"
            isRequired
            type={showPassword() ? "text" : "password"}
            placeholder="Enter password"
            endContent={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword() ? "Hide password" : "Show password"}
                class="text-muted-foreground transition-colors hover:text-foreground focus:outline-none"
              >
                {showPassword() ? <EyeOff class="size-4" /> : <Eye class="size-4" />}
              </button>
            }
          />
          <Input
            label="Custom Domain"
            startContent={<span class="text-xs">https://</span>}
            endContent={<span class="text-xs">.kain.dev</span>}
            placeholder="studio"
          />
        </div>
      );
    },
    code: `import { createSignal } from "solid-js";
import { Input } from "@kain";
import { Eye, EyeOff, Mail } from "lucide-solid";

export function InputDemo() {
  const [email, setEmail] = createSignal("invalid-email");
  const [showPassword, setShowPassword] = createSignal(false);
  const isInvalid = () => !email().includes("@");

  return (
    <div class="w-full max-w-sm space-y-4">
      <Input
        label="Workspace Email"
        type="email"
        isRequired
        startContent={<Mail />}
        value={email()}
        onInput={(e) => setEmail(e.currentTarget.value)}
        isInvalid={isInvalid()}
        errorMessage="Email must include an '@' symbol."
        placeholder="name@company.com"
      />
      <Input
        label="Password"
        isRequired
        type={showPassword() ? "text" : "password"}
        placeholder="Enter password"
        endContent={
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
          >
            {showPassword() ? <EyeOff class="size-4" /> : <Eye class="size-4" />}
          </button>
        }
      />
      <Input
        label="Custom Domain"
        startContent={<span class="text-xs">https://</span>}
        endContent={<span class="text-xs">.kain.dev</span>}
        placeholder="studio"
      />
    </div>
  );
}`,
  },
  {
    id: "label",
    name: "Label",
    category: "Form",
    description:
      "Accessible form label styled with crisp legibility and automatic peer-disabled states.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { Label } from "@kain";',
    preview: () => (
      <div class="w-full max-w-sm space-y-3 rounded-xl border border-border/70 bg-card p-5">
        <div class="space-y-1.5">
          <Label for="project-name">Project Name</Label>
          <Input id="project-name" placeholder="kain-design-system" />
        </div>
        <div class="space-y-1.5">
          <Label for="project-slug" class="text-muted-foreground">
            Custom Domain (Optional)
          </Label>
          <Input id="project-slug" placeholder="ui.example.com" />
        </div>
      </div>
    ),
    code: `import { Label, Input } from "@kain";

export function LabelDemo() {
  return (
    <div class="space-y-1.5">
      <Label for="project-name">Project Name</Label>
      <Input id="project-name" placeholder="kain-design-system" />
    </div>
  );
}`,
  },
  {
    id: "card",
    name: "Card",
    category: "Layout",
    description:
      "Layered surface container with soft elevation and composable Header, Title, Description, Content, and Footer.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { Card, CardHeader, CardTitle, CardContent } from "@kain";',
    preview: () => {
      const [saved, setSaved] = createSignal(false);

      return (
        <Card class="w-full max-w-md">
          <CardHeader>
            <div class="flex items-center justify-between gap-2">
              <CardTitle>Design System Release</CardTitle>
              <Badge color="success" variant="flat">v0.1.0</Badge>
            </div>
            <CardDescription>
              Configure deployment defaults for your SolidJS component library.
            </CardDescription>
          </CardHeader>
          <CardContent class="space-y-4">
            <div class="space-y-1.5">
              <Label for="card-pkg">Package Name</Label>
              <Input id="card-pkg" value="@acme/design-system" />
            </div>
          </CardContent>
          <CardFooter class="justify-between">
            <span class="text-xs text-muted-foreground">
              {saved() ? "Settings saved just now." : "Unsaved changes"}
            </span>
            <div class="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => setSaved(false)}>
                Reset
              </Button>
              <Button size="sm" onClick={() => setSaved(true)}>
                Save
              </Button>
            </div>
          </CardFooter>
        </Card>
      );
    },
    code: `import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@kain";

export function CardDemo() {
  return (
    <Card class="w-full max-w-md">
      <CardHeader>
        <div class="flex items-center justify-between">
          <CardTitle>Design System Release</CardTitle>
          <Badge color="success" variant="flat">v0.1.0</Badge>
        </div>
        <CardDescription>
          Configure deployment defaults for your SolidJS component library.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p class="text-sm text-muted-foreground">
          All tokens and components are ready to ship.
        </p>
      </CardContent>
      <CardFooter class="justify-end">
        <Button size="sm">Save</Button>
      </CardFooter>
    </Card>
  );
}`,
  },
  {
    id: "badge",
    name: "Badge",
    category: "Feedback",
    description:
      "Compact label for statuses and categories with semantic colors, variants (solid, outline, ghost, flat), sizes, and radius.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { Badge } from "@kain";',
    preview: () => (
      <div class="flex flex-col items-center gap-5">
        <div class="flex flex-wrap items-center justify-center gap-2.5">
          <Badge color="primary">Primary</Badge>
          <Badge color="secondary">Secondary</Badge>
          <Badge color="success">Success</Badge>
          <Badge color="warning">Warning</Badge>
          <Badge color="info">Info</Badge>
          <Badge color="danger">Danger</Badge>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-2.5 border-t border-border/70 pt-4">
          <Badge color="info" variant="solid">Solid</Badge>
          <Badge color="info" variant="outline">Outline</Badge>
          <Badge color="info" variant="ghost">Ghost</Badge>
          <Badge color="info" variant="flat">Flat</Badge>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-2.5 border-t border-border/70 pt-4">
          <Badge radius="none" color="secondary">None</Badge>
          <Badge radius="sm" color="secondary">Small</Badge>
          <Badge radius="lg" color="secondary">Default (5px)</Badge>
          <Badge radius="full" color="secondary">Full</Badge>
        </div>
      </div>
    ),
    code: `import { Badge } from "@kain";

export function BadgeDemo() {
  return (
    <div class="flex flex-wrap items-center gap-2.5">
      <Badge color="primary">Primary</Badge>
      <Badge color="secondary">Secondary</Badge>
      <Badge color="success">Success</Badge>
      <Badge color="warning">Warning</Badge>
      <Badge color="info">Info</Badge>
      <Badge color="danger">Danger</Badge>
      <Badge color="info" variant="outline">Outline</Badge>
      <Badge color="info" variant="ghost">Ghost</Badge>
    </div>
  );
}`,
  },
  {
    id: "dialog",
    name: "Dialog",
    category: "Overlay",
    description:
      "Accessible Dialog powered by @kobalte/core/dialog with sizes, backdrops, placement, scroll behavior, useDisclosure, and classNames.",
    installCommand: "bun add @kain-ui/ui",
    importStatement:
      'import { Dialog, DialogContent, DialogHeader, DialogBody, DialogFooter, useDisclosure } from "@kain";',
    globalCss: `:root {
  /* Dialog global defaults (size=2xl, backdrop=opaque, placement=center) */
  --dialog-max-width: 42rem;              /* 2xl (672px) — ubah misal 28rem untuk md */
  --dialog-backdrop-bg: rgb(0 0 0 / 0.5); /* opaque */
  --dialog-backdrop-blur: 0px;            /* ubah misal 12px jika ingin default blur */
  --dialog-placement: center;             /* flex-start (top) | center | flex-end (bottom) */
}

.dark {
  --dialog-backdrop-bg: rgb(0 0 0 / 0.7);
}`,
    preview: () => {
      const dialog = useDisclosure();
      const [size, setSize] = createSignal<DialogSize | undefined>(undefined);
      const [backdrop, setBackdrop] = createSignal<DialogBackdrop | undefined>(
        undefined,
      );
      const [placement, setPlacement] = createSignal<DialogPlacement | undefined>(
        undefined,
      );
      const [isDismissable, setIsDismissable] = createSignal(true);
      const [workspaceName, setWorkspaceName] = createSignal("Kain Studio");

      const sizes: DialogSize[] = ["xs", "sm", "md", "lg", "xl", "2xl", "full"];
      const backdrops: DialogBackdrop[] = ["opaque", "blur", "transparent"];
      const placements: DialogPlacement[] = ["top", "center", "bottom"];

      function openWith(opts: {
        size?: DialogSize;
        backdrop?: DialogBackdrop;
        placement?: DialogPlacement;
        dismissable?: boolean;
      }) {
        setSize(opts.size);
        setBackdrop(opts.backdrop);
        setPlacement(opts.placement);
        setIsDismissable(opts.dismissable ?? true);
        dialog.onOpen();
      }

      return (
        <div class="flex w-full flex-col items-center gap-6">
          <Button color="primary" onClick={() => openWith({})}>
            Open Default Dialog (2xl · opaque · center)
          </Button>

          {/* Sizes */}
          <div class="space-y-2 border-t border-border/70 pt-5 text-center">
            <p class="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Sizes
            </p>
            <div class="flex flex-wrap items-center justify-center gap-2">
              {sizes.map((s) => (
                <Button
                  size="sm"
                  color="secondary"
                  onClick={() =>
                    openWith({ size: s, backdrop: "opaque", placement: "center" })
                  }
                >
                  Open {s}
                </Button>
              ))}
            </div>
          </div>

          {/* Backdrops */}
          <div class="space-y-2 border-t border-border/70 pt-5 text-center">
            <p class="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Backdrops
            </p>
            <div class="flex flex-wrap items-center justify-center gap-2">
              {backdrops.map((b) => (
                <Button
                  size="sm"
                  color="info"
                  variant="flat"
                  onClick={() =>
                    openWith({ size: "md", backdrop: b, placement: "center" })
                  }
                >
                  {b}
                </Button>
              ))}
            </div>
          </div>

          {/* Placement & Non-dismissable */}
          <div class="space-y-2 border-t border-border/70 pt-5 text-center">
            <p class="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Placement &amp; Behavior
            </p>
            <div class="flex flex-wrap items-center justify-center gap-2">
              {placements.map((p) => (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    openWith({ size: "md", backdrop: "blur", placement: p })
                  }
                >
                  {p}
                </Button>
              ))}
              <Button
                size="sm"
                color="danger"
                variant="flat"
                onClick={() =>
                  openWith({
                    size: "md",
                    backdrop: "blur",
                    placement: "center",
                    dismissable: false,
                  })
                }
              >
                Non-dismissable
              </Button>
            </div>
          </div>

          <Dialog
            isOpen={dialog.isOpen()}
            onOpenChange={dialog.onOpenChange}
            size={size()}
            backdrop={backdrop()}
            placement={placement()}
            isDismissable={isDismissable()}
          >
            <DialogContent>
              {(onClose) => (
                <>
                  <DialogHeader>
                    Edit Workspace ({size() ?? "2xl"} · {backdrop() ?? "opaque"})
                  </DialogHeader>
                  <DialogBody>
                    <p>
                      {isDismissable()
                        ? "Update your workspace details below. Click outside or press Escape to close."
                        : "This dialog has isDismissable={false}. Use the Close or Save button below to dismiss."}
                    </p>
                    <Input
                      label="Workspace Name"
                      isRequired
                      value={workspaceName()}
                      onInput={(e) => setWorkspaceName(e.currentTarget.value)}
                      placeholder="Enter workspace name"
                    />
                  </DialogBody>
                  <DialogFooter>
                    <Button color="danger" variant="ghost" onClick={onClose}>
                      Close
                    </Button>
                    <Button color="primary" onClick={onClose}>
                      Save Changes
                    </Button>
                  </DialogFooter>
                </>
              )}
            </DialogContent>
          </Dialog>
        </div>
      );
    },
    code: `import {
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  Input,
  useDisclosure,
} from "@kain";

export function DialogDemo() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  return (
    <>
      <Button onClick={onOpen}>Open Dialog</Button>
      <Dialog
        isOpen={isOpen()}
        onOpenChange={onOpenChange}
        size="md"
        backdrop="blur"
        placement="center"
      >
        <DialogContent>
          {(onClose) => (
            <>
              <DialogHeader>Edit Workspace</DialogHeader>
              <DialogBody>
                <Input
                  label="Workspace Name"
                  isRequired
                  placeholder="Kain Studio"
                />
              </DialogBody>
              <DialogFooter>
                <Button color="danger" variant="ghost" onClick={onClose}>
                  Close
                </Button>
                <Button color="primary" onClick={onClose}>
                  Action
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}`,
  },
  {
    id: "tabs",
    name: "Tabs",
    category: "Navigation",
    description:
      "Keyboard-accessible tabbed panels built on @kobalte/core/tabs with clean pill elevation.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { Tabs, TabsList, TabsTrigger, TabsContent } from "@kain";',
    preview: () => (
      <Tabs defaultValue="account" class="w-full max-w-md">
        <TabsList class="grid w-full grid-cols-2">
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          <Card>
            <CardHeader class="pb-3">
              <CardTitle class="text-base">Profile Details</CardTitle>
              <CardDescription>
                Manage your public identity across Kain UI projects.
              </CardDescription>
            </CardHeader>
            <CardContent class="space-y-2">
              <Label for="tab-name">Display Name</Label>
              <Input id="tab-name" value="Nadia Pratama" />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="notifications">
          <Card>
            <CardHeader class="pb-3">
              <CardTitle class="text-base">Alert Preferences</CardTitle>
              <CardDescription>
                Choose how you want to hear about component updates.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div class="flex items-center gap-3 rounded-xl bg-muted/60 p-3 text-sm text-muted-foreground">
                <Bell class="size-4 shrink-0 text-foreground" />
                <span>Release digests are delivered every Monday morning.</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    ),
    code: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@kain";

export function TabsDemo() {
  return (
    <Tabs defaultValue="account" class="w-full max-w-md">
      <TabsList class="grid w-full grid-cols-2">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        Account settings content.
      </TabsContent>
      <TabsContent value="notifications">
        Notification preferences content.
      </TabsContent>
    </Tabs>
  );
}`,
  },
  {
    id: "switch",
    name: "Switch",
    category: "Form",
    description:
      "Accessible single-component toggle switch powered by @kobalte/core/switch with label, description, semantic colors, sizes, validation, and classNames.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { Switch } from "@kain";',
    preview: () => {
      const [autoUpdates, setAutoUpdates] = createSignal(true);
      const [reducedMotion, setReducedMotion] = createSignal(false);
      const [acceptedTerms, setAcceptedTerms] = createSignal(false);

      return (
        <div class="w-full max-w-sm space-y-5 rounded-lg border border-border/80 bg-card p-5">
          <Switch
            label="Automatic Updates"
            description="Keep Kain UI components synchronized automatically."
            checked={autoUpdates()}
            onChange={setAutoUpdates}
          />

          <div class="border-t border-border/70 pt-4">
            <Switch
              label={`Reduced Motion (${reducedMotion() ? "On" : "Off"})`}
              color="success"
              size="sm"
              checked={reducedMotion()}
              onChange={setReducedMotion}
            />
          </div>

          <div class="border-t border-border/70 pt-4">
            <Switch
              label="Accept Terms & Conditions"
              isRequired
              checked={acceptedTerms()}
              onChange={setAcceptedTerms}
              isInvalid={!acceptedTerms()}
              errorMessage="You must enable this switch to continue."
            />
          </div>

          <div class="flex flex-wrap items-center gap-3 border-t border-border/70 pt-4">
            <Switch defaultChecked color="primary" size="sm" label="Primary" />
            <Switch defaultChecked color="success" size="sm" label="Success" />
            <Switch defaultChecked color="warning" size="sm" label="Warning" />
            <Switch defaultChecked color="info" size="sm" label="Info" />
            <Switch defaultChecked color="danger" size="sm" label="Danger" />
          </div>
        </div>
      );
    },
    code: `import { createSignal } from "solid-js";
import { Switch } from "@kain";

export function SwitchDemo() {
  const [enabled, setEnabled] = createSignal(true);

  return (
    <div class="space-y-4">
      <Switch
        label="Enable notifications"
        description="Receive weekly release digests."
        checked={enabled()}
        onChange={setEnabled}
      />

      <Switch
        label="Accept Terms"
        isRequired
        isInvalid={!enabled()}
        errorMessage="Please accept the terms."
        color="success"
      />
    </div>
  );
}`,
  },
  {
    id: "select",
    name: "Select",
    category: "Form",
    description:
      "Accessible single & multi-select dropdown powered by @kobalte/core/select with chips, label, required indicator, validation, and classNames.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { Select } from "@kain";',
    preview: () => {
      const [framework, setFramework] = createSignal<string | null>("solid");
      const [selectedStack, setSelectedStack] = createSignal<string[]>([
        "solid",
        "vite",
      ]);
      const [region, setRegion] = createSignal<string | null>(null);

      const frameworks = [
        { value: "solid", label: "SolidJS", description: "Fine-grained reactive UI" },
        { value: "solidstart", label: "SolidStart", description: "Full-stack meta-framework" },
        { value: "vite", label: "Vite", description: "Next generation frontend tooling" },
        { value: "tailwind", label: "Tailwind CSS", description: "Utility-first styling" },
        { value: "astro", label: "Astro", description: "Islands architecture", disabled: true },
      ];

      const regions = [
        { value: "id-jkt", label: "Jakarta (ap-southeast-3)" },
        { value: "sg-sin", label: "Singapore (ap-southeast-1)" },
        { value: "jp-tyo", label: "Tokyo (ap-northeast-1)" },
      ];

      return (
        <div class="w-full max-w-sm space-y-4">
          <Select
            label="Framework (Single)"
            isRequired
            startContent={<Globe />}
            options={frameworks}
            value={framework()}
            onChange={setFramework}
            placeholder="Choose a framework"
          />
          <Select
            multiple
            label="Tech Stack (Multiple)"
            isRequired
            options={frameworks}
            value={selectedStack()}
            onChange={setSelectedStack}
            placeholder="Select multiple technologies"
          />
          <Select
            label="Deployment Region (Invalid)"
            isRequired
            options={regions}
            value={region()}
            onChange={setRegion}
            placeholder="Select a region"
            isInvalid={!region()}
            errorMessage="Please select a deployment region."
          />
        </div>
      );
    },
    code: `import { createSignal } from "solid-js";
import { Select } from "@kain";
import { Globe } from "lucide-solid";

const frameworks = [
  { value: "solid", label: "SolidJS" },
  { value: "solidstart", label: "SolidStart" },
  { value: "vite", label: "Vite" },
  { value: "tailwind", label: "Tailwind CSS" },];

export function SelectDemo() {
  const [framework, setFramework] = createSignal<string | null>("solid");
  const [stack, setStack] = createSignal<string[]>(["solid", "vite"]);

  return (
    <div class="w-full max-w-sm space-y-4">
      <Select
        label="Framework"
        isRequired
        startContent={<Globe />}
        options={frameworks}
        value={framework()}
        onChange={setFramework}
      />
      <Select
        multiple
        label="Tech Stack"
        options={frameworks}
        value={stack()}
        onChange={setStack}
        placeholder="Select multiple technologies"
        classNames={{
          label: "text-xs uppercase tracking-wider",
          trigger: "min-h-10",
          chip: "bg-[hsl(var(--primary)/0.14)] text-[hsl(var(--primary))]",
        }}
      />
    </div>
  );
}`,
  },
  {
    id: "autocomplete",
    name: "Autocomplete",
    category: "Form",
    description:
      "Searchable single & multi-select combobox powered by @kobalte/core/combobox with live filtering, chips, clear button, and validation.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { Autocomplete } from "@kain";',
    preview: () => {
      const [city, setCity] = createSignal<string | null>("jakarta");
      const [citiesMulti, setCitiesMulti] = createSignal<string[]>([
        "jakarta",
        "bandung",
      ]);
      const [role, setRole] = createSignal<string | null>(null);

      const cities = [
        { value: "jakarta", label: "Jakarta", description: "Indonesia · WIB" },
        { value: "bandung", label: "Bandung", description: "Indonesia · WIB" },
        { value: "surabaya", label: "Surabaya", description: "Indonesia · WIB" },
        { value: "singapore", label: "Singapore", description: "Singapore · SGT" },
        { value: "tokyo", label: "Tokyo", description: "Japan · JST" },
      ];

      const roles = [
        { value: "fe", label: "Frontend Engineer" },
        { value: "be", label: "Backend Engineer" },
        { value: "ds", label: "Design Systems" },
      ];

      return (
        <div class="w-full max-w-sm space-y-4">
          <Autocomplete
            label="City (Single)"
            isRequired
            startContent={<Search />}
            options={cities}
            value={city()}
            onChange={setCity}
            placeholder="Search a city..."
          />
          <Autocomplete
            multiple
            label="Target Cities (Multiple)"
            isRequired
            startContent={<Search />}
            options={cities}
            value={citiesMulti()}
            onChange={setCitiesMulti}
            placeholder="Search and add cities..."
          />
          <Autocomplete
            label="Team Role (Invalid)"
            isRequired
            startContent={<Search />}
            options={roles}
            value={role()}
            onChange={setRole}
            placeholder="Type to search role..."
            isInvalid={!role()}
            errorMessage="Please choose a team role."
          />
        </div>
      );
    },
    code: `import { createSignal } from "solid-js";
import { Autocomplete } from "@kain";
import { Search } from "lucide-solid";

const cities = [
  { value: "jakarta", label: "Jakarta", description: "Indonesia · WIB" },
  { value: "bandung", label: "Bandung", description: "Indonesia · WIB" },
  { value: "singapore", label: "Singapore", description: "Singapore · SGT" },];

export function AutocompleteDemo() {
  const [city, setCity] = createSignal<string | null>("jakarta");
  const [targets, setTargets] = createSignal<string[]>(["jakarta", "bandung"]);

  return (
    <div class="w-full max-w-sm space-y-4">
      <Autocomplete
        label="City"
        isRequired
        startContent={<Search />}
        options={cities}
        value={city()}
        onChange={setCity}
        placeholder="Search a city..."
      />
      <Autocomplete
        multiple
        label="Target Cities"
        startContent={<Search />}
        options={cities}
        value={targets()}
        onChange={setTargets}
        placeholder="Search and add cities..."
        classNames={{
          label: "text-xs uppercase tracking-wider",
          inputWrapper: "min-h-10",
          chip: "bg-[hsl(var(--primary)/0.14)] text-[hsl(var(--primary))]",
        }}
      />
    </div>
  );
}`,
  },
  {
    id: "confirm-dialog",
    name: "Confirm Dialog",
    category: "Overlay",
    description:
      "Imperative SweetAlert-style confirm() function returning a Promise ({ isConfirmed, isDismissed }), supporting icons, chaining, and semantic or custom hex button colors.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { confirm } from "@kain";',
    preview: () => {
      const [lastResult, setLastResult] = createSignal<string>(
        "Click a button above to test confirm().",
      );

      function handleDeleteConfirm() {
        confirm(async () => {
          setLastResult("Confirmed! Opening chained success alert...");
          await confirm({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success",
          });
          setLastResult("File deleted via confirm(callback).");
        }).then((result) => {
          if (result.isDismissed) {
            setLastResult(`Dismissed (reason: ${result.dismiss ?? "cancel"}).`);
          }
        });
      }

      function handleSemanticConfirm() {
        confirm(
          () => {
            setLastResult("Release published!");
          },
          {
            title: "Publish release v0.1.0?",
            text: "This will deploy @kain-ui/ui to the public registry.",
            icon: "info",
            confirmButtonColor: "primary",
            cancelButtonColor: "secondary",
            confirmButtonText: "Publish now",
          },
        ).then((result) => {
          if (result.isDismissed) {
            setLastResult("Publish cancelled.");
          }
        });
      }

      async function handleDangerAlert() {
        await confirm({
          title: "Connection Failed",
          text: "Unable to reach the deployment server. Please try again.",
          icon: "danger",
          confirmButtonText: "Understood",
        });
        setLastResult("Error alert acknowledged.");
      }

      return (
        <div class="flex flex-col items-center gap-5">
          <div class="flex flex-wrap items-center justify-center gap-3">
            <Button color="danger" onClick={handleDeleteConfirm}>
              <Trash2 class="size-4" />
              confirm(callback) — Default
            </Button>
            <Button color="primary" variant="flat" onClick={handleSemanticConfirm}>
              confirm(callback, options)
            </Button>
            <Button color="warning" variant="outline" onClick={handleDangerAlert}>
              Alert Only
            </Button>
          </div>
          <p class="text-xs text-muted-foreground">{lastResult()}</p>
        </div>
      );
    },
    code: `import { Button, confirm } from "@kain";

export function ConfirmDialogDemo() {
  // 1. Callback saja -> otomatis pakai default warning delete confirm
  function handleDelete() {
    confirm(async () => {
      await confirm({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
    });
  }

  // 2. Callback + custom options (override default)
  function handlePublish() {
    confirm(
      () => {
        console.log("Published!");
      },
      {
        title: "Publish release?",
        text: "This will deploy to production.",
        icon: "info",
        confirmButtonText: "Publish now",
      },
    );
  }

  return (
    <div class="flex gap-3">
      <Button color="danger" onClick={handleDelete}>Delete</Button>
      <Button color="primary" onClick={handlePublish}>Publish</Button>
    </div>
  );
}`,
  },
  {
    id: "notification",
    name: "Notification",
    category: "Feedback",
    description:
      "Imperative toast notifications via notify() with semantic colors, 6 placements, pause-on-hover, action buttons, and shorthand helpers (notify.success, notify.error, notify.warning, notify.info).",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { notify } from "@kain";',
    preview: () => {
      const placements: NotifyPlacement[] = [
        "top-left",
        "top-center",
        "top-right",
        "bottom-left",
        "bottom-center",
        "bottom-right",
      ];

      return (
        <div class="flex w-full flex-col items-center gap-6">
          {/* Semantic Colors & Helpers */}
          <div class="space-y-2 text-center">
            <p class="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Colors &amp; Helpers
            </p>
            <div class="flex flex-wrap items-center justify-center gap-2.5">
              <Button
                size="sm"
                color="primary"
                onClick={() =>
                  notify({
                    title: "Workspace Updated",
                    description: "Your default preferences have been saved.",
                    color: "primary",
                  })
                }
              >
                Primary
              </Button>
              <Button
                size="sm"
                color="success"
                onClick={() =>
                  notify.success(
                    "Changes Saved!",
                    "Your SolidJS component was exported cleanly.",
                  )
                }
              >
                Success
              </Button>
              <Button
                size="sm"
                color="warning"
                onClick={() =>
                  notify.warning(
                    "Storage Almost Full",
                    "You have used 92% of your build cache quota.",
                  )
                }
              >
                Warning
              </Button>
              <Button
                size="sm"
                color="info"
                onClick={() =>
                  notify.info(
                    "Update Available",
                    "Kain UI v0.1.0 is ready to install.",
                  )
                }
              >
                Info
              </Button>
              <Button
                size="sm"
                color="danger"
                onClick={() =>
                  notify.error(
                    "Deployment Failed",
                    "Unable to connect to the edge runtime.",
                  )
                }
              >
                Danger
              </Button>
            </div>
          </div>

          {/* With Action & Clear */}
          <div class="space-y-2 border-t border-border/70 pt-5 text-center">
            <p class="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Action &amp; Controls
            </p>
            <div class="flex flex-wrap items-center justify-center gap-2.5">
              <Button
                size="sm"
                color="secondary"
                onClick={() =>
                  notify({
                    title: "Item Archived",
                    description: "Moved project to archive.",
                    color: "secondary",
                    action: {
                      label: "Undo",
                      onClick: () =>
                        notify.success("Restored", "Project restored to active list."),
                    },
                  })
                }
              >
                With Undo Action
              </Button>
              <Button
                size="sm"
                variant="outline"
                color="danger"
                onClick={() => notify.clear()}
              >
                Clear All
              </Button>
            </div>
          </div>

          {/* Placements */}
          <div class="space-y-2 border-t border-border/70 pt-5 text-center">
            <p class="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Placements
            </p>
            <div class="flex flex-wrap items-center justify-center gap-2">
              {placements.map((pos) => (
                <Button
                  size="sm"
                  variant="outline"
                  color="secondary"
                  onClick={() =>
                    notify({
                      title: `Placement: ${pos}`,
                      description: "Hover to pause auto-dismiss timer.",
                      color: "info",
                      placement: pos,
                    })
                  }
                >
                  {pos}
                </Button>
              ))}
            </div>
          </div>
        </div>
      );
    },
    code: `import { Button, notify } from "@kain";

export function NotificationDemo() {
  return (
    <div class="flex flex-wrap gap-3">
      <Button
        color="success"
        onClick={() =>
          notify.success("Changes Saved!", "Your settings were updated.")
        }
      >
        Success
      </Button>

      <Button
        color="danger"
        onClick={() =>
          notify.error("Failed!", "Unable to connect to server.")
        }
      >
        Error
      </Button>

      <Button
        color="secondary"
        onClick={() =>
          notify({
            title: "Item Archived",
            description: "Moved project to archive.",
            placement: "bottom-right",
            action: {
              label: "Undo",
              onClick: () => notify.info("Restored!"),
            },
          })
        }
      >
        With Action
      </Button>
    </div>
  );
}`,
  },
  {
    id: "alert",
    name: "Alert",
    category: "Feedback",
    description:
      "Inline feedback banner with semantic colors, variants (flat, solid, outline, faded), closable state, endContent actions, and classNames.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { Alert } from "@kain";',
    preview: () => {
      const [showClosable, setShowClosable] = createSignal(true);

      return (
        <div class="flex w-full max-w-lg flex-col gap-3">
          <Alert
            color="primary"
            title="Primary Alert"
            description="Your workspace is running on SolidJS 1.9 with Kain UI."
          />
          <Alert
            color="success"
            title="Deployment Succeeded"
            description="All 13 components compiled with zero TypeScript errors."
          />
          <Alert
            color="warning"
            variant="faded"
            title="API Rate Limit Approaching"
            description="You have used 85% of your monthly edge quota."
            endContent={
              <Button size="sm" color="warning" variant="solid">
                Upgrade
              </Button>
            }
          />
          <Alert
            color="danger"
            variant="outline"
            title="Invalid Credentials"
            description="Please verify your API token and try again."
          />
          {showClosable() ? (
            <Alert
              color="info"
              variant="solid"
              isClosable
              onClose={() => setShowClosable(false)}
              title="Closable Solid Alert"
              description="Click the close icon on the right to dismiss this banner."
            />
          ) : (
            <Button
              size="sm"
              color="secondary"
              onClick={() => setShowClosable(true)}
            >
              Restore Closable Alert
            </Button>
          )}
        </div>
      );
    },
    code: `import { Alert, Button } from "@kain";

export function AlertDemo() {
  return (
    <div class="flex w-full max-w-lg flex-col gap-3">
      <Alert
        color="success"
        title="Deployment Succeeded"
        description="All components compiled cleanly."
      />
      <Alert
        color="warning"
        variant="faded"
        title="API Rate Limit Approaching"
        description="You have used 85% of your quota."
        endContent={<Button size="sm" color="warning">Upgrade</Button>}
      />
      <Alert
        color="danger"
        variant="outline"
        isClosable
        title="Invalid Credentials"
        description="Please verify your API token."
      />
    </div>
  );
}`,
  },
  {
    id: "button-group",
    name: "Button Group",
    category: "Action",
    description:
      "Groups related buttons seamlessly with shared color, variant, size, radius, disabled state, and horizontal or vertical orientation.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { Button, ButtonGroup } from "@kain";',
    preview: () => {
      const [activeView, setActiveView] = createSignal<"day" | "week" | "month">(
        "week",
      );

      return (
        <div class="flex w-full flex-col items-center gap-6">
          {/* Interactive Segmented ButtonGroup */}
          <div class="space-y-2 text-center">
            <p class="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Interactive ({activeView()})
            </p>
            <ButtonGroup variant="outline" color="secondary">
              <Button
                color={activeView() === "day" ? "primary" : "secondary"}
                variant={activeView() === "day" ? "solid" : "outline"}
                onClick={() => setActiveView("day")}
              >
                Day
              </Button>
              <Button
                color={activeView() === "week" ? "primary" : "secondary"}
                variant={activeView() === "week" ? "solid" : "outline"}
                onClick={() => setActiveView("week")}
              >
                Week
              </Button>
              <Button
                color={activeView() === "month" ? "primary" : "secondary"}
                variant={activeView() === "month" ? "solid" : "outline"}
                onClick={() => setActiveView("month")}
              >
                Month
              </Button>
            </ButtonGroup>
          </div>

          {/* Shared Props & Variants */}
          <div class="flex flex-wrap items-center justify-center gap-4 border-t border-border/70 pt-5">
            <ButtonGroup color="primary" variant="solid" size="sm">
              <Button>One</Button>
              <Button>Two</Button>
              <Button>Three</Button>
            </ButtonGroup>

            <ButtonGroup color="info" variant="flat" size="sm" radius="full">
              <Button>Draft</Button>
              <Button>Review</Button>
              <Button>Live</Button>
            </ButtonGroup>
          </div>

          {/* Vertical Orientation */}
          <div class="space-y-2 border-t border-border/70 pt-5 text-center">
            <p class="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Vertical
            </p>
            <ButtonGroup
              orientation="vertical"
              variant="outline"
              color="secondary"
              size="sm"
            >
              <Button>Top Action</Button>
              <Button>Middle Action</Button>
              <Button>Bottom Action</Button>
            </ButtonGroup>
          </div>
        </div>
      );
    },
    code: `import { Button, ButtonGroup } from "@kain";

export function ButtonGroupDemo() {
  return (
    <div class="flex flex-wrap items-center gap-4">
      <ButtonGroup color="primary" variant="solid">
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>

      <ButtonGroup color="info" variant="outline" radius="full">
        <Button>Draft</Button>
        <Button>Review</Button>
        <Button>Live</Button>
      </ButtonGroup>

      <ButtonGroup orientation="vertical" variant="outline" color="secondary">
        <Button>Top</Button>
        <Button>Middle</Button>
        <Button>Bottom</Button>
      </ButtonGroup>
    </div>
  );
}`,
  },
  {
    id: "input-otp",
    name: "Input OTP",
    category: "Form",
    description:
      "One-time password input with auto-advance, clipboard paste, keyboard navigation, optional masking, separator, validation, and classNames.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { InputOtp } from "@kain";',
    preview: () => {
      const [otp, setOtp] = createSignal("");
      const [pin, setPin] = createSignal("1234");
      const [invalidOtp, setInvalidOtp] = createSignal("9999");

      return (
        <div class="flex flex-col items-center gap-6">
          <InputOtp
            label="Verification Code"
            isRequired
            length={6}
            separatorAfter={3}
            value={otp()}
            onChange={setOtp}
            onComplete={(code) =>
              notify.success("OTP Verified!", `Entered code: ${code}`)
            }
            description={`Current value: ${otp() || "—"} (try pasting 6 digits)`}
          />

          <div class="border-t border-border/70 pt-5">
            <InputOtp
              label="Masked Security PIN"
              length={4}
              mask
              size="md"
              value={pin()}
              onChange={setPin}
            />
          </div>

          <div class="border-t border-border/70 pt-5">
            <InputOtp
              label="Validation State (Invalid)"
              isRequired
              length={4}
              value={invalidOtp()}
              onChange={setInvalidOtp}
              isInvalid={invalidOtp() !== "1234"}
              errorMessage="Invalid verification code. Try entering 1234."
            />
          </div>
        </div>
      );
    },
    code: `import { createSignal } from "solid-js";
import { InputOtp, notify } from "@kain";

export function InputOtpDemo() {
  const [otp, setOtp] = createSignal("");

  return (
    <InputOtp
      label="Verification Code"
      isRequired
      length={6}
      separatorAfter={3}
      value={otp()}
      onChange={setOtp}
      onComplete={(code) => notify.success("Verified!", code)}
      description="Enter the 6-digit code sent to your email."
    />
  );
}`,
  },
  {
    id: "input-debounce",
    name: "Input Debounce",
    category: "Form",
    description:
      "Text input with built-in debounce delay (default 1000ms), inheriting all Input props (label, validation, start/end content, classNames) plus pending spinner and clear button.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { InputDebounce } from "@kain";',
    preview: () => {
      const [immediate, setImmediate] = createSignal("");
      const [debounced, setDebounced] = createSignal("");
      const [triggers, setTriggers] = createSignal(0);

      const [fastDebounced, setFastDebounced] = createSignal("");

      return (
        <div class="w-full max-w-sm space-y-5">
          <div class="space-y-2">
            <InputDebounce
              label="Search Products (Default 1000ms)"
              startContent={<Search />}
              isClearable
              showPendingIndicator
              placeholder="Type something and wait 1s..."
              onImmediateChange={setImmediate}
              onDebounce={(val) => {
                setDebounced(val);
                setTriggers((n) => n + 1);
              }}
            />
            <div class="rounded-lg bg-muted/60 p-3 font-mono text-xs space-y-1">
              <p class="text-muted-foreground">
                Immediate:{" "}
                <span class="text-foreground">{immediate() || "—"}</span>
              </p>
              <p class="text-muted-foreground">
                Debounced (1000ms):{" "}
                <span class="font-semibold text-[hsl(var(--primary))]">
                  {debounced() || "—"}
                </span>
              </p>
              <p class="text-muted-foreground">
                API calls triggered:{" "}
                <span class="text-foreground">{triggers()}</span>
              </p>
            </div>
          </div>

          <div class="border-t border-border/70 pt-4 space-y-1.5">
            <InputDebounce
              label="Fast Search (400ms)"
              debounce={400}
              startContent={<Search />}
              isClearable
              showPendingIndicator
              placeholder="Debounces in 400ms..."
              onDebounce={setFastDebounced}
            />
            <p class="text-xs text-muted-foreground">
              Debounced (400ms):{" "}
              <span class="font-mono text-foreground">
                {fastDebounced() || "—"}
              </span>
            </p>
          </div>
        </div>
      );
    },
    code: `import { createSignal } from "solid-js";
import { InputDebounce } from "@kain";
import { Search } from "lucide-solid";

export function InputDebounceDemo() {
  const [query, setQuery] = createSignal("");

  return (
    <div class="w-full max-w-sm space-y-4">
      {/* Default debounce: 1000ms */}
      <InputDebounce
        label="Search Products"
        startContent={<Search />}
        isClearable
        showPendingIndicator
        placeholder="Type to search..."
        onDebounce={setQuery}
      />

      {/* Custom debounce: 400ms */}
      <InputDebounce
        label="Fast Search"
        debounce={400}
        startContent={<Search />}
        placeholder="Debounces in 400ms..."
        onDebounce={(val) => console.log("Fetch:", val)}
      />

      <p class="text-xs text-muted-foreground">Query: {query()}</p>
    </div>
  );
}`,
  },
  {
    id: "textarea",
    name: "Textarea",
    category: "Form",
    description:
      "Multi-line text input with a thin border line, optional auto-resize, character counter, label, required asterisk, validation error state, and classNames.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { Textarea } from "@kain";',
    preview: () => {
      const [bio, setBio] = createSignal(
        "Building clean, softly crafted SolidJS interfaces with Kain UI.",
      );
      const [notes, setNotes] = createSignal("");
      const [invalidNote, setInvalidNote] = createSignal("Too short");

      const isInvalidNote = () => invalidNote().trim().length < 20;

      return (
        <div class="w-full max-w-md space-y-4">
          <Textarea
            label="Bio"
            isRequired
            maxLength={160}
            showCount
            value={bio()}
            onInput={(e) => setBio(e.currentTarget.value)}
            description="Brief summary displayed on your public profile."
            placeholder="Tell us about yourself..."
          />
          <Textarea
            label="Auto-Resize Notes"
            autoResize
            minRows={2}
            maxRows={6}
            value={notes()}
            onInput={(e) => setNotes(e.currentTarget.value)}
            placeholder="Start typing multiple lines to see auto-resize..."
          />
          <Textarea
            label="Release Notes (Invalid)"
            isRequired
            showCount
            maxLength={200}
            value={invalidNote()}
            onInput={(e) => setInvalidNote(e.currentTarget.value)}
            isInvalid={isInvalidNote()}
            errorMessage="Release notes must be at least 20 characters."
          />
        </div>
      );
    },
    code: `import { createSignal } from "solid-js";
import { Textarea } from "@kain";

export function TextareaDemo() {
  const [bio, setBio] = createSignal("");

  return (
    <div class="w-full max-w-md space-y-4">
      <Textarea
        label="Bio"
        isRequired
        maxLength={160}
        showCount
        value={bio()}
        onInput={(e) => setBio(e.currentTarget.value)}
        description="Brief summary displayed on your profile."
        placeholder="Tell us about yourself..."
      />

      <Textarea
        label="Auto-Resize Notes"
        autoResize
        minRows={2}
        maxRows={6}
        placeholder="Grows automatically as you type..."
      />
    </div>
  );
}`,
  },
  {
    id: "dropdown",
    name: "Dropdown",
    category: "Overlay",
    description:
      "Accessible dropdown menu powered by @kobalte/core/dropdown-menu with icons, descriptions, keyboard shortcuts, checkbox items, and semantic item colors.",
    installCommand: "bun add @kain-ui/ui",
    importStatement:
      'import { Dropdown, DropdownTrigger, DropdownContent, DropdownItem } from "@kain";',
    preview: () => {
      const [showStatusBar, setShowStatusBar] = createSignal(true);
      const [showGrid, setShowGrid] = createSignal(false);

      return (
        <div class="flex flex-wrap items-center justify-center gap-4">
          <Dropdown>
            <DropdownTrigger as={Button} variant="outline" color="secondary">
              Actions
              <ChevronDown class="size-4" />
            </DropdownTrigger>
            <DropdownContent class="w-56">
              <DropdownGroup>
                <DropdownLabel>Account</DropdownLabel>
                <DropdownItem
                  startContent={<User />}
                  shortcut="⌘P"
                  onSelect={() => notify.info("Profile", "Opened profile page.")}
                >
                  Profile
                </DropdownItem>
                <DropdownItem
                  startContent={<Settings />}
                  shortcut="⌘,"
                  description="Manage workspace preferences"
                  onSelect={() => notify.info("Settings", "Opened settings.")}
                >
                  Settings
                </DropdownItem>
                <DropdownItem
                  startContent={<Copy />}
                  shortcut="⌘C"
                  onSelect={() => notify.success("Copied!", "Link copied.")}
                >
                  Copy Link
                </DropdownItem>
              </DropdownGroup>

              <DropdownSeparator />

              <DropdownGroup>
                <DropdownLabel>View</DropdownLabel>
                <DropdownCheckboxItem
                  checked={showStatusBar()}
                  onChange={setShowStatusBar}
                >
                  Show Status Bar
                </DropdownCheckboxItem>
                <DropdownCheckboxItem
                  checked={showGrid()}
                  onChange={setShowGrid}
                >
                  Show Dot Grid
                </DropdownCheckboxItem>
              </DropdownGroup>

              <DropdownSeparator />

              <DropdownItem
                color="danger"
                startContent={<Trash2 />}
                shortcut="⌘⌫"
                onSelect={() =>
                  confirm(() => notify.success("Deleted!", "Item removed."))
                }
              >
                Delete Project
              </DropdownItem>
            </DropdownContent>
          </Dropdown>
        </div>
      );
    },
    code: `import {
  Button,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
  DropdownTrigger,
} from "@kain";
import { ChevronDown, Settings, Trash2, User } from "lucide-solid";

export function DropdownDemo() {
  return (
    <Dropdown>
      <DropdownTrigger as={Button} variant="outline" color="secondary">
        Actions <ChevronDown class="size-4" />
      </DropdownTrigger>
      <DropdownContent class="w-56">
        <DropdownLabel>Account</DropdownLabel>
        <DropdownItem startContent={<User />} shortcut="⌘P">
          Profile
        </DropdownItem>
        <DropdownItem startContent={<Settings />} shortcut="⌘,">
          Settings
        </DropdownItem>
        <DropdownSeparator />
        <DropdownItem color="danger" startContent={<Trash2 />}>
          Delete Project
        </DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}`,
  },
  {
    id: "popover",
    name: "Popover",
    category: "Overlay",
    description:
      "Accessible floating popover powered by @kobalte/core/popover with smooth entrance/exit transitions, optional arrow, close button, and rich interactive content.",
    installCommand: "bun add @kain-ui/ui",
    importStatement:
      'import { Popover, PopoverTrigger, PopoverContent } from "@kain";',
    preview: () => {
      const [width, setWidth] = createSignal("100%");
      const [maxWidth, setMaxWidth] = createSignal("42rem");

      return (
        <div class="flex flex-wrap items-center justify-center gap-4">
          <Popover>
            <PopoverTrigger as={Button} color="primary">
              Edit Dimensions
            </PopoverTrigger>
            <PopoverContent showArrow showCloseButton class="w-80">
              <PopoverHeader>
                <PopoverTitle>Dimensions</PopoverTitle>
                <PopoverDescription>
                  Adjust the width constraints for the active layer.
                </PopoverDescription>
              </PopoverHeader>
              <div class="mt-3 space-y-3">
                <Input
                  label="Width"
                  value={width()}
                  onInput={(e) => setWidth(e.currentTarget.value)}
                />
                <Input
                  label="Max Width"
                  value={maxWidth()}
                  onInput={(e) => setMaxWidth(e.currentTarget.value)}
                />
                <div class="flex justify-end pt-1">
                  <PopoverClose as={Button} size="sm">
                    Done
                  </PopoverClose>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          <Popover placement="top">
            <PopoverTrigger as={Button} variant="outline" color="secondary">
              Top Placement
            </PopoverTrigger>
            <PopoverContent showArrow class="w-64">
              <PopoverHeader>
                <PopoverTitle>Quick Tip</PopoverTitle>
                <PopoverDescription>
                  Popovers automatically flip if there is not enough viewport
                  space.
                </PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </div>
      );
    },
    code: `import {
  Button,
  Input,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@kain";

export function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger as={Button}>Edit Dimensions</PopoverTrigger>
      <PopoverContent showArrow showCloseButton class="w-80">
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>
            Adjust width constraints for the active layer.
          </PopoverDescription>
        </PopoverHeader>
        <div class="mt-3 space-y-3">
          <Input label="Width" value="100%" />
          <div class="flex justify-end">
            <PopoverClose as={Button} size="sm">Done</PopoverClose>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}`,
  },
  {
    id: "accordion",
    name: "Accordion",
    category: "Layout",
    description:
      "Accessible collapsible accordion powered by @kobalte/core/accordion with smooth height animations, subtitles, startContent icons, multiple mode, and 4 visual variants (light, bordered, splitted, shadow).",
    installCommand: "bun add @kain-ui/ui",
    importStatement:
      'import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@kain";',
    preview: () => {
      const [variant, setVariant] = createSignal<AccordionVariant>("bordered");
      const [multiple, setMultiple] = createSignal(false);
      const variants: AccordionVariant[] = [
        "light",
        "bordered",
        "splitted",
        "shadow",
      ];

      return (
        <div class="flex w-full max-w-lg flex-col gap-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-1.5">
              {variants.map((v) => (
                <Button
                  size="sm"
                  color={variant() === v ? "primary" : "secondary"}
                  variant={variant() === v ? "solid" : "flat"}
                  onClick={() => setVariant(v)}
                >
                  {v}
                </Button>
              ))}
            </div>
            <Switch
              size="sm"
              label="Multiple"
              checked={multiple()}
              onChange={setMultiple}
            />
          </div>

          <Accordion
            variant={variant()}
            multiple={multiple()}
            defaultValue={["item-1"]}
          >
            <AccordionItem value="item-1">
              <AccordionTrigger
                startContent={<Sparkles />}
                subtitle="Single package install via @kain-ui/ui"
              >
                What is Kain UI?
              </AccordionTrigger>
              <AccordionContent>
                Kain UI is a modern SolidJS component library built on Tailwind
                CSS and @kobalte/core primitives with soft minimalist design
                tokens.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger
                startContent={<Settings />}
                subtitle="Global CSS variables in kain.css"
              >
                How do I customize colors and radius?
              </AccordionTrigger>
              <AccordionContent>
                Override CSS custom properties like --primary, --radius, or
                --dialog-max-width inside :root in your main stylesheet.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger
                startContent={<Globe />}
                subtitle="WAI-ARIA keyboard support"
              >
                Is it accessible out of the box?
              </AccordionTrigger>
              <AccordionContent>
                Yes. Interactive primitives like Dialog, Select, Autocomplete,
                Dropdown, Popover, Tabs, Switch, and Accordion are powered by
                @kobalte/core.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      );
    },
    code: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@kain";

export function AccordionDemo() {
  return (
    <Accordion variant="bordered" defaultValue={["item-1"]}>
      <AccordionItem value="item-1">
        <AccordionTrigger subtitle="Single package install">
          What is Kain UI?
        </AccordionTrigger>
        <AccordionContent>
          A modern SolidJS component library built with Tailwind CSS and @kobalte/core.
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-2">
        <AccordionTrigger subtitle="Global CSS tokens">
          How do I customize the theme?
        </AccordionTrigger>
        <AccordionContent>
          Override --primary, --radius, and other tokens in your global CSS.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`,
  },
  {
    id: "input-number",
    name: "Input Number",
    category: "Form",
    description:
      "IDR-formatted numeric input that displays thousands separators live (e.g. 1.000) while outputting a clean JavaScript number (1000). Inherits all Input props including startContent, validation, and classNames.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { InputNumber } from "@kain";',
    preview: () => {
      const [price, setPrice] = createSignal(1000);
      const [budget, setBudget] = createSignal(1500000.5);
      const [minOrder, setMinOrder] = createSignal(5000);

      return (
        <div class="w-full max-w-sm space-y-4">
          <div class="space-y-1.5">
            <InputNumber
              label="Harga (Format IDR)"
              isRequired
              startContent={<span class="text-xs font-medium">Rp</span>}
              value={price()}
              onChange={setPrice}
              placeholder="0"
            />
            <p class="font-mono text-xs text-muted-foreground">
              Output number:{" "}
              <span class="font-semibold text-[hsl(var(--primary))]">
                {price()}
              </span>{" "}
              <span class="opacity-70">({typeof price()})</span>
            </p>
          </div>

          <div class="space-y-1.5">
            <InputNumber
              label="Budget (Debounce 600ms + Decimal)"
              startContent={<span class="text-xs font-medium">Rp</span>}
              debounce={600}
              showPendingIndicator
              allowDecimal
              decimalScale={2}
              value={budget()}
              onChange={setBudget}
              placeholder="0,00"
            />
            <p class="font-mono text-xs text-muted-foreground">
              Debounced output:{" "}
              <span class="text-foreground">{budget()}</span>
            </p>
          </div>

          <InputNumber
            label="Minimal Order (Invalid < 10.000)"
            isRequired
            startContent={<span class="text-xs font-medium">Rp</span>}
            value={minOrder()}
            onChange={setMinOrder}
            isInvalid={minOrder() < 10000}
            errorMessage="Minimal order adalah Rp 10.000."
          />
        </div>
      );
    },
    code: `import { createSignal } from "solid-js";
import { InputNumber } from "@kain";

export function InputNumberDemo() {
  const [price, setPrice] = createSignal(1000);

  return (
    <div class="w-full max-w-sm space-y-2">
      {/* Tampil: "1.000" — Output onChange: 1000 (number) */}
      <InputNumber
        label="Harga"
        isRequired
        startContent={<span class="text-xs font-medium">Rp</span>}
        value={price()}
        onChange={setPrice}
        placeholder="0"
      />
      <p class="font-mono text-xs">Output: {price()}</p>
    </div>
  );
}`,
  },
  {
    id: "input-password",
    name: "Input Password",
    category: "Form",
    description:
      "Password input with built-in show/hide visibility toggle, optional 4-bar strength meter, thin border line, validation, and full Input props support.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { InputPassword } from "@kain";',
    preview: () => {
      const [newPassword, setNewPassword] = createSignal("KainUI#2026");
      const [confirmPass, setConfirmPass] = createSignal("12345");

      return (
        <div class="w-full max-w-sm space-y-4">
          <InputPassword
            label="Password"
            isRequired
            startContent={<Lock />}
            placeholder="Enter your password"
          />

          <InputPassword
            label="Create New Password (With Strength Meter)"
            isRequired
            showStrength
            startContent={<Lock />}
            value={newPassword()}
            onInput={(e) => setNewPassword(e.currentTarget.value)}
            placeholder="Use uppercase, numbers & symbols"
          />

          <InputPassword
            label="Confirm Password (Invalid)"
            isRequired
            startContent={<Lock />}
            value={confirmPass()}
            onInput={(e) => setConfirmPass(e.currentTarget.value)}
            isInvalid={confirmPass() !== newPassword()}
            errorMessage="Passwords do not match."
          />
        </div>
      );
    },
    code: `import { createSignal } from "solid-js";
import { InputPassword } from "@kain";
import { Lock } from "lucide-solid";

export function InputPasswordDemo() {
  const [password, setPassword] = createSignal("");

  return (
    <div class="w-full max-w-sm space-y-4">
      <InputPassword
        label="Password"
        isRequired
        startContent={<Lock />}
        showStrength
        value={password()}
        onInput={(e) => setPassword(e.currentTarget.value)}
        placeholder="Enter a strong password"
      />
    </div>
  );
}`,
  },
  {
    id: "checkbox",
    name: "Checkbox",
    category: "Form",
    description:
      "Accessible Checkbox and CheckboxGroup powered by @kobalte/core/checkbox with semantic colors, sizes, radius, indeterminate state, line-through, validation, and classNames.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { Checkbox, CheckboxGroup } from "@kain";',
    preview: () => {
      const allPermissions = ["read", "write", "deploy"];
      const [permissions, setPermissions] = createSignal<string[]>([
        "read",
        "write",
      ]);
      const [channels, setChannels] = createSignal<string[]>([]);
      const [todoDone, setTodoDone] = createSignal(true);

      const allSelected = () => permissions().length === allPermissions.length;
      const isIndeterminate = () =>
        permissions().length > 0 && permissions().length < allPermissions.length;

      function toggleAll(checked: boolean) {
        setPermissions(checked ? [...allPermissions] : []);
      }

      return (
        <div class="w-full max-w-md space-y-6">
          {/* Colors */}
          <div class="space-y-2">
            <p class="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Colors
            </p>
            <div class="flex flex-wrap items-center gap-4">
              <Checkbox defaultChecked color="primary" label="Primary" />
              <Checkbox defaultChecked color="secondary" label="Secondary" />
              <Checkbox defaultChecked color="success" label="Success" />
              <Checkbox defaultChecked color="warning" label="Warning" />
              <Checkbox defaultChecked color="info" label="Info" />
              <Checkbox defaultChecked color="danger" label="Danger" />
            </div>
          </div>

          {/* Indeterminate + CheckboxGroup */}
          <div class="space-y-3 border-t border-border/70 pt-5">
            <Checkbox
              label="Select All Permissions"
              checked={allSelected()}
              indeterminate={isIndeterminate()}
              onChange={toggleAll}
            />
            <div class="pl-6">
              <CheckboxGroup
                value={permissions()}
                onChange={setPermissions}
                orientation="horizontal"
              >
                <Checkbox value="read" label="Read" />
                <Checkbox value="write" label="Write" />
                <Checkbox value="deploy" label="Deploy" />
              </CheckboxGroup>
            </div>
            <p class="font-mono text-xs text-muted-foreground">
              Selected: [{permissions().join(", ") || "none"}]
            </p>
          </div>

          {/* Line-through */}
          <div class="border-t border-border/70 pt-5">
            <Checkbox
              label="Ship Kain UI v0.1.0 documentation"
              lineThrough
              color="success"
              checked={todoDone()}
              onChange={setTodoDone}
            />
          </div>

          {/* CheckboxGroup Validation */}
          <div class="border-t border-border/70 pt-5">
            <CheckboxGroup
              label="Notification Channels (Invalid if empty)"
              isRequired
              value={channels()}
              onChange={setChannels}
              isInvalid={channels().length === 0}
              errorMessage="Select at least one notification channel."
              options={[
                { value: "email", label: "Email", description: "Daily digest" },
                { value: "slack", label: "Slack", description: "Instant alerts" },
              ]}
            />
          </div>
        </div>
      );
    },
    code: `import { createSignal } from "solid-js";
import { Checkbox, CheckboxGroup } from "@kain";

export function CheckboxDemo() {
  const [selected, setSelected] = createSignal<string[]>(["read"]);

  return (
    <div class="space-y-4">
      <Checkbox
        label="Accept terms and conditions"
        isRequired
        color="primary"
      />

      <CheckboxGroup
        label="Permissions"
        orientation="horizontal"
        value={selected()}
        onChange={setSelected}
      >
        <Checkbox value="read" label="Read" />
        <Checkbox value="write" label="Write" />
        <Checkbox value="deploy" label="Deploy" />
      </CheckboxGroup>
    </div>
  );
}`,
  },
  {
    id: "radio",
    name: "Radio",
    category: "Form",
    description:
      "Accessible Radio and RadioGroup powered by @kobalte/core/radio-group with semantic colors, sizes, horizontal/vertical orientation, descriptions, options shorthand, and validation.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { Radio, RadioGroup } from "@kain";',
    preview: () => {
      const [plan, setPlan] = createSignal("pro");
      const [colorDemo, setColorDemo] = createSignal("primary");
      const [payment, setPayment] = createSignal("");

      return (
        <div class="w-full max-w-md space-y-6">
          {/* Vertical with descriptions */}
          <RadioGroup
            label="Select Billing Plan"
            isRequired
            value={plan()}
            onChange={setPlan}
          >
            <Radio
              value="free"
              label="Free"
              description="Up to 3 personal projects and community support."
            />
            <Radio
              value="pro"
              label="Pro"
              description="Unlimited projects, custom themes, and priority support."
            />
            <Radio
              value="enterprise"
              label="Enterprise"
              description="Dedicated SLA and custom security controls."
              disabled
            />
          </RadioGroup>

          {/* Horizontal Colors */}
          <div class="border-t border-border/70 pt-5">
            <RadioGroup
              label="Colors (Horizontal)"
              orientation="horizontal"
              value={colorDemo()}
              onChange={setColorDemo}
            >
              <Radio value="primary" color="primary" label="Primary" />
              <Radio value="secondary" color="secondary" label="Secondary" />
              <Radio value="success" color="success" label="Success" />
              <Radio value="warning" color="warning" label="Warning" />
              <Radio value="info" color="info" label="Info" />
              <Radio value="danger" color="danger" label="Danger" />
            </RadioGroup>
          </div>

          {/* Validation Invalid */}
          <div class="border-t border-border/70 pt-5">
            <RadioGroup
              label="Payment Method (Invalid if empty)"
              isRequired
              orientation="horizontal"
              value={payment()}
              onChange={setPayment}
              isInvalid={!payment()}
              errorMessage="Please choose a payment method."
              options={[
                { value: "qris", label: "QRIS" },
                { value: "va", label: "Virtual Account" },
                { value: "card", label: "Credit Card" },
              ]}
            />
          </div>
        </div>
      );
    },
    code: `import { createSignal } from "solid-js";
import { Radio, RadioGroup } from "@kain";

export function RadioDemo() {
  const [plan, setPlan] = createSignal("pro");

  return (
    <RadioGroup
      label="Select Plan"
      isRequired
      value={plan()}
      onChange={setPlan}
    >
      <Radio value="free" label="Free" description="For personal projects" />
      <Radio value="pro" label="Pro" description="For growing teams" />
    </RadioGroup>
  );
}`,
  },
  {
    id: "input-mask",
    name: "Input Mask",
    category: "Form",
    description:
      "Pattern-masked text input (e.g. 000.00-000.00, NPWP, phone, date) supporting digit (0/9), letter (A/a), and alphanumeric (*) tokens with clean backspace, paste, and validation.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { InputMask } from "@kain";',
    preview: () => {
      const [code, setCode] = createSignal("123.45-678.90");
      const [unmaskedCode, setUnmaskedCode] = createSignal("1234567890");
      const [npwp, setNpwp] = createSignal("");
      const [phone, setPhone] = createSignal("812-3456-7890");

      return (
        <div class="w-full max-w-sm space-y-4">
          <div class="space-y-1.5">
            <InputMask
              label="Custom Pattern (000.00-000.00)"
              isRequired
              mask="000.00-000.00"
              value={code()}
              onChange={(masked, unmasked) => {
                setCode(masked);
                setUnmaskedCode(unmasked);
              }}
            />
            <div class="flex items-center justify-between font-mono text-xs text-muted-foreground">
              <span>
                Masked: <strong class="text-foreground">{code() || "—"}</strong>
              </span>
              <span>
                Raw: <strong class="text-[hsl(var(--primary))]">{unmaskedCode() || "—"}</strong>
              </span>
            </div>
          </div>

          <InputMask
            label="NPWP (00.000.000.0-000.000)"
            mask="00.000.000.0-000.000"
            value={npwp()}
            onChange={(masked) => setNpwp(masked)}
            onComplete={(masked) =>
              notify.success("NPWP Lengkap!", masked)
            }
          />

          <InputMask
            label="Nomor Telepon"
            mask="000-0000-0000"
            startContent={<span class="text-xs font-medium">+62</span>}
            value={phone()}
            onChange={(masked) => setPhone(masked)}
          />
        </div>
      );
    },
    code: `import { createSignal } from "solid-js";
import { InputMask } from "@kain";

export function InputMaskDemo() {
  const [masked, setMasked] = createSignal("");
  const [raw, setRaw] = createSignal("");

  return (
    <div class="w-full max-w-sm space-y-4">
      <InputMask
        label="Kode Dokumen"
        isRequired
        mask="000.00-000.00"
        value={masked()}
        onChange={(nextMasked, nextRaw) => {
          setMasked(nextMasked);
          setRaw(nextRaw);
        }}
      />

      <InputMask
        label="NPWP"
        mask="00.000.000.0-000.000"
      />
    </div>
  );
}`,
  },
  {
    id: "file-upload",
    name: "File Upload",
    category: "Form",
    description:
      "Drag-and-drop file & image upload dropzone supporting max count, maxSize validation, accept filters, in-dropzone previews (image thumbnails or file badges), and classNames.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: 'import { FileUpload } from "@kain";',
    preview: () => {
      const sampleTxtBlob = new Blob(
        [
          "Kain UI — FileUpload Edit Mode\n\nThis file was loaded directly from a Blob instance!",
        ],
        { type: "text/plain" },
      );
      const [gallery, setGallery] = createSignal<FileUploadItem[]>([
        {
          url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
          name: "existing-cover.jpg",
          size: 184320,
          type: "image/jpeg",
        },
        sampleTxtBlob,
      ]);
      const [cover, setCover] = createSignal<FileUploadItem[]>([]);
      const [isPreview, setIsPreview] = createSignal(true);
      const [isShowOnly, setIsShowOnly] = createSignal(false);

      return (
        <div class="w-full max-w-lg space-y-6">
          <div class="flex flex-wrap items-center gap-5">
            <Switch
              size="sm"
              label="isPreview"
              checked={isPreview()}
              onChange={setIsPreview}
            />
            <Switch
              size="sm"
              label="isShowOnly"
              checked={isShowOnly()}
              onChange={setIsShowOnly}
            />
          </div>

          <FileUpload
            label="Upload Any Files"
            isRequired
            max={6}
            maxSize={10 * 1024 * 1024}
            isPreview={isPreview()}
            isShowOnly={isShowOnly()}
            value={gallery()}
            onChange={setGallery}
            onReject={(rejections) => {
              const first = rejections[0];
              if (first) notify.error("Upload Rejected", first.message);
            }}
            description={`All file types (PDF, Word, Excel, PPT, TXT, Images, etc.) · ${gallery().length}/6 uploaded`}
          />

          <div class="border-t border-border/70 pt-5">
            <FileUpload
              label="Document or Cover (Single · Invalid if empty)"
              isRequired
              max={1}
              maxSize={5 * 1024 * 1024}
              value={cover()}
              onChange={setCover}
              isInvalid={cover().length === 0}
              errorMessage="Please upload a file."
            />
          </div>

          <div class="space-y-2 border-t border-border/70 pt-5">
            <p class="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Built-in File Type Icons
            </p>
            <div class="flex flex-wrap items-center gap-4">
              <div class="flex flex-col items-center gap-1">
                <FileTypeIcon kind="pdf" />
                <span class="text-[11px] text-muted-foreground">PDF</span>
              </div>
              <div class="flex flex-col items-center gap-1">
                <FileTypeIcon kind="word" />
                <span class="text-[11px] text-muted-foreground">Word</span>
              </div>
              <div class="flex flex-col items-center gap-1">
                <FileTypeIcon kind="excel" />
                <span class="text-[11px] text-muted-foreground">Excel</span>
              </div>
              <div class="flex flex-col items-center gap-1">
                <FileTypeIcon kind="powerpoint" />
                <span class="text-[11px] text-muted-foreground">PowerPoint</span>
              </div>
              <div class="flex flex-col items-center gap-1">
                <FileTypeIcon kind="txt" />
                <span class="text-[11px] text-muted-foreground">TXT</span>
              </div>
              <div class="flex flex-col items-center gap-1">
                <FileTypeIcon kind="other" filename="archive.zip" />
                <span class="text-[11px] text-muted-foreground">Other</span>
              </div>
            </div>
          </div>
        </div>
      );
    },
    code: `import { createSignal } from "solid-js";
import { FileUpload, notify, type FileUploadItem } from "@kain";

export function FileUploadDemo() {
  // Mendukung File, Blob, string URL, dan { url, name, size, type } untuk form edit
  const [files, setFiles] = createSignal<FileUploadItem[]>([
    "https://example.com/existing-photo.jpg",
    { url: "https://example.com/invoice.pdf", name: "invoice.pdf", size: 245000 },
    new Blob(["Hello from Blob!"], { type: "text/plain" }),
  ]);

  return (
    <FileUpload
      label="Attachments"
      isRequired
      isPreview
      max={6}
      maxSize={10 * 1024 * 1024}
      value={files()}
      onChange={setFiles}
      onReject={(rejections) => {
        const first = rejections[0];
        if (first) notify.error("Upload Rejected", first.message);
      }}
    />
  );
}`,
  },
  {
    id: "list",
    name: "List",
    category: "Layout",
    description:
      "Composable List, ListItem, ListSection, and ListSeparator supporting variants (bordered, flat, shadow), dividers, single or multiple selection, start/end content, descriptions, shortcuts, links, and semantic colors.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: `import { List, ListItem, ListSection, ListSeparator } from "@kain";`,
    preview: () => {
      const [variant, setVariant] = createSignal<ListVariant>("bordered");
      const [selectionMode, setSelectionMode] =
        createSignal<ListSelectionMode>("single");
      const [divided, setDivided] = createSignal(false);
      const [selectedKeys, setSelectedKeys] = createSignal<string[]>(["profile"]);

      return (
        <div class="w-full max-w-2xl space-y-6">
          {/* Interactive Controls */}
          <div class="flex flex-wrap items-center gap-3">
            <div class="flex items-center gap-1.5">
              <span class="text-xs font-medium text-muted-foreground">
                Variant:
              </span>
              {(["bordered", "flat", "shadow"] as const).map((v) => (
                <Button
                  size="sm"
                  variant={variant() === v ? "solid" : "outline"}
                  color={variant() === v ? "primary" : "secondary"}
                  onClick={() => setVariant(v)}
                >
                  {v}
                </Button>
              ))}
            </div>

            <div class="flex items-center gap-1.5">
              <span class="text-xs font-medium text-muted-foreground">
                Selection:
              </span>
              {(["none", "single", "multiple"] as const).map((m) => (
                <Button
                  size="sm"
                  variant={selectionMode() === m ? "solid" : "outline"}
                  color={selectionMode() === m ? "primary" : "secondary"}
                  onClick={() => {
                    setSelectionMode(m);
                    if (m === "single" && selectedKeys().length > 1) {
                      setSelectedKeys([selectedKeys()[0]!]);
                    }
                  }}
                >
                  {m}
                </Button>
              ))}
            </div>

            <Switch
              size="sm"
              checked={divided()}
              onChange={setDivided}
              label="Divided"
            />
          </div>

          <div class="grid gap-5 md:grid-cols-2">
            {/* Sectioned & Selectable List */}
            <div class="space-y-2">
              <p class="text-xs font-medium text-muted-foreground">
                Sectioned &amp; Selectable List
              </p>
              <List
                variant={variant()}
                divided={divided()}
                selectionMode={selectionMode()}
                selectedKeys={selectedKeys()}
                onSelectionChange={setSelectedKeys}
              >
                <ListSection title="Workspace">
                  <ListItem
                    keyValue="profile"
                    title="Profile"
                    description="Manage your public identity"
                    startContent={<User class="size-4" />}
                    shortcut="⌘P"
                    onClick={() => {
                      if (selectionMode() === "none") {
                        notify.info("Profile", "Opened profile settings");
                      }
                    }}
                  />
                  <ListItem
                    keyValue="notifications"
                    title="Notifications"
                    description="Configure email & push alerts"
                    startContent={<Bell class="size-4" />}
                    endContent={
                      <Badge color="primary" variant="flat" size="sm">
                        3 new
                      </Badge>
                    }
                    onClick={() => {
                      if (selectionMode() === "none") {
                        notify.info("Notifications", "3 unread alerts");
                      }
                    }}
                  />
                  <ListItem
                    keyValue="security"
                    title="Security & Access"
                    description="2FA, sessions, and API tokens"
                    startContent={<Lock class="size-4" />}
                    shortcut="⌘S"
                  />
                </ListSection>

                <ListSeparator />

                <ListSection title="Danger Zone">
                  <ListItem
                    keyValue="delete"
                    color="danger"
                    title="Delete workspace"
                    description="Permanently remove all data"
                    startContent={<Trash2 class="size-4" />}
                    onClick={() => {
                      if (selectionMode() === "none") {
                        notify.error("Delete", "Triggered danger action");
                      }
                    }}
                  />
                </ListSection>
              </List>

              <p class="text-xs text-muted-foreground">
                Selected:{" "}
                <span class="font-mono text-foreground">
                  {selectionMode() === "none"
                    ? "(selectionMode: none)"
                    : selectedKeys().length > 0
                      ? selectedKeys().join(", ")
                      : "none"}
                </span>
              </p>
            </div>

            {/* Divided Navigation / Settings List */}
            <div class="space-y-2">
              <p class="text-xs font-medium text-muted-foreground">
                Action List (Divided)
              </p>
              <List variant="bordered" divided>
                <ListItem
                  title="General Settings"
                  description="Workspace name, language, timezone"
                  startContent={<Settings class="size-4 text-muted-foreground" />}
                  endContent={
                    <ChevronRight class="size-4 text-muted-foreground" />
                  }
                  onClick={() =>
                    notify.info("Settings", "Opened General Settings")
                  }
                />
                <ListItem
                  title="Custom Domain"
                  description="kain.design · Active SSL"
                  startContent={<Globe class="size-4 text-emerald-500" />}
                  endContent={
                    <Badge color="success" variant="flat" size="sm">
                      Verified
                    </Badge>
                  }
                  onClick={() =>
                    notify.success("Domain", "SSL certificate is healthy")
                  }
                />
                <ListItem
                  title="Email Templates"
                  description="Transactional & marketing layouts"
                  startContent={<Mail class="size-4 text-sky-500" />}
                  endContent={
                    <ChevronRight class="size-4 text-muted-foreground" />
                  }
                  onClick={() =>
                    notify.info("Email", "Opened Email Templates")
                  }
                />
                <ListItem
                  title="Billing & Plan"
                  description="Enterprise plan (locked by admin)"
                  startContent={<Sparkles class="size-4 text-amber-500" />}
                  disabled
                />
              </List>
            </div>
          </div>
        </div>
      );
    },
    code: `import { createSignal } from "solid-js";
import { Badge, List, ListItem, ListSection, ListSeparator } from "@kain";
import { Bell, Lock, Trash2, User } from "lucide-solid";

export function ListDemo() {
  const [selected, setSelected] = createSignal<string[]>(["profile"]);

  return (
    <List
      variant="bordered"
      selectionMode="single"
      selectedKeys={selected()}
      onSelectionChange={setSelected}
    >
      <ListSection title="Workspace">
        <ListItem
          keyValue="profile"
          title="Profile"
          description="Manage your public identity"
          startContent={<User class="size-4" />}
          shortcut="⌘P"
        />
        <ListItem
          keyValue="notifications"
          title="Notifications"
          description="Configure email & push alerts"
          startContent={<Bell class="size-4" />}
          endContent={<Badge color="primary" variant="flat" size="sm">3 new</Badge>}
        />
        <ListItem
          keyValue="security"
          title="Security & Access"
          description="2FA, sessions, and API tokens"
          startContent={<Lock class="size-4" />}
          shortcut="⌘S"
        />
      </ListSection>

      <ListSeparator />

      <ListSection title="Danger Zone">
        <ListItem
          keyValue="delete"
          color="danger"
          title="Delete workspace"
          description="Permanently remove all data"
          startContent={<Trash2 class="size-4" />}
        />
      </ListSection>
    </List>
  );
}`,
  },
  {
    id: "avatar",
    name: "Avatar",
    category: "Layout",
    description:
      "User Avatar and overlapping AvatarGroup with graceful image fallback, auto-generated initials, custom fallback icon, sizes, radius, semantic colors, bordered ring, and status indicators.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: `import { Avatar, AvatarGroup } from "@kain";`,
    preview: () => {
      const [radius, setRadius] = createSignal<AvatarRadius>("full");
      const [isBordered, setIsBordered] = createSignal(true);
      const [isGrid, setIsGrid] = createSignal(false);
      const [editedFileName, setEditedFileName] = createSignal<string | null>(
        null,
      );

      const sampleSvg = (bg: string, fg: string, emoji: string) =>
        `data:image/svg+xml;utf8,${encodeURIComponent(
          `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="${bg}"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-size="36" fill="${fg}">${emoji}</text></svg>`,
        )}`;

      return (
        <div class="w-full max-w-2xl space-y-6">
          {/* Interactive Controls */}
          <div class="flex flex-wrap items-center gap-3">
            <div class="flex items-center gap-1.5">
              <span class="text-xs font-medium text-muted-foreground">
                Radius:
              </span>
              {(["none", "sm", "md", "lg", "full"] as const).map((r) => (
                <Button
                  size="sm"
                  variant={radius() === r ? "solid" : "outline"}
                  color={radius() === r ? "primary" : "secondary"}
                  onClick={() => setRadius(r)}
                >
                  {r}
                </Button>
              ))}
            </div>

            <Switch
              size="sm"
              checked={isBordered()}
              onChange={setIsBordered}
              label="Bordered"
            />
          </div>

          {/* Sizes */}
          <div class="space-y-2">
            <p class="text-xs font-medium text-muted-foreground">
              Sizes (xs, sm, md, lg, xl)
            </p>
            <div class="flex flex-wrap items-end gap-4">
              <Avatar
                size="xs"
                name="Ayu Lestari"
                color="primary"
                radius={radius()}
                isBordered={isBordered()}
              />
              <Avatar
                size="sm"
                name="Budi Santoso"
                color="info"
                radius={radius()}
                isBordered={isBordered()}
              />
              <Avatar
                size="md"
                src={sampleSvg("#DBEAFE", "#1D4ED8", "👩🏻‍💻")}
                name="Citra Dewi"
                color="primary"
                radius={radius()}
                isBordered={isBordered()}
              />
              <Avatar
                size="lg"
                src={sampleSvg("#D1FAE5", "#047857", "👨🏽‍🎨")}
                name="Dimas Pratama"
                color="success"
                radius={radius()}
                isBordered={isBordered()}
              />
              <Avatar
                size="xl"
                src={sampleSvg("#FEF3C7", "#B45309", "🦊")}
                name="Eka Putra"
                color="warning"
                radius={radius()}
                isBordered={isBordered()}
              />
            </div>
          </div>

          {/* Semantic Colors & Fallbacks */}
          <div class="space-y-2">
            <p class="text-xs font-medium text-muted-foreground">
              Colors, Initials &amp; Fallbacks (including broken image fallback)
            </p>
            <div class="flex flex-wrap items-center gap-3">
              <Avatar name="Default User" color="default" radius={radius()} isBordered={isBordered()} />
              <Avatar name="Primary User" color="primary" radius={radius()} isBordered={isBordered()} />
              <Avatar name="Secondary User" color="secondary" radius={radius()} isBordered={isBordered()} />
              <Avatar name="Success User" color="success" radius={radius()} isBordered={isBordered()} />
              <Avatar name="Warning User" color="warning" radius={radius()} isBordered={isBordered()} />
              <Avatar name="Info User" color="info" radius={radius()} isBordered={isBordered()} />
              <Avatar name="Danger User" color="danger" radius={radius()} isBordered={isBordered()} />
              <Avatar
                src="https://invalid.example.invalid/404.png"
                name="Rina Wijaya"
                color="primary"
                radius={radius()}
                isBordered={isBordered()}
              />
              <Avatar radius={radius()} isBordered={isBordered()} />
            </div>
          </div>

          {/* Status Indicators */}
          <div class="space-y-2">
            <p class="text-xs font-medium text-muted-foreground">
              Status Indicators (online, away, busy, offline)
            </p>
            <div class="flex flex-wrap items-center gap-4">
              <Avatar name="Online" color="primary" status="online" radius={radius()} />
              <Avatar name="Away" color="warning" status="away" radius={radius()} />
              <Avatar name="Busy" color="danger" status="busy" radius={radius()} />
              <Avatar name="Offline" color="default" status="offline" radius={radius()} />
              <Avatar name="Disabled" color="secondary" isDisabled radius={radius()} />
            </div>
          </div>

          {/* Editable Avatar */}
          <div class="space-y-2.5">
            <p class="text-xs font-medium text-muted-foreground">
              Editable Avatar (<code class="font-mono">isEdit</code> — klik ikon edit untuk upload gambar)
            </p>
            <div class="flex flex-wrap items-center gap-5">
              <Avatar
                size="xl"
                name="Ayu Lestari"
                color="primary"
                radius={radius()}
                isBordered={isBordered()}
                isEdit
                onEdit={(file) => {
                  setEditedFileName(file.name);
                  notify.success("Avatar Updated", `Selected ${file.name}`);
                }}
              />
              <Avatar
                size="lg"
                src={sampleSvg("#DBEAFE", "#1D4ED8", "👩🏻‍💻")}
                name="Citra Dewi"
                color="info"
                radius={radius()}
                status="online"
                isEdit
                onEdit={(file) => {
                  setEditedFileName(file.name);
                  notify.success("Avatar Updated", `Selected ${file.name}`);
                }}
              />
              <Avatar
                size="md"
                name="Budi Santoso"
                color="success"
                radius={radius()}
                isEdit
                onEdit={(file) => {
                  setEditedFileName(file.name);
                  notify.success("Avatar Updated", `Selected ${file.name}`);
                }}
              />
              <span class="text-xs text-muted-foreground">
                {editedFileName()
                  ? `Uploaded: ${editedFileName()}`
                  : "Belum ada gambar baru diunggah"}
              </span>
            </div>
          </div>

          {/* Avatar Group */}
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <p class="text-xs font-medium text-muted-foreground">
                AvatarGroup (max=4)
              </p>
              <Switch
                size="sm"
                checked={isGrid()}
                onChange={setIsGrid}
                label="Grid layout"
              />
            </div>
            <AvatarGroup max={4} size="md" radius={radius()} isGrid={isGrid()}>
              <Avatar name="Ayu Lestari" color="primary" />
              <Avatar name="Budi Santoso" color="success" />
              <Avatar name="Citra Dewi" color="warning" />
              <Avatar name="Dimas Pratama" color="info" />
              <Avatar name="Eka Putra" color="danger" />
              <Avatar name="Fajar Nugroho" color="secondary" />
              <Avatar name="Gita Permata" color="primary" />
            </AvatarGroup>
          </div>
        </div>
      );
    },
    code: `import { Avatar, AvatarGroup } from "@kain";

export function AvatarDemo() {
  return (
    <div class="space-y-4">
      <div class="flex items-center gap-3">
        <Avatar
          src="https://i.pravatar.cc/150?u=kain-1"
          name="Ayu Lestari"
          color="primary"
          isBordered
          status="online"
          isEdit
          onEdit={(file, previewUrl) => {
            console.log("Selected avatar:", file.name, previewUrl);
          }}
        />
        <Avatar name="Budi Santoso" color="success" status="away" />
        <Avatar name="Citra Dewi" color="danger" status="busy" />
        <Avatar />
      </div>

      <AvatarGroup max={3} size="md">
        <Avatar name="Ayu Lestari" color="primary" />
        <Avatar name="Budi Santoso" color="success" />
        <Avatar name="Citra Dewi" color="warning" />
        <Avatar name="Dimas Pratama" color="info" />
        <Avatar name="Eka Putra" color="danger" />
      </AvatarGroup>
    </div>
  );
}`,
  },
  {
    id: "sidebar",
    name: "Sidebar",
    category: "Navigation",
    description:
      "Collapsible application Sidebar supporting data-driven header, items (with recursive nested children), and footer props as well as composable subcomponents.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: `import { Sidebar, SidebarProvider, SidebarTrigger, useSidebar, type SidebarItemConfig } from "@kain";`,
    preview: () => {
      const [variant, setVariant] = createSignal<SidebarVariant>("default");

      const sidebarItems: SidebarItemConfig[] = [
        {
          group: "Overview",
          items: [
            {
              key: "dashboard",
              label: "Dashboard",
              icon: <Home />,
            },
            {
              key: "analytics",
              label: "Analytics",
              icon: <BarChart3 />,
              badge: (
                <Badge color="primary" variant="flat" size="sm">
                  Live
                </Badge>
              ),
            },
            {
              key: "inbox",
              label: "Inbox",
              icon: <Mail />,
              badge: (
                <Badge color="danger" variant="flat" size="sm">
                  4
                </Badge>
              ),
            },
          ],
        },
        {
          group: "Management",
          items: [
            {
              key: "projects",
              label: "Projects",
              icon: <FolderKanban />,
              defaultOpen: true,
              children: [
                { key: "proj-web", label: "Web Platform" },
                {
                  key: "proj-mobile",
                  label: "Mobile App",
                  children: [
                    { key: "proj-ios", label: "iOS Client" },
                    { key: "proj-android", label: "Android Client" },
                  ],
                },
                { key: "proj-design", label: "Design System" },
              ],
            },
            {
              key: "team",
              label: "Team Members",
              icon: <Users />,
            },
            {
              key: "settings",
              label: "Settings",
              icon: <Settings />,
            },
          ],
        },
        { type: "separator" },
        {
          key: "logout",
          label: "Sign Out",
          icon: <LogOut />,
          color: "danger",
          onClick: () => notify.info("Sign Out", "Clicked Sign Out item"),
        },
      ];

      // Simulasi komponen terpisah (mis. Navbar.tsx) yang mengontrol Sidebar lewat useSidebar()
      function ExternalTopBar() {
        const { collapsed, toggle, expand, collapse, activeKey } = useSidebar();
        return (
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-4 py-2.5">
            <div class="flex items-center gap-2">
              <SidebarTrigger />
              <span class="text-xs font-medium capitalize text-foreground">
                {(activeKey() ?? "dashboard").replace("-", " / ")}
              </span>
            </div>
            <div class="flex items-center gap-1.5">
              <Button size="sm" variant="outline" onClick={toggle}>
                {collapsed() ? "Expand" : "Collapse"}
              </Button>
              <Button
                size="sm"
                variant="flat"
                color="primary"
                onClick={collapsed() ? expand : collapse}
              >
                useSidebar()
              </Button>
            </div>
          </div>
        );
      }

      function ExternalContentPanel() {
        const { collapsed, activeKey } = useSidebar();
        return (
          <div class="flex flex-1 flex-col justify-between p-5">
            <div class="space-y-2">
              <Badge color="primary" variant="flat" size="sm">
                Active Route
              </Badge>
              <h4 class="text-lg font-semibold capitalize text-foreground">
                {(activeKey() ?? "dashboard").replace("-", " / ")}
              </h4>
              <p class="max-w-md text-xs leading-relaxed text-muted-foreground">
                Gunakan <code class="font-mono">useSidebar()</code> dari file
                mana saja (misalnya <code class="font-mono">Navbar.tsx</code>)
                untuk mengontrol collapse/expand tanpa prop drilling. Bisa
                langsung dipakai global maupun di-scope dengan{" "}
                <code class="font-mono">&lt;SidebarProvider&gt;</code>.
              </p>
            </div>
            <div class="rounded-md border border-dashed border-border/80 bg-muted/30 p-3 text-xs text-muted-foreground">
              Sidebar state:{" "}
              <span class="font-mono text-foreground">
                {collapsed() ? "collapsed (64px)" : "expanded (256px)"}
              </span>{" "}
              · variant:{" "}
              <span class="font-mono text-foreground">{variant()}</span>
            </div>
          </div>
        );
      }

      return (
        <SidebarProvider defaultActiveKey="dashboard">
          <div class="w-full space-y-4">
            {/* Interactive Controls */}
            <div class="flex flex-wrap items-center gap-3">
              <div class="flex items-center gap-1.5">
                <span class="text-xs font-medium text-muted-foreground">
                  Variant:
                </span>
                {(["default", "floating", "inset"] as const).map((v) => (
                  <Button
                    size="sm"
                    variant={variant() === v ? "solid" : "outline"}
                    color={variant() === v ? "primary" : "secondary"}
                    onClick={() => setVariant(v)}
                  >
                    {v}
                  </Button>
                ))}
              </div>
            </div>

            {/* Mini App Shell Preview */}
            <div class="flex h-[480px] w-full overflow-hidden rounded-lg border border-border/80 bg-background/60 p-2">
              <Sidebar
                variant={variant()}
                header={({ collapsed: isCollapsed }) => (
                  <>
                    <div
                      class={cn(
                        "flex items-center overflow-hidden transition-[opacity,max-width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isCollapsed()
                          ? "pointer-events-none max-w-0 opacity-0"
                          : "max-w-[180px] gap-2 opacity-100",
                      )}
                    >
                      <span class="flex size-7 shrink-0 items-center justify-center rounded-md bg-[hsl(var(--primary))] text-xs font-bold text-[hsl(var(--primary-foreground))]">
                        K
                      </span>
                      <div class="min-w-0 whitespace-nowrap">
                        <p class="truncate text-sm font-semibold leading-tight">
                          Kain Workspace
                        </p>
                        <p class="truncate text-[11px] text-muted-foreground">
                          Enterprise
                        </p>
                      </div>
                    </div>
                    <SidebarTrigger class="shrink-0" />
                  </>
                )}
                items={sidebarItems}
                footer={({ collapsed: isCollapsed }) => (
                  <div class="flex items-center overflow-hidden">
                    <Avatar
                      size="sm"
                      name="Ayu Lestari"
                      color="primary"
                      status="online"
                      class="shrink-0"
                    />
                    <div
                      class={cn(
                        "min-w-0 overflow-hidden whitespace-nowrap transition-[opacity,max-width,margin] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isCollapsed()
                          ? "pointer-events-none ml-0 max-w-0 opacity-0"
                          : "ml-2.5 max-w-[160px] flex-1 opacity-100",
                      )}
                    >
                      <p class="truncate text-xs font-medium text-foreground">
                        Ayu Lestari
                      </p>
                      <p class="truncate text-[11px] text-muted-foreground">
                        ayu@kain.design
                      </p>
                    </div>
                  </div>
                )}
              />

              {/* Main Content Area controlled from separate components via useSidebar() */}
              <div class="flex flex-1 flex-col overflow-hidden">
                <ExternalTopBar />
                <ExternalContentPanel />
              </div>
            </div>
          </div>
        </SidebarProvider>
      );
    },
    code: `// Navbar.tsx (file terpisah — bisa langsung panggil useSidebar())
import { Button, SidebarTrigger, useSidebar } from "@kain";

export function Navbar() {
  const { collapsed, toggle } = useSidebar();
  return (
    <header class="flex items-center justify-between border-b px-4 py-2">
      <SidebarTrigger />
      <Button size="sm" variant="outline" onClick={toggle}>
        {collapsed() ? "Expand Sidebar" : "Collapse Sidebar"}
      </Button>
    </header>
  );
}

// Layout.tsx
import {
  Avatar,
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  type SidebarItemConfig,
} from "@kain";
import { FolderKanban, Home, Settings } from "lucide-solid";
import { Navbar } from "./Navbar";

const items: SidebarItemConfig[] = [
  {
    group: "Overview",
    items: [
      { key: "dashboard", label: "Dashboard", icon: <Home /> },
      {
        key: "projects",
        label: "Projects",
        icon: <FolderKanban />,
        defaultOpen: true,
        children: [
          { key: "web", label: "Web Platform" },
          {
            key: "mobile",
            label: "Mobile App",
            children: [
              { key: "ios", label: "iOS Client" },
              { key: "android", label: "Android Client" },
            ],
          },
        ],
      },
      { key: "settings", label: "Settings", icon: <Settings /> },
    ],
  },
];

export function AppLayout() {
  return (
    // Optional: bungkus dengan <SidebarProvider> untuk scoped state,
    // atau tanpa provider agar otomatis memakai global useSidebar() store.
    <SidebarProvider defaultActiveKey="dashboard">
      <div class="flex h-screen">
        <Sidebar
          header={({ collapsed }) => (
            <>
              {!collapsed() && <span class="font-semibold">Kain UI</span>}
              <SidebarTrigger />
            </>
          )}
          items={items}
          footer={({ collapsed }) => (
            <div class="flex items-center gap-2.5">
              <Avatar size="sm" name="Ayu Lestari" color="primary" status="online" />
              {!collapsed() && <span class="text-xs font-medium">Ayu Lestari</span>}
            </div>
          )}
        />
        <main class="flex-1">
          <Navbar />
        </main>
      </div>
    </SidebarProvider>
  );
}`,
  },
  {
    id: "navbar",
    name: "Navbar",
    category: "Navigation",
    description:
      "Responsive top Navbar supporting data-driven brand/items/endContent props and composable subcomponents, with default/floating/transparent variants, frosted blur, active state, and smooth mobile menu drawer.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: `import { Navbar, type NavbarItemConfig } from "@kain";`,
    preview: () => {
      const [variant, setVariant] = createSignal<NavbarVariant>("default");
      const [isBordered, setIsBordered] = createSignal(true);
      const [menuOpen, setMenuOpen] = createSignal(false);
      const [activeKey, setActiveKey] = createSignal("overview");

      const navItems: NavbarItemConfig[] = [
        { key: "overview", label: "Overview", icon: <Home /> },
        {
          key: "analytics",
          label: "Analytics",
          icon: <BarChart3 />,
          badge: (
            <Badge color="primary" variant="flat" size="sm">
              New
            </Badge>
          ),
        },
        { key: "projects", label: "Projects", icon: <FolderKanban /> },
        { key: "team", label: "Team", icon: <Users /> },
      ];

      return (
        <div class="w-full space-y-4">
          {/* Interactive Controls */}
          <div class="flex flex-wrap items-center gap-3">
            <div class="flex items-center gap-1.5">
              <span class="text-xs font-medium text-muted-foreground">
                Variant:
              </span>
              {(["default", "floating", "transparent"] as const).map((v) => (
                <Button
                  size="sm"
                  variant={variant() === v ? "solid" : "outline"}
                  color={variant() === v ? "primary" : "secondary"}
                  onClick={() => setVariant(v)}
                >
                  {v}
                </Button>
              ))}
            </div>

            <Switch
              size="sm"
              checked={isBordered()}
              onChange={setIsBordered}
              label="Bordered"
            />

            <Button
              size="sm"
              variant="outline"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen() ? "Close Mobile Menu" : "Preview Mobile Menu"}
            </Button>
          </div>

          {/* Mini Scrollable Viewport Preview */}
          <div
            class={cn(
              "h-[300px] w-full overflow-y-auto rounded-lg border border-border/80 bg-background/60",
              variant() === "floating" && "p-3",
            )}
          >
            <Navbar
              variant={variant()}
              isBordered={isBordered()}
              isMenuOpen={menuOpen()}
              onMenuOpenChange={setMenuOpen}
              activeKey={activeKey()}
              onSelect={setActiveKey}
              brand={
                <div class="flex items-center gap-2">
                  <span class="flex size-7 items-center justify-center rounded-md bg-[hsl(var(--primary))] text-xs font-bold text-[hsl(var(--primary-foreground))]">
                    K
                  </span>
                  <span class="text-sm font-semibold tracking-tight">
                    Kain UI
                  </span>
                </div>
              }
              items={navItems}
              endContent={
                <div class="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      notify.info("Notifications", "No new notifications")
                    }
                  >
                    <Bell class="size-4" />
                  </Button>
                  <Avatar
                    size="sm"
                    name="Ayu Lestari"
                    color="primary"
                    status="online"
                  />
                </div>
              }
            />

            <div class="space-y-3 p-5">
              <Badge color="primary" variant="flat" size="sm">
                Active Tab: {activeKey()}
              </Badge>
              <p class="max-w-lg text-xs leading-relaxed text-muted-foreground">
                Scroll area ini untuk melihat efek{" "}
                <code class="font-mono">sticky</code> +{" "}
                <code class="font-mono">backdrop-blur</code> pada Navbar. Klik
                tombol <strong>Preview Mobile Menu</strong> untuk melihat drawer
                responsifnya.
              </p>
              <div class="grid grid-cols-2 gap-3 pt-2">
                <div class="h-24 rounded-md border border-border/60 bg-card/70 p-3 text-xs text-muted-foreground">
                  Card 1 — Scrollable content
                </div>
                <div class="h-24 rounded-md border border-border/60 bg-card/70 p-3 text-xs text-muted-foreground">
                  Card 2 — Sticky backdrop blur
                </div>
                <div class="h-24 rounded-md border border-border/60 bg-card/70 p-3 text-xs text-muted-foreground">
                  Card 3 — Active: {activeKey()}
                </div>
                <div class="h-24 rounded-md border border-border/60 bg-card/70 p-3 text-xs text-muted-foreground">
                  Card 4 — Variant: {variant()}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    },
    code: `import { createSignal } from "solid-js";
import { Avatar, Badge, Button, Navbar, type NavbarItemConfig } from "@kain";
import { BarChart3, Bell, FolderKanban, Home, Users } from "lucide-solid";

export function NavbarDemo() {
  const [activeKey, setActiveKey] = createSignal("overview");

  const items: NavbarItemConfig[] = [
    { key: "overview", label: "Overview", icon: <Home /> },
    {
      key: "analytics",
      label: "Analytics",
      icon: <BarChart3 />,
      badge: <Badge color="primary" variant="flat" size="sm">New</Badge>,
    },
    { key: "projects", label: "Projects", icon: <FolderKanban /> },
    { key: "team", label: "Team", icon: <Users /> },
  ];

  return (
    <Navbar
      variant="default"
      isBordered
      isBlurred
      activeKey={activeKey()}
      onSelect={setActiveKey}
      brand={<span class="font-semibold">Kain UI</span>}
      items={items}
      endContent={
        <div class="flex items-center gap-2">
          <Button size="sm" variant="ghost">
            <Bell class="size-4" />
          </Button>
          <Avatar size="sm" name="Ayu Lestari" color="primary" status="online" />
        </div>
      }
    />
  );
}`,
  },
  {
    id: "tooltip",
    name: "Tooltip",
    category: "Overlay",
    description:
      "Accessible hover & focus Tooltip powered by @kobalte/core/tooltip with 12 placements, semantic colors, sizes, radius, arrow indicator, custom open/close delays, and rich JSX content.",
    installCommand: "bun add @kain-ui/ui",
    importStatement: `import { Tooltip } from "@kain";`,
    preview: () => {
      const [showArrow, setShowArrow] = createSignal(true);
      const [size, setSize] = createSignal<TooltipSize>("md");

      return (
        <div class="w-full max-w-2xl space-y-6">
          {/* Controls */}
          <div class="flex flex-wrap items-center gap-3">
            <div class="flex items-center gap-1.5">
              <span class="text-xs font-medium text-muted-foreground">
                Size:
              </span>
              {(["sm", "md", "lg"] as const).map((s) => (
                <Button
                  size="sm"
                  variant={size() === s ? "solid" : "outline"}
                  color={size() === s ? "primary" : "secondary"}
                  onClick={() => setSize(s)}
                >
                  {s}
                </Button>
              ))}
            </div>

            <Switch
              size="sm"
              checked={showArrow()}
              onChange={setShowArrow}
              label="Show arrow"
            />
          </div>

          {/* Placements */}
          <div class="space-y-2">
            <p class="text-xs font-medium text-muted-foreground">Placements</p>
            <div class="flex flex-wrap items-center gap-2.5">
              {(["top", "bottom", "left", "right"] as const).map((p) => (
                <Tooltip
                  content={`Tooltip placed on ${p}`}
                  placement={p}
                  size={size()}
                  showArrow={showArrow()}
                >
                  <Button size="sm" variant="outline">
                    {p}
                  </Button>
                </Tooltip>
              ))}
            </div>
          </div>

          {/* Semantic Colors */}
          <div class="space-y-2">
            <p class="text-xs font-medium text-muted-foreground">
              Semantic Colors
            </p>
            <div class="flex flex-wrap items-center gap-2">
              {(
                [
                  "foreground",
                  "default",
                  "primary",
                  "secondary",
                  "success",
                  "warning",
                  "info",
                  "danger",
                ] as const
              ).map((c) => (
                <Tooltip
                  content={`Color: ${c}`}
                  color={c}
                  size={size()}
                  showArrow={showArrow()}
                >
                  <Button size="sm" variant="flat" color={c === "foreground" || c === "default" ? "secondary" : c}>
                    {c}
                  </Button>
                </Tooltip>
              ))}
            </div>
          </div>

          {/* Rich Content & Delay */}
          <div class="space-y-2">
            <p class="text-xs font-medium text-muted-foreground">
              Rich Content &amp; Custom Delay
            </p>
            <div class="flex flex-wrap items-center gap-3">
              <Tooltip
                color="default"
                showArrow={showArrow()}
                content={
                  <div class="space-y-0.5 py-0.5">
                    <p class="text-xs font-semibold text-foreground">
                      Keyboard Shortcut
                    </p>
                    <p class="text-[11px] text-muted-foreground">
                      Press <kbd class="rounded border border-border px-1 font-mono">⌘K</kbd> to open command palette
                    </p>
                  </div>
                }
              >
                <Button size="sm" variant="outline">
                  Hover for rich content
                </Button>
              </Tooltip>

              <Tooltip
                content="Instant tooltip (openDelay: 0ms)"
                openDelay={0}
                color="primary"
                showArrow={showArrow()}
              >
                <Button size="sm" variant="flat" color="primary">
                  Instant (0ms)
                </Button>
              </Tooltip>

              <Tooltip content="This won't show" isDisabled>
                <Button size="sm" variant="ghost">
                  Disabled tooltip
                </Button>
              </Tooltip>
            </div>
          </div>
        </div>
      );
    },
    code: `import { Button, Tooltip } from "@kain";

export function TooltipDemo() {
  return (
    <div class="flex flex-wrap items-center gap-3">
      <Tooltip content="Save your changes" placement="top" showArrow>
        <Button>Hover me</Button>
      </Tooltip>

      <Tooltip content="Primary tooltip" color="primary" placement="bottom">
        <Button color="primary" variant="flat">Primary</Button>
      </Tooltip>

      <Tooltip content="Delete permanently" color="danger" placement="right">
        <Button color="danger" variant="outline">Danger</Button>
      </Tooltip>
    </div>
  );
}`,
  },
];

export const SHOWCASE_ITEMS: ComponentShowcaseItem[] = [...RAW_SHOWCASE_ITEMS].sort(
  (a, b) => a.name.localeCompare(b.name),
);
