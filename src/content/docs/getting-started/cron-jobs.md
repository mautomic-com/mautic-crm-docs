---
title: Cron jobs
description: Every command that Mautomic CRM needs on the server, how often to run it, what happens without it, and an example crontab.
---

A cron job is a command that your server runs by itself every few minutes. The CRM needs them for work that nobody clicks: reminders,
new emails, long imports and campaigns. You set them up once, on the server or in the panel of your hosting.

## All commands

The first three belong to the CRM. The last four belong to Mautic, and you probably have them already.

| Command | What it does | How often | Without it |
|---|---|---|---|
| `mautomic:tasks:send-reminders` | Sends reminders of tasks, in Mautic and by email. | Every 5 minutes or more often | Nobody gets any reminder. |
| `mautomic:mailboxes:sync` | Brings new messages from the connected mailboxes to the inbox. | Every 5 minutes | New messages come only while somebody has the inbox open. |
| `mautomic:import` | Finishes imports whose page was closed, and deletes uploaded files after 30 days. | Every 5 minutes | An import waits until the person who started it opens its page again. |
| `mautic:segments:update` | Adds contacts to segments and removes them. | Every 5 minutes | Segments don't change, also those with filters of deals. |
| `mautic:campaigns:rebuild` | Adds contacts from segments to campaigns. | Every 5 minutes | Nobody new enters a campaign through a segment. |
| `mautic:campaigns:trigger` | Runs the actions of campaigns. | Every 5 minutes | Campaigns don't create deals or tasks and don't move deals. |
| `mautic:reports:scheduler` | Sends [reports](/mautic-crm/docs/everyday-work/reports/) by email. | Every 5 minutes | Nobody gets a report by email. |

If you don't connect a mailbox, you can leave out `mautomic:mailboxes:sync`.

## Example crontab

On the server open the list of cron jobs with `crontab -e` and add the lines below. Change `/path/to/mautic` to the folder of your
Mautic.

```bash
# Mautomic CRM
*/5 * * * * php /path/to/mautic/bin/console mautomic:tasks:send-reminders
*/5 * * * * php /path/to/mautic/bin/console mautomic:mailboxes:sync
*/5 * * * * php /path/to/mautic/bin/console mautomic:import

# Mautic: segments, campaigns and reports
*/5 * * * * php /path/to/mautic/bin/console mautic:segments:update
*/5 * * * * php /path/to/mautic/bin/console mautic:campaigns:rebuild
*/5 * * * * php /path/to/mautic/bin/console mautic:campaigns:trigger
*/5 * * * * php /path/to/mautic/bin/console mautic:reports:scheduler
```

The part `*/5 * * * *` means "every 5 minutes". Before you add the lines of Mautic, check that they aren't there yet.

:::tip
Run the new lines as the same user as the cron jobs of Mautic that already work. Then the commands can read and write the same files.
:::

## Check that they work

1. Run each command by hand, for example:

   ```bash
   php /path/to/mautic/bin/console mautomic:tasks:send-reminders
   ```

   It must end without an error.
2. In Mautic create a task, assign it to yourself and set the reminder to a time a few minutes from now.
3. Wait. The reminder appears under the bell at the top of Mautic.

If it doesn't come, see [Troubleshooting](/mautic-crm/docs/getting-started/troubleshooting/).

## Good to know

- A reminder is only as punctual as its cron job. With a job every 5 minutes it can come up to 5 minutes late.
- Links in the emails with reminders use the **Site URL** from the configuration of Mautic. If they lead to a wrong address, correct
  it there.
- `mautomic:mailboxes:sync` reads one mailbox for up to 50 seconds and goes on in the next run. The first reading of a large mailbox can
  take several runs.
- `mautomic:import` works with the permissions of the person who started the import. In one run it does the imports of one person, those
  of others follow in the next runs.
- The campaign decision **Deal stage changed** doesn't wait for a cron job, it reacts at once. The steps of a campaign that a stage
  started with **Add to campaign** do wait.
- If your Mautic puts emails in a queue, emails with reminders wait there like all others.

## Related pages

- [Installation and updates](/mautic-crm/docs/getting-started/installation/)
- [Tasks](/mautic-crm/docs/everyday-work/tasks/)
- [Inbox](/mautic-crm/docs/everyday-work/inbox/)
- [Campaigns](/mautic-crm/docs/marketing/campaigns/)
