import {
  createEffect,
  createMemo,
  createSignal,
  Match,
  onCleanup,
  onMount,
  Switch,
} from "solid-js";
import { DocsLayout } from "./layouts/DocsLayout";
import { HomePage } from "./pages/home";
import { QUICK_START_TOC, QuickStartPage } from "./pages/quick-start";
import { COMPONENT_DOC_TOC, ComponentDocPage } from "./pages/components";

export type ThemeMode = "light" | "dark" | "system";

function getInitialThemeMode(): ThemeMode {
  try {
    const stored = localStorage.getItem("kain-ui-theme");
    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }
  return "system";
}

function getSystemPrefersDark(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function readRouteFromLocation(): string {
  if (typeof window === "undefined") return "/";
  const hash = window.location.hash.replace(/^#/, "");
  if (hash.startsWith("/")) return hash;
  const pathname = window.location.pathname;
  if (pathname.startsWith("/docs")) return pathname;
  return "/";
}

export function App() {
  const [themeMode, setThemeMode] = createSignal<ThemeMode>(
    getInitialThemeMode(),
  );
  const [systemDark, setSystemDark] = createSignal<boolean>(
    getSystemPrefersDark(),
  );
  const [route, setRoute] = createSignal<string>(readRouteFromLocation());

  const resolvedTheme = createMemo<"light" | "dark">(() => {
    const mode = themeMode();
    if (mode === "system") return systemDark() ? "dark" : "light";
    return mode;
  });

  onMount(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onMqChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener("change", onMqChange);

    const onHashOrPop = () => setRoute(readRouteFromLocation());
    window.addEventListener("hashchange", onHashOrPop);
    window.addEventListener("popstate", onHashOrPop);

    onCleanup(() => {
      mq.removeEventListener("change", onMqChange);
      window.removeEventListener("hashchange", onHashOrPop);
      window.removeEventListener("popstate", onHashOrPop);
    });
  });

  createEffect(() => {
    const mode = themeMode();
    const resolved = resolvedTheme();
    const root = document.documentElement;
    if (resolved === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("kain-ui-theme", mode);
    } catch {
      // Ignore storage errors
    }
  });

  function navigate(nextRoute: string) {
    setRoute(nextRoute);
    if (typeof window !== "undefined") {
      window.location.hash = nextRoute === "/" ? "" : `#${nextRoute}`;
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  const componentId = createMemo(() => {
    const current = route();
    if (current.startsWith("/docs/components/")) {
      return current.replace("/docs/components/", "").split(/[?#]/)[0] || "button";
    }
    return "button";
  });

  const isDocsRoute = createMemo(() => route().startsWith("/docs"));

  const currentToc = createMemo(() =>
    route() === "/docs/quick-start" ? QUICK_START_TOC : COMPONENT_DOC_TOC,
  );

  return (
    <Switch>
      <Match when={!isDocsRoute()}>
        <HomePage
          themeMode={themeMode}
          resolvedTheme={resolvedTheme}
          onChangeTheme={setThemeMode}
          onNavigate={navigate}
        />
      </Match>

      <Match when={isDocsRoute()}>
        <DocsLayout
          currentRoute={route}
          toc={currentToc}
          resolvedTheme={resolvedTheme}
          onChangeTheme={setThemeMode}
          onNavigate={navigate}
        >
          <Switch>
            <Match when={route() === "/docs/quick-start"}>
              <QuickStartPage onNavigate={navigate} />
            </Match>
            <Match when={route().startsWith("/docs/components/")}>
              <ComponentDocPage
                componentId={componentId()}
                onNavigate={navigate}
              />
            </Match>
          </Switch>
        </DocsLayout>
      </Match>
    </Switch>
  );
}

export default App;
