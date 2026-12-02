# DaisyUI inventory and migration map

Historical inventory recorded before the migration completed in task 348. This task does not
change application code, dependencies, themes, or generated CSS.

## Direct dependency

| Owner | Evidence | Behavior and checks | Replacement task |
| --- | --- | --- | --- |
| `src/styles/global.css` | `@plugin 'daisyui'`, `themes: false` | Registers component utilities while disabling built-in palettes. Build and `verify:css` consume the generated layer. |
| `src/styles/themes.css` | First-party light/dark theme selectors | Owns semantic colors, `color-scheme`, and no-JS system fallback. Migrated in [345](../02/345-daisyui-foundations.md); theme E2E and CSS checks cover it. |
| `package.json` | `daisyui` dependency | Supplies the plugin at build time. Removal is last, after all class and token consumers are gone. | [348](348-remove-daisyui.md) |

## Runtime class and token consumers

| Area | Observed surface | Owner and behavior | Existing verification | Replacement task |
| --- | --- | --- | --- | --- |
| Shared UI | `btn*`, `card-*`, `menu`, `tooltip*`, `stats`, `bg-base-*`, `text-*`, `border-*` | `src/components/ui`, `src/components/navigation`, and section components own markup; classes provide layout, states, and theme colors. | Colocated component tests, `verify:component-tests`, CSS and E2E gates. | [346](../02/346-daisyui-ui-components.md) |
| Forms | `input`, `textarea`, `select`, field and validation utilities | `src/components/forms` owns labels, focus, invalid and disabled states. | Form component tests, inquiry integration/E2E, no-JS checks. | [347](../02/347-daisyui-forms-navigation.md) |
| Navigation/content | `menu`, `tooltip`, `stats`, carousel and section utility composition | Navigation and content components own keyboard behavior, focus, themes and responsive layout. | Navigation, carousel, theme, accessibility and browser suites. | [346](../02/346-daisyui-ui-components.md) |
| Semantic tokens | `--color-primary`, `--color-base-*`, `--color-*-content`, `--radius-*`, `--shadow-*` | `tokens.css`, `themes.css`, and foundations own the semantic token layer. | `verify:css`, theme/browser matrix, visual acceptance. | [345](../02/345-daisyui-foundations.md) |

## Dynamic and indirect uses

No runtime string construction was found for DaisyUI class names. The dynamic
surface is `Section.astro`'s `bg-base-*` variants and component `class:list`
composition; migration must preserve those branches. `Tooltip.astro` also
uses DaisyUI tooltip metadata and a small placement script. Tests assert tooltip
metadata and rendered utility classes.

## Required behavior during migration

- Preserve semantic HTML, keyboard focus, 44px targets, and visible focus.
- Preserve light/dark selection, OS fallback, saved preference, and no-JS use.
- Preserve responsive layout, reduced-motion behavior, and form validation.
- Keep generated CSS and runtime content boundaries unchanged.

## Sequence and dependency graph

1. [345](../02/345-daisyui-foundations.md) defines first-party semantic tokens and
   replaces plugin-owned theme variables.
2. [346](../02/346-daisyui-ui-components.md) replaces shared UI and content utility
   classes after 345.
3. [347](../02/347-daisyui-forms-navigation.md) replaces form and navigation classes
   after 345 and 346 where markup is shared.
4. [348](348-remove-daisyui.md) proves zero imports, classes, variables, and
   documentation references, then removes the dependency and plugin.

## Handoff

Inventory completed from source, tests, package configuration, and task index.
No runtime or dependency changes were made. Focused evidence: `rg` searches of
`src`, `tests`, `package.json`, and style configuration. Full `pnpm verify` is
not required for this documentation-only inventory; run focused Markdown/link
and formatting checks before archival.
