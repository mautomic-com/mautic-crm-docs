---
title: Files, backups and privacy
description: Where Mautomic CRM keeps files, what to back up, what is deleted together with a record, and which data leaves your server.
---

The CRM keeps its data in your own Mautic: in its database and in one folder on your server. This page helps you to back it up, to
answer a privacy request and to know which data goes elsewhere.

## Where the data is

| Data | Place |
|---|---|
| Deals, tasks, notes, pipelines, goals, settings | Database of Mautic |
| Texts of messages in the inbox | Database of Mautic, not encrypted |
| Attachments of messages | Only in the mailbox. The CRM knows their names and brings a file when somebody opens it. |
| Passwords of mailboxes | Database of Mautic, encrypted with the secret key from `config/local.php` |
| Files attached to deals | Folder `var/mautomic_crm/files` in the folder of Mautic |
| CSV files of imports in progress, and skipped rows | Folder `var/mautomic_crm/files/imports` |

Files of deals have random names in the folder. Their real names are in the database, so one without the other is of little use.

## Keep the files in another folder

Do this if, for example, you have a separate disk for files.

1. Create the folder outside the public part of the website. The web server must be able to write to it.
2. Add a line to `config/local.php`:

   ```php
   'mautomic_crm_files_dir' => '/srv/crm-files',
   ```

3. Move everything from the old folder to the new one. The CRM doesn't move it for you.
4. Clear the cache: `php bin/console cache:clear`.
5. Open a deal with a file and download it.

## What to back up

Back up these three together, at the same time:

1. **The database** of Mautic.
2. **The folder with files**: `var/mautomic_crm/files`, or the one you chose.
3. **The file `config/local.php`**. It has the secret key. With another key the CRM can't read the passwords of mailboxes, and you have
   to enter them again.

:::caution
Many backups of Mautic leave out the folder `var`, because the cache is there. Check that `var/mautomic_crm/files` is included.
:::

## What is deleted with what

A deleted record can't be brought back, except from a backup.

| You delete | Deleted with it | What stays |
|---|---|---|
| A deal | Its files, values of custom fields, history of stages, links to people, and notes that aren't about a contact | Contacts and the company. Tasks, conversations and notes about a contact stay without the deal. |
| A contact | Links to deals, and notes that aren't on a deal | Deals, tasks, conversations and notes on deals, without the contact |
| A company | Nothing in the CRM | Its deals, without the company |
| A mailbox in the CRM | All its conversations and messages in the CRM | Everything in the mailbox itself |
| A pipeline without deals | Its stages | |
| A custom field | Its values on all deals | |
| A user of Mautic | Their goals and keys for assistants | Their deals and tasks, without an owner |

When you merge two contacts or companies in Mautic, their deals, tasks, notes and conversations move to the one that stays.

## When a person asks you to delete their data

Deleting the contact isn't enough, because texts stay. Do it in this order:

1. Open the contact and look at the tab **CRM**. It shows the deals, tasks and notes of this person.
2. Delete notes and tasks about them, or remove their name from the text.
3. Check the names, descriptions and files of the deals. Delete a deal if you don't need it any more.
4. Search for the person in the [inbox](/mautic-crm/docs/everyday-work/inbox/). Single conversations can't be deleted in the CRM. Only
   deleting the whole mailbox there removes its messages.
5. Delete the contact in Mautic.
6. Delete their messages in the mailbox itself, too. The CRM never does it.

Remember that the data is still in your backups until they expire.

## What leaves your server

The CRM sends no statistics and has no scripts from other servers. Data goes out only in these cases:

| When | What and where |
|---|---|
| You connected a mailbox | The CRM signs in to the server of this mailbox, reads messages and sends your answers through it. |
| Somebody turned on emails with reminders | The title and description of the task, the names of its deal and contact and a link go by email, the same way as other emails of Mautic. |
| An administrator allowed assistants and somebody uses one | Answers go to the company that runs the assistant. They have names of people, companies and deals, amounts and texts of notes. |
| Another program uses the API | It gets what its user may see. See [REST API](/mautic-crm/docs/integrations/rest-api/). |
| Somebody exports deals | The CSV file is saved on their computer. |

Assistants are off at first. They don't get email addresses and phone numbers of contacts, unless somebody wrote them in a text, and
they don't get messages from the inbox. See [MCP server](/mautic-crm/docs/integrations/mcp-server/).

## Good to know

- Everybody with access to the shared inbox reads all messages of all connected mailboxes. Don't connect a private one.
- A file on a deal can be downloaded only by people who may view this deal. There is no public link.
- The CSV file of an import is deleted when the import ends. Files with skipped rows, and imports that nobody started, are deleted after
  30 days, by the [cron job](/mautic-crm/docs/getting-started/cron-jobs/) `mautomic:import` or when somebody uploads the next file.
- Versions before 1.0.13-beta left some notes of deleted deals and contacts in the database, where no page shows them. The command
  `mautomic:notes:delete-lost` says how many there are and deletes them when you confirm. They can't be restored.

## Related pages

- [Users and permissions](/mautic-crm/docs/getting-started/users-and-permissions/)
- [Installation and updates](/mautic-crm/docs/getting-started/installation/)
- [Inbox](/mautic-crm/docs/everyday-work/inbox/)
