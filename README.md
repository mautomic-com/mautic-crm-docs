# Mautomic CRM documentation

The documentation of [Mautomic CRM](https://github.com/mautomic-com/mautic-crm-bundle), a free Open Source CRM plugin for
[Mautic](https://mautic.org/) 7. Built with [Starlight](https://starlight.astro.build).

**Live site:** [www.mautomic.com/mautic-crm/docs/](https://www.mautomic.com/mautic-crm/docs/)

```bash
npm install
npm run dev     # http://localhost:4321/mautic-crm/docs/
npm run check   # builds the site and checks links, pictures and descriptions; must pass before a merge
```

Pages are Markdown files in `src/content/docs/`, screenshots are in `src/assets/screens/`. Every page has a link **Edit page** at
the bottom, so a correction takes a minute. Rules for writing are in [AGENTS.md](AGENTS.md).

Problems with the plugin itself belong in
[its issues](https://github.com/mautomic-com/mautic-crm-bundle/issues).
