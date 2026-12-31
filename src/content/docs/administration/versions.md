---
title: Versions
description: How versions of Mautomic CRM work, what is new in 1.0.15-beta and before, and what to do before and after you update to it.
---

This documentation describes version **1.0.15-beta**, published on December 31, 2026. Here you find what it brings and what to prepare
before the update.

## How versions work

- A higher number is a newer version. The word "beta" means that the plugin is still in development, so back up before each update.
- Mautic doesn't update the plugin by itself. You decide when, and follow
  [Installation and updates](/mautic-crm/docs/getting-started/installation/).
- An update can change the tables in the database. To go back to an older version, you need a backup from before the update.
- Versions 1.0.5 to 1.0.11 were never published. The version before 1.0.12-beta is 1.0.4-beta.

## What is new in 1.0.15-beta

- Deals in Mautic's [reports](/mautic-crm/docs/everyday-work/reports/): all deals, won and lost deals, and the moves of deals between
  stages, with filters, sums, graphs, export and sending by email.

The tables in the database don't change, and there is nothing to do after the update.

## What is new in 1.0.14-beta

This version corrects the move from HubSpot, after a test with a real account. The tables in the database don't change.

- [Move from HubSpot](/mautic-crm/docs/data/hubspot/): deals keep the day they came to their stage, closed deals without a close date
  don't count as closed on the day of the import, and notes keep their whole text and line breaks.
- The import asks in which time zone the times in the file are. The preview says how many deals have no stage and which contacts of tasks
  and notes aren't in Mautic, and it folds the columns that are left out.
- The [dashboard](/mautic-crm/docs/everyday-work/dashboard-and-goals/) opens with all pipelines chosen. In 1.0.12-beta and 1.0.13-beta it
  could show an error.
- The button **Ask Claude** is now called [MCP server](/mautic-crm/docs/integrations/mcp-server/). Your keys and the address stay the same.

If you moved from HubSpot with an earlier version, [import the same files again](/mautic-crm/docs/data/hubspot/#import-again). This
corrects the days and the notes.

## What is new in 1.0.13-beta

This version corrects mistakes found in 1.0.12-beta. The tables in the database don't change.

- The campaign action [Create deal](/mautic-crm/docs/marketing/campaigns/) has the field **Owner**, and the new owner gets a notification.
  Campaigns you already have create deals without an owner until you choose one.
- [Custom fields](/mautic-crm/docs/data/custom-fields/): saving a deal doesn't erase values that are no longer on the list, and
  **Required** fields are really required, also for new deals sent through the [REST API](/mautic-crm/docs/integrations/rest-api/).
- The board has a separate total for each currency.
- `is:mine` in the search finds the deals and tasks you are the owner of.
- People with permissions only for tasks see the menu **CRM**.
- Deleting a deal or a contact deletes its notes that no page would show any more. See
  [Files, backups and privacy](/mautic-crm/docs/administration/files-backups-privacy/).

If you update from 1.0.4-beta, do also what the next section says.

## Update to 1.0.12-beta

Before the update:

1. Back up the database and `config/local.php`.
2. Choose a time when nobody works in the CRM.

Then [update the plugin](/mautic-crm/docs/getting-started/installation/) and do the rest:

1. **Permissions.** Roles other than administrators don't have the new ones. Give them to the people who need them:
   **CRM settings - User has access to**, **Export of deals - User has access to** (**Export access** in 1.0.12-beta),
   **Setting sales goals - User has access to** and **Shared inbox - User has access to**. Without the first one they can't change deal fields any more. See
   [Users and permissions](/mautic-crm/docs/getting-started/users-and-permissions/).
2. **Cron jobs.** Reminders, the inbox and long imports need them. See [Cron jobs](/mautic-crm/docs/getting-started/cron-jobs/).
3. **Backups.** Add the folder `var/mautomic_crm/files`. See
   [Files, backups and privacy](/mautic-crm/docs/administration/files-backups-privacy/).

:::note
Salespeople can see other deals than before. "Own" now means the deals you are the owner of, and until now it meant those you created.
The board and the dashboard now show only the deals a person may view.
:::

## What is new in 1.0.12-beta

### Everyday work

- [Inbox](/mautic-crm/docs/everyday-work/inbox/): messages from the mailbox of your team, which you assign, answer and turn into deals.
- [Deal page](/mautic-crm/docs/everyday-work/deal-page/): several people with roles, files, and a timeline with notes, emails, stages
  and completed tasks.
- [Pipelines and deals](/mautic-crm/docs/everyday-work/pipelines-and-deals/): filters, saved views, reasons of lost deals, and a warning
  when a deal stays in a stage for too long.
- [Tasks](/mautic-crm/docs/everyday-work/tasks/): queues **Today** and **Overdue**, snoozing, reminders by email and completing with one
  click.
- [Dashboard and goals](/mautic-crm/docs/everyday-work/dashboard-and-goals/): goals for each person and a new look.
- The tab **CRM** on the page of a contact, and **Deals** on the page of a company. The second one needs Mautic 7.3.
- Deals and tasks in the search at the top of Mautic.

### Marketing

- [Campaigns](/mautic-crm/docs/marketing/campaigns/): actions **Create task** and **Move deal**, the decision **Deal stage changed**,
  and adding people to a campaign when a deal reaches a stage.
- [Deal sources](/mautic-crm/docs/marketing/deal-sources/): where a deal came from, filled in by itself.

### Data and integrations

- [Import and export](/mautic-crm/docs/data/import-and-export/) of deals as CSV files, with a preview before anything is saved.
- [Move from HubSpot](/mautic-crm/docs/data/hubspot/): deals, people, tasks and notes, step by step.
- [MCP server](/mautic-crm/docs/integrations/mcp-server/): connect an AI assistant and ask about your deals in plain language. It is off at first.

### Changes to know about

- The dashboard doesn't add up different currencies any more. It shows the most used one and lets you choose another.
- Only one pipeline is the default one.
- A new deal has no expected close date until somebody enters it.
- When you merge two contacts or companies, their deals, tasks and notes move to the one that stays.

The full list, also with corrected errors, is in the
[changelog on GitHub](https://github.com/mautomic-com/mautic-crm-bundle/blob/main/CHANGELOG.md).

## Good to know

- Stage changes are recorded from version 1.0.12-beta on. Earlier ones aren't on the timeline.
- Deals from before the update have the source "Unknown".
- All published versions are on [GitHub](https://github.com/mautomic-com/mautic-crm-bundle/releases).

## Related pages

- [Installation and updates](/mautic-crm/docs/getting-started/installation/)
- [Troubleshooting](/mautic-crm/docs/getting-started/troubleshooting/)
- [First setup](/mautic-crm/docs/getting-started/first-setup/)
