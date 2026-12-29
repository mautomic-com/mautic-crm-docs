---
title: Troubleshooting
description: What to do when the CRM menu is missing, reminders don't come, the inbox doesn't read, an import stops or a deal can't be found.
---

Find what you see on the screen, then go through the causes from the top. The most common one is first.

Some steps need access to the server. If you don't have it, send the section to the person who takes care of your Mautic.

## There is no CRM in the menu

| Cause | What to do |
|---|---|
| Mautic doesn't know the plugin yet. `mautic:plugins:reload` said `0 new plugins were installed`. | Clear the cache, then run the command again. Both commands are below. |
| The files are in a wrong folder. | The file `MautomicCrmBundle.php` must be directly in `plugins/MautomicCrmBundle/`. Check it, then run both commands. |
| Your role has no permission. Administrators see the menu, you don't. | Ask an administrator for [permissions](/mautic-crm/docs/getting-started/users-and-permissions/). The menu needs the permission to view deals, pipelines or tasks, or the shared inbox. |

```bash
php bin/console cache:clear
php bin/console mautic:plugins:reload
```

## Pages show an error after an update

The files are new, but the tables in the database are still old. Mautic changes them only when the command `mautic:plugins:reload`
notices the new version.

1. Run both commands from the section above, in this order.
2. Check that the last one ends with `1 updated`. If it says `0 updated` and pages still fail, check that the server has the new files.
   Without Composer, delete the folder `plugins/MautomicCrmBundle/` before you extract the new version.
3. If a page still shows an error, look for its reason in the log of Mautic, in the folder `var/logs`.

## You don't have permission to open something

- **After an update to 1.0.12-beta**: roles other than administrators don't have the new permissions yet. See
  [Versions](/mautic-crm/docs/administration/versions/).
- **CRM Settings aren't in the menu under the gear**: your role needs **Edit** in **CRM settings - User has access to**.
- **There is no button Export or no Inbox**: each has its own permission. See
  [Users and permissions](/mautic-crm/docs/getting-started/users-and-permissions/).

## A person doesn't see a deal

| Cause | What to do |
|---|---|
| The deal belongs to somebody else, and the person may see only their own. | Change **Owner** of the deal, or give the role **View Others**. |
| The deal has no owner. A campaign created it. | Somebody with **View Others** sets the owner. For the next deals choose **Owner** in the action **Create deal** of the campaign. |
| A filter, a search or a saved view hides it. | Clear them on the list of deals. |
| The deal is switched off, so the board doesn't show it. | Find it on the list of deals and switch it on. |
| The board shows another pipeline. | Choose the right one in **Switch Pipeline**. |

## Reminders don't come

| Cause | What to do |
|---|---|
| The cron job is missing. This is the reason when nobody gets reminders. | Add `mautomic:tasks:send-reminders`. See [Cron jobs](/mautic-crm/docs/getting-started/cron-jobs/). |
| Nobody is in **Assigned To**. | Assign the task. The reminder waits until then. |
| The task is completed. | Completed tasks don't remind. |
| The reminder has already been sent. | Each reminder is sent once. Set a new time if you need another. |

## Reminders come in Mautic, but not by email

Emails are off until each person turns them on.

1. Go to **CRM > Task Queues** and tick **Also send me an email with each task reminder**. Everyone does it in their own account.
2. Check that this user has the right email address in Mautic.
3. Check that Mautic sends other emails. If not, correct the settings of emails in the configuration of Mautic.
4. Run `mautomic:tasks:send-reminders` by hand. When an email fails, the command says so, and the reason is in the log of Mautic.

![Page Task Queues with the queues Today and Overdue, and below them the box that turns on emails with reminders](../../../assets/screens/task-queues.png)

A failed email isn't sent again, but the notification in Mautic is there. If the link in the email leads to a wrong address, correct
**Site URL** in the configuration of Mautic.

## The inbox doesn't bring new messages

Open **CRM Settings > Mailboxes** and look at the column **State**. It shows when the mailbox was read last, or what went wrong.

| State | What to do |
|---|---|
| Google refused the login | Google needs an app password instead of your usual one. For it, two-step verification must be on. Check also that IMAP is on in Gmail. |
| The server refused the login | Check **Password**. If your provider uses a user name other than the email address, fill in **User name**. |
| No connection to the server | Check the name of the server and the port. The hosting of your Mautic can also block connections to mail servers, so ask there. |
| No secure connection | Check the port and **Encryption**. A certificate that isn't valid for this server is refused, too. |
| Microsoft 365 and Outlook.com don't accept passwords | These mailboxes can't be connected yet. |
| The saved password can't be read any more | The secret key in `config/local.php` has changed, for example after a move to another server. Enter the password again. |
| Reading works, but sending doesn't | Check the outgoing server (SMTP), its port and encryption. |
| No error, but an old date | The cron job `mautomic:mailboxes:sync` is missing. Messages then come only while somebody has the inbox open. |

If only one message is missing, check these:

- It is in the spam or in another folder of the mailbox. The CRM reads only the main folder and the sent messages.
- It is older than the day in **Messages since**.
- The conversation is marked as done. Search for it.

## An import stopped

An import runs while its page is open. If you closed it, click **Import** on the list of deals and open the file from
**Latest imports**: it goes on where it stopped. Nothing is imported twice. For tasks and notes go to
**CRM Settings > Move from HubSpot** instead. With the cron job `mautomic:import` an import goes on by itself.

Only the person who started an import can continue it.

## An import has errors

| What you see | What to do |
|---|---|
| Rows with errors in the preview | Each row has its reason. Change the choices on the page and click **Update preview**, or import the good rows and correct the others later. |
| Skipped rows after the import | Download them. The file has a column with the reason. Correct the rows and import this file. |
| "This isn't a CSV file" or accented letters that can't be read | In Excel choose Save As > CSV UTF-8. Unpack a ZIP file first. |
| The file is too large | Split it, or ask for a higher upload limit on the server. |
| People or companies were left out | You have no permission to create contacts. Ask an administrator, or let them do the import. |
| "It could not be saved" | The reason is in the log of Mautic. |

There is no button **Import** when you have no permission to create deals. More is in
[Import and export](/mautic-crm/docs/data/import-and-export/).

## A campaign doesn't create a deal

1. Check whether the deal exists but isn't visible. A deal without an owner is seen only by people with **View Others**.
2. Check that the campaign is switched on and that the contact is in it.
3. Check the three cron jobs of Mautic for segments and campaigns. See [Cron jobs](/mautic-crm/docs/getting-started/cron-jobs/).
4. Open the action **Create deal** in the campaign. Its pipeline must still exist and have at least one stage.

## A campaign doesn't move a deal

The history of the contact in the campaign says why. There are two usual reasons:

- The contact has no open deal in the pipeline of the chosen stage.
- Campaigns have already made the same move with this deal. They make it again only after a person moves the deal. This protects you
  from two campaigns which move a deal back and forth.

## Changing the stage doesn't start a campaign

- The decision **Deal stage changed** works only for contacts who are already in the campaign.
- It reacts only to the primary contact, unless **All people on the deal** is chosen.
- **Add to campaign** in a stage works only for deals that come to the stage later, not for those already there.
- Imported deals don't start campaigns.
- A contact whom somebody removed from the campaign by hand isn't added again.

## Good to know

- After each change of files on the server clear the cache of Mautic first. Many strange errors end there.
- You can report an error on [GitHub](https://github.com/mautomic-com/mautic-crm-bundle/issues). Write the versions of Mautic and of the
  plugin, what you did and what the log says. Remove names and email addresses of your customers first, because the page is public.

## Related pages

- [Installation and updates](/mautic-crm/docs/getting-started/installation/)
- [Cron jobs](/mautic-crm/docs/getting-started/cron-jobs/)
- [Users and permissions](/mautic-crm/docs/getting-started/users-and-permissions/)
- [Inbox](/mautic-crm/docs/everyday-work/inbox/)
