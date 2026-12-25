# NitroUI

### Build beautiful interfaces. Ship faster.

A modern React component library built with TypeScript and Tailwind CSS. Designed for developers who value clean interfaces, flexibility, and a consistent design system.

<img width="1855" height="982" alt="NitroUI component library preview" src="https://github.com/user-attachments/assets/9e065a56-6488-4bec-b017-c2605ef44fbc" />

[![npm version](https://img.shields.io/npm/v/@nitrobrain/ui)](https://www.npmjs.com/package/@nitrobrain/ui)
[![downloads](https://img.shields.io/npm/dt/@nitrobrain/ui)](https://www.npmjs.com/package/@nitrobrain/ui)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![CI](https://github.com/NitroUI/NitroUI/actions/workflows/ci.yml/badge.svg)](https://github.com/NitroUI/NitroUI/actions/workflows/ci.yml)
[![Security](https://github.com/NitroUI/NitroUI/actions/workflows/security.yml/badge.svg)](https://github.com/NitroUI/NitroUI/actions/workflows/security.yml)
---

## Why NitroUI?

- **Ready-to-use components** - Build interfaces without starting from scratch.
- **15 built-in themes** - Choose from a range of carefully designed color systems.
- **Customizable geometry** - Configure squircle, rounded, and sharp corners.
- **Tailwind CSS integration** - Use NitroUI with your existing Tailwind workflow.
- **TypeScript support** - Fully typed components and props.
- **Lightweight highlighting** - Optional Shiki integration with lazy loading.
- **Responsive components** - Designed to work across desktop and mobile layouts.

## Installation

Install NitroUI using your preferred package manager:

```bash
npm install @nitrobrain/ui
```

```bash
pnpm add @nitrobrain/ui
```

```bash
yarn add @nitrobrain/ui
```

Requires React 16.8 or newer.

## Getting Started

Import the components you need:

```tsx
import { Button, Card, Input } from "@nitrobrain/ui";

export default function App() {
  return (
    <Card
      title="Join the beta"
      description="Get early access to new components."
      buttonLabel="Sign up"
    >
      <Input placeholder="Enter your email" />
    </Card>
  );
}
```

## Styles

Choose one of the following setups depending on your project.

### Without Tailwind CSS

Import the prebuilt stylesheet once at the root of your application:

```tsx
import "@nitrobrain/ui/styles.css";
```

It includes a small base reset covering box sizing, borders, and margins to help components render consistently.

### With Tailwind CSS 3.4

Use the NitroUI preset to integrate its styles into your existing Tailwind build.

**1. Configure Tailwind**

```js
// tailwind.config.js
import nitroui from "@nitrobrain/ui/tailwind";

export default {
  presets: [nitroui],
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./node_modules/@nitrobrain/ui/dist/**/*.{js,mjs,cjs}"],
};
```

**2. Import NitroUI styles**

```css
/* Your main CSS file */
@import "@nitrobrain/ui/tailwind.css";

@tailwind base;
@tailwind components;
@tailwind utilities;
```

This setup avoids duplicating the base reset and helps prevent style conflicts.

## Themes

NitroUI includes 15 built-in themes.

| Category | Themes                                                                                       |
| -------- | -------------------------------------------------------------------------------------------- |
| Core     | `dark` (default), `white`, `nitro`                                                           |
| Dark     | `brain`, `cyberpunk`, `alien`, `farcry`, `aurora`, `volcano`, `abyss`, `synthwave`, `cosmos` |
| Light    | `sky`, `desert`, `arctic`                                                                    |

### Changing themes

You can change themes using the `data-theme` attribute, `ThemeToggle` component, or `useTheme` hook.

```tsx
import { ThemeToggle, useTheme } from "@nitrobrain/ui";

function Header() {
  return <ThemeToggle />;
}

function DarkModeButton() {
  const { theme, setTheme } = useTheme();

  return <button onClick={() => setTheme(theme === "dark" ? "white" : "dark")}>{theme}</button>;
}
```

You can also set a theme directly on the root HTML element:

```html
<html data-theme="white"></html>
```

The selected theme is saved to `localStorage` and restored on import.

To prevent an initial theme flash before JavaScript loads, add this snippet inside `<head>`:

```html
<script>
  (() => {
    const themes = [
      "dark",
      "white",
      "nitro",
      "brain",
      "sakura",
      "macaron",
      "sky",
      "dust",
      "farcry",
      "aurora",
      "volcano",
      "abyss",
      "graphite",
      "arctic",
      "dusk",
    ];
    try {
      const saved = localStorage.getItem("nitro-ui-theme");
      if (saved && themes.includes(saved)) {
        document.documentElement.dataset.theme = saved;
      }
    } catch (e) {}
  })();
</script>
```

## Borders & Corners

NitroUI uses continuous squircle corners by default. The effect is applied with `corner-shape: squircle` only inside a `@supports (corner-shape: squircle)` block, so browsers that don't support it — including older Safari releases, Firefox Mobile, and other engines — automatically keep standard, smooth `border-radius` corners. No JavaScript or extra markup is required.

> **Browser support:** `corner-shape` currently requires a Chromium browser with support (Chrome/Edge 139+). Chrome on iOS uses WebKit, not Blink, so desktop Chrome support does not apply there — it follows the iOS WebKit version instead. WebKit reached `corner-shape` in Safari 27.3, but the `squircle` keyword is still preview-only there, so most iOS browsers (including Chrome and Firefox on iOS) report `false`. Older iOS versions, Firefox Mobile, and other unsupported engines keep the standard `border-radius` fallback. To check the current browser, run `CSS.supports("corner-shape", "squircle")` in the console. If it returns `false`, the fallback is active by design.

On unsupported engines the radius scale is also tightened automatically, because the same values render as full circles and read much rounder without the squircle. For example, `--nb-radius-xl` drops from `1.75rem` to `0.625rem` and `--nb-radius-2xl` from `2.5rem` to `0.875rem`. `data-corners="sharp"` keeps its zeroed scale.

The squircle is applied to Tailwind `rounded-*` utilities (including the bare `rounded` class) and the library's `.ui-surface`, `.ui-surface-muted`, `.ui-elevated`, `.ui-control`, and `.ui-active` classes. Custom elements that use an inline `border-radius` need `corner-shape` applied manually.

Choose a corner preset using `data-corners`:

```html
<!-- Available: apple (default), round, sharp -->
<html data-corners="apple"></html>
```

Customize the geometry and radius scale with CSS custom properties:

```css
:root {
  --nb-corner-shape: squircle;

  --nb-radius-xs: 0.375rem;
  --nb-radius-sm: 0.5rem;
  --nb-radius-md: 0.75rem;
  --nb-radius-lg: 1rem;
  --nb-radius-xl: 1.375rem;
  --nb-radius-2xl: 2rem;

  --nb-border-width: 1px;
}
```

## Code Highlighting

`CodeSnippet` supports syntax highlighting through [Shiki](https://shiki.style).

Shiki is an optional dependency. Without it, code renders as plain text.

Install it to enable syntax highlighting:

```bash
npm install shiki
```

Shiki loads lazily when `CodeSnippet` first renders, so applications that do not use it do not incur the additional dependency cost.

## Components

NitroUI provides components for common interface patterns, organized into the following categories.

### Layout & Navigation

| Component      | Description                                             |
| -------------- | ------------------------------------------------------- |
| `Navbar`       | Top navigation bar                                      |
| `BottomNavbar` | Mobile bottom navigation                                |
| `Sidebar`      | Collapsible sidebar with sections, submenus, and badges |
| `Breadcrumbs`  | Hierarchical page location trail                        |
| `Tabs`         | Tabbed content panels                                   |
| `Pagination`   | Page navigation controls                                |
| `Footer`       | Site footer with sections, links, and socials           |

### Data Display

| Component      | Description                        |
| -------------- | ---------------------------------- |
| `Card`         | Versatile content container        |
| `InfoCard`     | Metric and statistic card          |
| `PostCard`     | Blog and article preview card      |
| `SimpleTable`  | Lightweight HTML table wrapper     |
| `KeyValueList` | Label-value pair list              |
| `ListGroup`    | Styled list with optional actions  |
| `Timeline`     | Vertical timeline of events        |
| `Avatar`       | User avatar with fallback initials |
| `Badge`        | Small status indicator pill        |
| `Chip`         | Dismissible tag or filter chip     |
| `StatusDot`    | Colored presence indicator         |
| `NumberTicker` | Animated number counter            |
| `CodeSnippet`  | Syntax-highlighted code block      |

### Feedback & Overlays

| Component     | Description                      |
| ------------- | -------------------------------- |
| `Alert`       | Inline status messages           |
| `Banner`      | Full-width notification banner   |
| `Modal`       | Dialog overlay                   |
| `Drawer`      | Slide-in panel                   |
| `Tooltip`     | Hover label                      |
| `EmptyState`  | Zero-data placeholder            |
| `NotFound`    | Full-screen 404 route error page |
| `ProgressBar` | Linear progress indicator        |
| `Skeleton`    | Loading placeholder shimmer      |

### Forms & Controls

| Component          | Description                     |
| ------------------ | ------------------------------- |
| `Button`           | Multi-variant action button     |
| `IconButton`       | Icon-only button                |
| `Input`            | Text input with label and error |
| `Select`           | Dropdown selector               |
| `Switch`           | Toggle switch                   |
| `SegmentedControl` | Mutually exclusive option group |
| `Stepper`          | Multi-step form progress        |

### Interactive

| Component     | Description                    |
| ------------- | ------------------------------ |
| `Accordion`   | Expandable content sections    |
| `Carousel`    | Image and content slideshow    |
| `SpeedDial`   | Floating action menu           |
| `ThemeToggle` | Multi-theme segmented switcher |

### Miscellaneous

| Component | Description                      |
| --------- | -------------------------------- |
| `Divider` | Horizontal or vertical separator |
| `Panel`   | Collapsible content panel        |

## Variants

Most components support a `variant` prop:

`primary` · `secondary` · `success` · `info` · `warning` · `danger` · `help` · `text` · `white`

## Sidebar Example

Build responsive application layouts using the `Sidebar` component.

```tsx
import { Sidebar } from "@nitrobrain/ui";
import { Home, Settings, Users } from "lucide-react";

const sections = [
  {
    title: "Main",
    items: [
      { id: "home", label: "Home", icon: Home, href: "/" },
      { id: "users", label: "Users", icon: Users, href: "/users", badge: 12 },
    ],
  },
  {
    title: "System",
    items: [{ id: "settings", label: "Settings", icon: Settings, href: "/settings" }],
  },
];

export default function Layout() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar
        sections={sections}
        activeItemId="home"
        onItemSelect={(id) => console.log("Navigated to", id)}
        collapsible
      />

      <main style={{ flex: 1 }}>...</main>
    </div>
  );
}
```

On screens narrower than `lg` (1024px), the sidebar becomes a slide-in drawer with its own compact top bar.

If your application already has a menu button, control the drawer yourself and hide the built-in mobile bar:

```tsx
const [open, setOpen] = useState(false);

<Sidebar sections={sections} mobileOpen={open} onMobileOpenChange={setOpen} mobileBar={false} />;
```

Use `mobileLayout="inline"` to keep the sidebar in the page flow on smaller screens.

## TypeScript

All components are fully typed.

Import component prop types and other exported types directly:

```ts
import type {
  SidebarProps,
  NavItem,
  CardProps,
  FooterProps,
  PostCardProps,
  NotFoundProps,
  NotFoundLink,
  Theme,
} from "@nitrobrain/ui";
```

## Development

```bash
npm run test:unit      # run tests in watch mode
npm run test:coverage  # run tests and report coverage
```

Coverage is collected with `@vitest/coverage-v8` and written to `coverage/`
(text summary in the terminal, HTML report at `coverage/index.html`, and
`lcov.info` for CI uploads).

## License

[MIT](LICENSE) © NitroBrain
