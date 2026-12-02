<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Routing uses TanStack Router file routes (`src/routes`); never add react-router-dom. Why: the stack is fixed.
- All user-facing text comes from `src/i18n/translations.ts` via `useI18n()`; add every key to both `en` and `fr`. Why: the app is bilingual and the `Dict` type enforces parity.
- Blockchain and backend access go only through the interfaces in `src/services` (`WalletConnector`, `CredentialVerifier`); components never import mock data or a chain library directly. Why: demo implementations get swapped for ethers.js/wagmi and REST later.
- Demo implementations must report unperformed checks as `not_performed`, never as passed. Why: mock verification must not look cryptographically secure.
- Mock records live in `src/data`; shared credential types in `src/types`. Why: one place to replace when real APIs arrive.
- Every color is a token in `src/styles.css` with a value in both `:root` and `.dark`; components use token classes only. Why: light and dark mode must stay in sync on every page.
- Theme is the `dark` class on `<html>`, set before paint by the inline script in `__root.tsx` and changed only through `useTheme()`. Why: avoids a flash of the wrong theme and hydration mismatches.
- Dashboard sections (Student Wallet, Employer Portal) are selected by the `view` search param and rendered inside `DashboardShell`. Why: sections stay linkable and the sidebar is shared.
