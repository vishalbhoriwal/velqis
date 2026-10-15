<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting -
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

## Architecture rules

- Keep business website navigation and shared page bands in a common site layout; content pages remain individual TanStack file routes for reliable navigation and metadata.
- Keep service definitions and route metadata helpers in a browser-safe shared module so listings and detail pages stay consistent.
- Until real business contact details are supplied, contact forms create a local downloadable brief and never claim to send or store inquiries.
- Define visual roles and responsive page styles in the global design system; interactive actions use the shared Button variants.
