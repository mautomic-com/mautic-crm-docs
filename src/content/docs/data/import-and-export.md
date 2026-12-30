---
title: Import and export
description: Import deals from a CSV file with a preview, export them to Excel, change many deals at once and import them again safely.
---

Bring deals from a spreadsheet or another CRM, or take them out to Excel. Before an import saves anything, you see what will be created,
what will change and what is wrong.

If you come from HubSpot, start with [Move from HubSpot](/mautic-crm/docs/data/hubspot/). It also moves tasks and notes.

## Import deals

You need the permission to create deals. The file must be CSV, a table saved as text. In Excel choose **Save As > CSV UTF-8**.

1. Open **CRM > Deals** and click **Import**.
2. Choose the file and click **Continue**. The first row must have the names of the columns.
3. Check the preview.
4. Click **Import** with the number of deals.

![Preview of an import: 4 new deals, 2 errors, a stage and a user to match, options for the whole file, and the list of columns](../../../assets/screens/import-preview.png)

### Check the preview

At the top you see how many deals are **New**, how many are there already (**To update**) and how many rows have **Errors**. Nothing has
been saved yet.

| Part | What to do |
|---|---|
| **Match stages** | Stages from the file that don't exist in Mautic. Choose where their deals go, or leave **Leave these rows out**. |
| **Match users** | Owners from the file who aren't users of Mautic. Choose a user or **Nobody**. When you leave **Not matched**, their deals have no owner. |
| **Rows with errors** | The number of the row and the reason. The numbers are the same as in your spreadsheet. |
| **Columns** | What each column is. Change the choice under **In Mautic**, or choose **Leave out**. Columns that are left out are folded below. |
| **Pipeline for deals without one** | Used when the file has no pipeline. |
| **Currency for deals without one** | Used when the file has no currency. |
| **03/04/2027 is** | Whether such a date is in April or in March. Dates like 2027-04-03 are clear without it. |
| **Times in the file are in** | The time zone of the times in the file. Yours is suggested. |

After a change click **Update preview**. The import starts only from a current preview.

Rows with errors are left out and the others are imported. You can get the wrong rows with **Download the 2 rows with errors**, where the
number is yours. They have one more column, **Why it was skipped**. Correct them and import that file.

Some rows are imported with something left out, for example a person without an email address. The preview lists them, too.

### Columns it recognizes

The names of the columns and their order are up to you. These are matched by themselves; for others you choose. Capital letters don't matter.

| In Mautic | Also recognized as |
|---|---|
| **Deal Name** (required) | Name, Title, Opportunity name |
| **Mautic deal ID** | |
| **Record ID (from the other system)** | Record ID, Deal ID, External ID, HubSpot ID |
| **Pipeline** | |
| **Stage** | Deal stage |
| **Amount** | Value, Deal amount, Deal value |
| **Currency** | Currency code, Deal currency code |
| **Expected Close Date** | Close date |
| **Closed on** | |
| **Owner** | Deal owner, HubSpot owner |
| **Company** | Company name, Organization, Associated company |
| **Primary contact** | |
| **Primary contact email** | Email, Contact email |
| **People (by email)** | People, Contacts, Other people, Associated contacts |
| **Source** | Deal source, Original source, Original traffic source |
| **Lost reason** | |
| **Lost reason comment** | Closed lost reason |
| **Description** | Deal description |
| **Created on** | Created, Create date, Date created |

Your [custom fields](/mautic-crm/docs/data/custom-fields/) are recognized by their label.

### How values are read

- **Stages** are matched by name in the pipeline of the row. A new deal without a stage starts at the first one.
- **Owners** are matched by email address, login or full name. Your choices for stages and users are remembered for the next files, for
  everyone in your Mautic.
- **People** are matched by email address and **companies** by name. If they aren't in Mautic yet, they are created, provided that you may
  create contacts. The first person becomes the primary contact. Separate several people with a semicolon:
  `Jane Doe <jane@example.com>; tom@example.com`.
- **Amounts** can be written as 1200.50, 1,200.50, 1.200,50 or with a currency sign. A single comma or dot followed by three digits
  separates thousands, so 1,200 is one thousand two hundred.
- **Won and lost deals** are closed on the date in **Closed on**, otherwise on the expected close date, and never in the future.
- **Lost reasons** must be on your list. A reason that isn't there goes to the comment.

### Import again without duplicates

The import finds a deal it should update by its ID. Without an ID every row makes a new deal, also when the same name already exists. The
preview warns you when no column has the ID.

- **Record ID (from the other system)** is the number of the deal in your old CRM. The first import saves it, and the next one updates
  the same deal.
- **Mautic deal ID** is the number from an export of Mautic. A row with an ID that isn't in Mautic is an error.

### Large files

The import runs while its page is open and shows the progress. If you close the page, it goes on when you open it again. To finish it
without the page, your server needs the cron job `mautomic:import`, see [Cron jobs](/mautic-crm/docs/getting-started/cron-jobs/).

The page of the import says how large the file can be. This limit comes from your server. Split a larger file, or ask your administrator.

## Export deals

You need the permission **Enable** under **Export of deals - User has access to**. Administrators have it.

1. Open **CRM > Deals**. Set the filters or open a saved view, if you want only some deals.
2. Click **Export**.
3. In **View** check which deals you take, and in **Columns** untick what you don't need.
4. In **For** choose your program. In many languages Excel uses a decimal comma and needs the second choice.
5. Click **Download CSV**.

![Export of 51 deals with the choice of the view, the columns and the program](../../../assets/screens/export.png)

The file has the same deals as the list, and only those you may see. **People on this deal** makes three columns: the primary contact,
their email address and the other people. Email addresses are there only for contacts you may see. Notes, tasks and files aren't exported.

## Change many deals in Excel

1. Export the deals. Keep **Mautic deal ID** and **Deal Name** ticked, the import needs both.
2. Change the values in Excel. Don't touch the column with the ID.
3. Save the file as CSV UTF-8 and import it.
4. In the preview **To update** should show the number of your deals and **New** should be 0. If it isn't, stop and check the column with
   the ID.

:::caution
An import can't be undone. Before you change many deals, keep the exported file as a copy, and try with a few rows first.
:::

## Good to know

- An empty cell doesn't delete anything. To clear a value, open the deal and do it there.
- An import never removes people from a deal.
- Imported deals don't start [campaigns](/mautic-crm/docs/marketing/campaigns/), and their
  [source](/mautic-crm/docs/marketing/deal-sources/) comes only from the file.
- When you move a deal to another pipeline in the file, give its stage, too. Otherwise the row is an error.
- You can change only deals you may edit. Other rows are skipped with the reason.
- Files that weren't imported and files with skipped rows are deleted after 30 days, by the cron job `mautomic:import` or when somebody
  uploads the next file.
- A new deal without a value in a **Required** custom field is imported, with a warning in the preview.
- In an export, a text that looks like a formula gets an apostrophe at the beginning, so that Excel doesn't run it. The import removes it.

## Related pages

- [Move from HubSpot](/mautic-crm/docs/data/hubspot/)
- [Custom fields](/mautic-crm/docs/data/custom-fields/)
- [Users and permissions](/mautic-crm/docs/getting-started/users-and-permissions/)
