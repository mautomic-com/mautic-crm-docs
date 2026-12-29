# AGENTS.md - Mautomic CRM documentation

For anyone, a person or an AI agent, who changes this documentation.

| What | Where |
|---|---|
| Public address | `https://www.mautomic.com/mautic-crm/docs/` |
| Plugin | [mautomic-com/mautic-crm-bundle](https://github.com/mautomic-com/mautic-crm-bundle) |
| Marketing page `/mautic-crm/` and blog | repository of www.mautomic.com |
| Order of pages | `sidebar` in `astro.config.mjs`; a new page must be added there |
| Version of the plugin described here | `src/version.mjs` |

## Rules for the content

1. **Only released features.** The documentation describes the version in `src/version.mjs`. A pull request for the next version waits
   for its release.
2. **Every statement comes from the plugin**: its code, its texts in `Translations/en_US/messages.ini`, or a try on a real
   installation. Quote labels exactly as on the screen, in bold: **CRM > Deals**. If you can't confirm something, leave it out.
3. The reader is a marketing manager, a salesperson or the person who looks after Mautic. Say what a thing is for before how it
   works. Explain technical words. Commands only where there is no other way.
4. A page has: one or two sentences on what it is for, the steps with a screenshot, **Good to know** with limits and surprises, and
   **Related pages**. Leave out what says nothing. Say honestly what doesn't work.
5. American English, short sentences, "you". Headings in sentence case. No dashes as punctuation (use a comma, a full stop or " - "),
   no emoji, no sales talk. "Open Source" with capitals.
6. No private data: no names of clients, internal addresses or real mailboxes. People and companies in examples are made up.

## Rules for the form

- File: `src/content/docs/<section>/<page>.md`, with `title` and `description` (40-170 characters) at the top. No H1 in the text.
- Links to other pages: the full path with a slash at the end, `[Tasks](/mautic-crm/docs/everyday-work/tasks/)`, with an anchor
  `/mautic-crm/docs/everyday-work/tasks/#reminders`. Starlight doesn't correct relative links.
- Pictures: `![what is seen on it](../../../assets/screens/board.png)`. Every picture has a description. Screenshots show Mautic in its
  default light look, 1600 pixels wide, with made-up data.
- Notes: `:::note`, `:::tip`, `:::caution`, sparingly, at most two on a page.
- Rename a file to `.mdx` only when it needs a component, for example `Steps` or `Tabs`.
- Changing the name of a page changes its address: add a redirect in `astro.config.mjs`.

`npm run check` builds the site and checks links, anchors, descriptions and the sidebar. It must pass before a merge.

## How it is published

`main` is what readers see. Cloudflare Workers builds it from GitHub (`npm run build`, then `npx wrangler deploy`).
`wrangler.json` sends `www.mautomic.com/mautic-crm/docs` and everything below it to this worker, and the rest of the domain stays
with the website. `src/worker.js` removes the path before it looks for the file, because Astro writes the pages to the root of `dist/`.
Both routes are needed: the one with `/*` doesn't match the address without a slash.

Analytics load only for people who agreed to them in the cookie banner of www.mautomic.com.
