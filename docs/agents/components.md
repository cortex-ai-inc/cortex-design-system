# Components

The color tokens and the `cn()` cited below are in `docs/agents/tokens.md`.

## How to Use This Documentation

When asked to generate UI code for a Cortex product:

1. **Read `AGENTS.md` first** — get the design principles; the quick-reference tokens are in `docs/agents/tokens.md`.
2. **Read the relevant `llm/components/*.md`** — understand the component's variants, props, and constraints.
3. **Read `llm/design-tokens.md`** — for colors, typography, spacing details.
4. **Read `llm/patterns/*.md`** — for layout and form patterns when building pages.
5. **All generated code must use**:
   - Tailwind CSS classes (not inline styles except for dynamic values)
   - The `cn()` utility for class merging
   - shadcn/ui import patterns (`@/components/ui/xxx`)
   - The exact color tokens defined above
   - `w-4 h-4` with `strokeWidth={1.5}` for all lucide icons

## Component Index

Components live at `@/components/ui/` (path alias `@` → `./src`). See `llm/components/*.md` for full documentation.

| Component | Radix-Based | Key Variants |
|---|---|---|
| Button | Slot (asChild) | default, secondary, destructive, ghost, outline, link |
| Badge | No | default, primary, success, warning, destructive, outline |
| Card | No | header, title, description, content, footer |
| Dialog | Dialog | 3 width tiers (440px/560px/720px) |
| AlertDialog | AlertDialog | Confirmation dialogs |
| DropdownMenu | DropdownMenu | Items: default, destructive |
| Popover | Popover | Floating panel: surface-container-low, shadow-overlay, rounded-md |
| Tabs | Tabs | segmented control (active = surface-container-low, no underline) |
| Input | No (native) | h-9, border-control-outline, focus:ring-2 |
| Textarea | No (native) | Same styling as Input |
| Select | Select | Same styling as Input |
| Combobox | cmdk + Popover | single, multi (Badge chips), async loading, empty state |
| DatePicker | react-day-picker + Popover | single, range, presets rail; selected = k-primary-container + on-primary text |
| Checkbox | Checkbox | Checked: bg-k-primary-container |
| RadioGroup | RadioGroup | Checked: bg-k-primary-container + on-primary dot (mirrors Checkbox) |
| Switch | Switch | Off: bg-control-track, checked: bg-k-primary-container, thumb bg-control-thumb translate-x-4 |
| Slider | Slider | Track surface-container-high, range k-primary-container, thumb control-thumb + shadow-thumb; single + range |
| Avatar | Avatar | rounded-sm, fallback with initials |
| Tooltip | Tooltip | bg-surface-container-high, text-code-sm |
| Progress | Progress | h-2, bg-k-primary-container indicator |
| ScrollArea | ScrollArea | Thin custom scrollbar |
| Separator | Separator | ghost-border opacity |
| Label | Label | text-label-sm weight |
| Form | react-hook-form | FormItem, FormLabel, FormControl, FormMessage |
| Field | No (custom) | vertical/horizontal/responsive orientation |
| Item | No (custom) | default/outline/muted, list item with media/content/actions |
| InputGroup | No (custom) | Input with addons (text/button), 4 alignments |
| FileUpload | No (custom) | dropzone idle/dragover/uploading/error; dashed ghost-border; composes Item + Progress |
| ButtonGroup | No (custom) | horizontal/vertical orientation |
| Empty | No (custom) | Empty state with media/icon variant |
| Sidebar | No (custom) | 260px expanded, 72px collapsed, mobile overlay |
| TopBar | No (custom) | h-12, breadcrumbs, notification bell, avatar dropdown |
| Table | No (native) | hover rows, ghost-border dividers |
| Pagination | No (native) | Previous/Next, page links with active state |
| Stepper | No (custom) | horizontal/vertical; pending/current/completed/error; steps = pages, never modals |
| Breadcrumb | No (native) | Chevron separators, route mapping |
| NotificationBell | No (custom) | Bell/BellDot icons, dropdown panel, auto-mark-read |
| StatusDot | No (custom) | 9 statuses, 2 sizes, pulse animation |
| Spinner/Skeleton | No (custom) | Loading states |
| Sheet | Dialog | Side panels (top/right/bottom/left) |
| Drawer | vaul | Mobile bottom sheets |
| Command | cmdk | Command palette with search |
| Sonner | sonner | Toast notifications (follow the theme) |
| Alert | No (custom) | info, success, warning, error; tinted bg /10 + 1px border /40; optional dismiss/action |
| Kbd | No (custom) | mono 11px chip, surface-container-high, ghost border; KbdGroup combos |
| Accordion | Accordion | Chevron rotation on expand |
| Toggle/ToggleGroup | Toggle | default/outline variants |
| Resizable | react-resizable-panels | Panel resize handles |
| Carousel | embla-carousel-react | Image carousel |
| Chart | recharts | Chart wrapper — use `hsl(var(--chart-N))` palette |
| Calendar | react-day-picker | See `date-picker.md` — branded day-grid (rounded-sm days, blue selected) |
