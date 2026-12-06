# Select

Select allows the user to choose one option from a menu of values.

It is a compact choice control for known option sets and works well when the user should choose once and move on.

## Import

```tsx
import { Select } from "@nitrobrain/ui";
```

## Use when

- the choice set is known and limited
- you want to keep the form compact
- only one value should be selected at a time

## Avoid when

- the choices are better scanned as visible buttons or chips
- the list is too long to remain useful in a dropdown
- users need to compare all options at once

## API overview

- `options`: list of option items with `id`, `label`, and optional `icon`
- `defaultOptionId`: initial selected option
- `onOptionSelect`: selection handler
- `placement`: `"bottom"` (default) or `"top"` to open the listbox above the trigger
- `variant`: visual treatment token

## Behavior

- the current selection is shown in the trigger
- the menu closes after a selection is made
- arrow-key and typeahead navigation update the selected value immediately and call `onOptionSelect`
- the control keeps the form compact while still exposing multiple choices
- the menu is rendered in a portal and stays anchored to the trigger on scroll and resize, so surrounding `overflow` containers cannot clip it
- the menu flips above or below the trigger when there is not enough space, and its height is capped to the available viewport space

## Accessibility

- include a useful label or placeholder
- make sure the selected value is readable when collapsed
- use `ArrowDown` and `ArrowUp` to change the selection; `Home` and `End` select the first or last option
- press `Enter` or `Space` to confirm the focused option and close the list; press `Escape` to close without changing focus

## Styling notes

- keep the trigger consistent with other inputs on the page
- use it for compact choice sets, not for every decision
- keep the option text short and scannable

## Example

### Basic select

```tsx
<Select
  options={[
    { id: "basic", label: "Basic" },
    { id: "pro", label: "Pro" },
  ]}
/>
```

### Controlled selection

```tsx
<Select
  defaultOptionId="pro"
  onOptionSelect={(id) => setPlan(id)}
  options={[
    { id: "basic", label: "Basic" },
    { id: "pro", label: "Pro" },
  ]}
/>
```

## Notes

- include a useful placeholder or label
- group options when the list is long
- surface validation close to the field
- keep the choice set small enough to scan quickly
