# Signet Agent Instruction files 

---

This is a multi repo for the Signet application ecosystem.

## Repository structure

- `apps` contains all applications.
  - The backend API is built with Elixir and Phoenix.
  - The mobile app is built with React Native and Expo.
  - The web app is built with TanStack Start, React, and Vite.
  - The browser extension source is built with WXT, React, and React Strict DOM in `apps/extension`; `pnpm --filter @signet/extension build` generates `apps/extension-safari/assets` for the Expo native Safari wrapper. These assets are ignored by Git and regenerated during dependency installation (including EAS) and by the mobile `ios`/`storybook:ios` scripts. Do not edit them manually.
- `libs` contains all shared libraries that clients can reuse.

## Internationalization

Everything user-facing must be translated into English (`en`) and French (`fr`). Never introduce hard-coded user-facing text or leave a message in only one language. This includes labels, placeholders, accessibility text, loading and empty states, validation, errors, alerts, and native metadata when applicable.

- Use the `client-internationalization` skill for mobile, web, and shared client messages, locale detection and formatting, and API language propagation.
- Use the `api-internationalization` skill for Phoenix messages, Gettext catalogs, and request locale negotiation.

## API client generation

Whenever you add, change, or remove an API endpoint or its request/response schemas, regenerate the OpenAPI document and shared TypeScript client before finishing:

```sh
devenv shell -- generate-api-client
devenv shell -- check-api-client
```

Commit the endpoint changes together with `apps/api/openapi.json` and `libs/api/src/generated`. Never edit generated client files manually.

## Design and specifications

- **Doop is the only design surface:** [Signet canvas](https://doop.coollab.dev/c/bIkQiZb3LW). All design work must happen there. Whenever app designs change, update the corresponding Doop frames in the same change.
- Use the `doop-workflow` skill for canvas work and `doop-design-audit` for design QA. Do not treat an old screenshot or a locally edited copy as the source of truth.
- The durable page/frame index is [design/doop-frame-map.json](./design/doop-frame-map.json); migration history and audit evidence are in [design/doop-migration-report.md](./design/doop-migration-report.md).
- For the design direction, follow the [design specification](./DESIGN.md) — semantic tokens, component rules, and design language. Do not duplicate the page inventory there.
- For the product direction, follow the [product specification](./SPECIFICATION.md).
- `design/client-designs.pen` was removed after the Pen → Doop migration. There is no Pen source in the repository, and Pen files must not be recreated or used for new design work. `design/web/web-pages-map.md` remains the web product/page inventory.

