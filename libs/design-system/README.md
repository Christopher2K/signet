# @signet/design-system

Shared Signet UI built with [React Strict DOM](https://facebook.github.io/react-strict-dom/). Components, design tokens, and CSF stories are consumed directly as TypeScript source by the web and mobile bundlers.

## Usage

```tsx
import { Button, colors, spacing, Typography } from "@signet/design-system";

export const SaveButton = () => (
  <Button variant="primary" size="md" onClick={() => {}}>
    Save bookmark
  </Button>
);
```

`Button` supports `primary`, `secondary`, and `destructive` variants, `sm`, `md`, and `lg` sizes, and a disabled state with the derived ember-100 fill and readable ink text. The `lg` size is a 48px, `radii.lg` control for prominent form actions; `md` stays at 44px with `radii.md`. Native presses include light haptic feedback and a subtle scale animation; disabled buttons do not trigger either. Additional React Strict DOM button properties can be passed through.

`Typography` centralizes the six type variants from `DESIGN.md`. Its polymorphic `as` prop accepts React Strict DOM tags while preserving tag-specific properties, and `tone` selects a semantic text color.

```tsx
<Typography as="h1" variant="headline">
  Your library
</Typography>
<Typography as="p" tone="secondary">
  Your saved bookmarks will appear here.
</Typography>
```

## Components

- `TextField` and `TextAreaField` pair a visible label with an input, an optional error message wired through `aria-describedby`/`aria-invalid`, and `md`/`lg` densities. `TextField` uses a 48px minimum in `lg`; `TextAreaField` grows to a 112px minimum. Both switch to `radii.lg` in `lg` for the bookmark and extension forms.
- `Icon` renders the shared product icons by name (`bookmark`, `grid`, `list`, `pencil`, `plus`, `sign-out`, `trash`, `warning`, `x`, `arrow-square-out`, and others listed in `IconName`). Add new product icons here instead of importing Phosphor directly in screens.
- `StackMark` draws the Stack logo from the semantic `logoBack`, `primary`, and `accent` color roles at optical master sizes. It is decorative unless given a `label`.
- `BrandLockup` composes `StackMark` with a wordmark in `horizontal` or `stacked` layouts. `tone` selects the default ink or accent wordmark color. Callers pass the translated product name, so branding stays localized.

## Consumers

The web, website, extension, and mobile clients depend on the package with `@signet/design-system: workspace:*` and use the same `react-strict-dom` version. Website and extension consumers use the web entry points; the mobile client uses the native entry points.

- **Web:** `apps/web-client/vite.config.ts` transforms workspace and React Strict DOM sources with Babel. `postcss.config.js` extracts their styles, and `src/strict.css` imports the generated CSS. The root route and Storybook preview load this stylesheet.
- **Website and extension:** both use their own Vite setup. The website extracts `react-strict-dom` styles through its root route. The extension popup, built with WXT, applies `react-strict-dom/babel-preset` in `babel.config.js` and extracts package styles with `react-strict-dom/postcss-plugin` in `postcss.config.js`.
- **Mobile:** `apps/mobile-client/babel.config.js` applies `babel-preset-expo` followed by the React Strict DOM preset. Shared stories are registered in `.rnstorybook/main.ts`.
- **Stories:** add stories next to components under `src`; both Storybooks discover them automatically.

Run Storybook with `pnpm --filter @signet/web-client storybook` or `pnpm --filter @signet/mobile-client storybook`. After changing native story globs, regenerate `.rnstorybook/storybook.requires.ts` with the native Storybook CLI or an Expo export.

## Tokens and fonts

Semantic light/dark colors, spacing, radii, and typography are exported from `src/tokens.css.ts`. Color values come from the Ink & Amber palette in `DESIGN.md`. Native-only chrome and layout tokens are available from `@signet/design-system/native-theme`, keeping React Native out of web bundles. The native theme's `logoBack`, `primary`, and `accent` roles provide the Stack logo's rear, middle, and front colors in both color schemes.

The typography token names **Space Mono**. The mobile client bundles and registers its Regular 400 and Bold 700 cuts with Expo Font; web consumers must provide matching `@font-face` rules to render that exact typeface.
