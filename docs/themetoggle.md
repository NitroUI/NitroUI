# ThemeToggle

ThemeToggle switches between NitroUI's built-in themes with a compact segmented control.

## Import

```tsx
import { ThemeToggle, useTheme, getTheme, setTheme, THEMES, THEME_META } from "@nitrobrain/ui";
```

## Available themes

- **Core:** `dark` (Zinc), `white` (Warm Sand), `nitro` (Emerald)
- **Dark:** `brain`, `macaron`, `farcry`, `aurora`, `volcano`, `abyss`, `graphite`, `dusk`
- **Light:** `sakura`, `sky`, `desert`, `arctic`

## API overview

- `transitionDuration`: reveal duration in milliseconds (default `800`)
- `themes`: optional `Theme[]` subset to display; defaults to `dark`, `white`, and `nitro`
- `size`: `"sm"` | `"md"` | `"lg"`
- `showLabels`: show theme labels next to the icons
- `useTheme()`: returns `{ theme, setTheme }` and stays in sync across components
- `getTheme()` and `setTheme(theme)`: read or change the theme outside React
- `THEMES` / `THEME_META`: full theme list and `{ label, scheme, swatch }` metadata

## Behavior

- the active theme is stored on `<html data-theme="...">`
- the choice is saved to `localStorage` and restored synchronously when `@nitrobrain/ui` loads
- without a saved choice, the theme defaults to `dark`
- selecting a theme plays a circular View Transition that expands from the toggle's position; browsers without the View Transition API switch instantly, and `prefers-reduced-motion: reduce` skips the reveal

## Example

```tsx
<ThemeToggle />
```

```tsx
<ThemeToggle themes={["dark", "white", "nitro", "sakura"]} size="md" showLabels />
```

```tsx
function DarkModeButton() {
  const { theme, setTheme } = useTheme();
  return <button onClick={() => setTheme(theme === "dark" ? "white" : "dark")}>{theme}</button>;
}
```
