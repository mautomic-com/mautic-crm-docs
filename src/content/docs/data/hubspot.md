---
title: Move from HubSpot
description: Move deals with their tasks and notes from HubSpot to Mautic in four steps with CSV files. What moves and what stays.
---

**CRM Settings > Move from HubSpot** moves your deals together with their tasks and notes. It works with CSV files that you export from
HubSpot, so it needs no access to your HubSpot account.

## What moves

| Moves | Doesn't move |
|---|---|
| Deals with stage, amount, dates, owner, company and people | Emails, calls and meetings |
| Custom properties of deals, if you add fields for them first | Attachments |
| Tasks of these deals | Automations |
| Notes of these deals and of contacts | People without an email address |

People and companies from the file with deals are created when they aren't in Mautic yet, but only with their names and email addresses. To
move contacts with all their fields, import them first in **Contacts > Import**. Then the deals find them by email address. Tasks and
notes only find contacts that are already in Mautic and don't create new ones.

## Before you start

1. Create your pipelines in **CRM > Pipelines**. Stages with the same names as in HubSpot are matched by themselves. For the others you
   choose where their deals go.
2. Create the Mautic users of your team. They are matched by email address or full name.
3. If you have custom properties you want to keep, add them in **CRM Settings > Deal Fields**. The preview offers them.
4. Do the move as an administrator. Others can only import what their role allows.

:::tip
Try it with a few deals first: make a view in HubSpot with ten deals and export only that one. Importing the full file later updates these
ten.
:::

## The four steps

Click the gear at the top right, choose **CRM Settings** and then **Move from HubSpot**. You can stop after any step and come back later.
Doing a step again updates what is already here and creates nothing twice.

![Page Move from HubSpot with the steps Deals, People, Tasks and Notes, each with a button to import a file](../../../assets/screens/hubspot.png)

### 1. Deals

In HubSpot open **CRM > Deals**, choose the view with all deals and click **Export**. Choose CSV, all properties, and include the
associated records. HubSpot sends a link by email, which is
[valid for 30 days](https://knowledge.hubspot.com/import-and-export/export-records). The file also waits in
**Settings > Import & Export**. A large export comes as a ZIP file. Unpack it first.

In Mautic click **Import a file** in step 1. Check the preview:

- **Record ID** must be matched. Tasks and notes find their deals with it, and importing the file again updates the deals.
- **Match stages** lists the stages that aren't in Mautic.
- **Match users** lists the owners who aren't users of Mautic. HubSpot adds "(Deactivated User)" to the names of people who left. Choose
  who gets their deals, or nobody. The choice is remembered for the next files.
- Deals without a stage are counted above the options. They become open deals in the first stage of their pipeline, also when they were
  closed long ago. If there are many, give them a stage in HubSpot first.
- People come to a deal only if the file has their email address. Otherwise the preview lists the names that are left out.
- Look at one date and one amount, and choose whether 03/04/2027 is in March or April.
- **Times in the file are in** the time zone of your HubSpot account. The files don't say which one it is. Yours is suggested. Choose
  another one if the account has a different one.
- Only the columns that go to Mautic are shown. The others are in **columns are left out**, and you can match them there.

A won or lost deal gets its close date from HubSpot as the day it was closed, so your charts per month are right. Without a close
date it is the day the deal came to its stage. **Date entered current stage** also tells how long an open deal has been waiting, so
[stuck deals](/mautic-crm/docs/everyday-work/pipelines-and-deals/) are found right after the move.

The preview is the same as in every import. All its parts are described in
[Import and export](/mautic-crm/docs/data/import-and-export/).

### 2. People

Here are all owners from the files, and who they are in Mautic. The tasks and notes use it, too. If you change something here after the
deals were imported, import the file with deals again.

### 3. Tasks

In HubSpot open **CRM > Tasks**, choose the view with all tasks and
[export it](https://knowledge.hubspot.com/tasks/export-tasks) as CSV with all properties and the associated records. Clear the filters
first: the list starts with open tasks assigned to you, and the file has only what the list shows.

A task whose deal isn't in Mautic is skipped and listed in the report. The preview names contacts that aren't in Mautic. Their tasks are
imported without them.

### 4. Notes

The menu of HubSpot has no list of notes, but the list exists. Open this address with the number of your account, which is in the address
of every page in HubSpot:

```
https://app.hubspot.com/contacts/<account>/objects/0-46/views/all/list
```

Accounts in the EU use `app-eu1.hubspot.com`. Click **Export** and choose CSV, all properties, and the associated records. These columns
are used:

| Column | What for |
|---|---|
| Note body | The text. Formatting is removed. |
| Activity date | The original date. |
| Activity assigned to | The author, as on the timeline in HubSpot. Without a Mautic user the name stays with the note. |
| Associated Deal IDs | Finds the deal. |
| Associated Contact | Finds the contact. |
| Record ID | Recognizes the note when you import again. |

A note without text, or with neither a deal nor a contact that is in Mautic, is skipped and listed in the report.

## Import again

Every step can be done again, for example with another time zone. The data from HubSpot then replaces what is in Mautic, also the days on
which deals were created and closed, and nothing is created twice. An empty cell doesn't delete anything.

:::caution
If your team already works in Mautic, their changes to the same fields are lost. Import again before they start.
:::

## Compare

Open three deals in both systems and compare the amount, the stage, the people and the timeline.

Click **See the report** at a step to see how many rows were created, updated and skipped. It also has a file with the skipped rows and the
reason. You can correct that file and import it.

## Good to know

- Always import deals first. Tasks without their deal are skipped.
- If your file has no ID of tasks or notes, they are recognized by their content. When the text has changed in the meantime, you get a new
  one next to the old one.
- Imported deals don't start [campaigns](/mautic-crm/docs/marketing/campaigns/).
- A large import runs while its page is open, and goes on when you open it again. To finish it without the page, add the
  [cron job](/mautic-crm/docs/getting-started/cron-jobs/) `mautomic:import`.

## Related pages

- [Import and export](/mautic-crm/docs/data/import-and-export/)
- [Custom fields](/mautic-crm/docs/data/custom-fields/)
- [First setup](/mautic-crm/docs/getting-started/first-setup/)
