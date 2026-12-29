---
title: Deal page
description: Everything about one deal in one place - people and their roles, tasks, files, notes, emails and the history of stages.
---

The page of a deal answers three questions: where the deal is, who is on it, and what happened so far. Open it by clicking the name of
a deal on the board or in **CRM > Deals**.

![Page of a deal with the amount, dates and stages at the top, tasks, files and the timeline on the left, and people on the right](../../../assets/screens/deal.png)

## What is on the page

- **At the top**: amount, expected close date, owner, primary contact and company. A closed deal also shows **Won on** or **Lost on**, and
  a lost one its reason and comment.
- **Stages**: click a stage to move the deal there. **Won** and **Lost** are at the end of the bar.
- **Open tasks**, **Files** and **Timeline** in the main part.
- **People on this deal** and **About this deal** on the side. The second one has the description, the pipeline, the days in this stage,
  the source and your custom fields.

To change the details, click **Edit**.

## People on the deal

Few deals depend on one person. Add everybody who has a say, and give each of them a role: **Decision maker**, **Champion**, **Finance**,
**User** or **Other**. A champion is the person who wants your offer to win and speaks for it inside their company.

![People on this deal: three people with their roles, and the form that adds another one](../../../assets/screens/deal-people.png)

To add somebody who is already in Mautic:

1. Click **Add a person**.
2. Find them in **Contact** by typing a name or an email address.
3. Choose **Role** and click **Add**.

### Add a new person by email

When the person isn't in Mautic yet, click **Add new** next to the field **Contact** and type their email address. Mautic checks it
right away:

- If there is no contact with this address, you can add the first and last name. **Create and add** makes a new contact and puts them on
  the deal.
- If the contact exists, you see their name, and this contact is added. You don't get a duplicate.
- If you see "You can't add this address", the contact exists, but you have no permission to view it. Ask your administrator.

You need the permission to create contacts in Mautic to see **Add new**.

### Primary contact

One person has the label **Primary**. The first person on a deal becomes primary by themselves. It matters more than the other roles:

- The search finds a deal by the primary contact only.
- The board and the lists show this person.
- Campaigns work with the primary contact, unless you choose there to include all people on the deal.

To change it, click **Edit** next to another person and then **Make primary**. In the same place you change a role with **Save role**, or
take a person off with **Remove from deal**. When you remove the primary contact while others are on the deal, you have to choose who
takes over.

## Timeline

The timeline is the story of the deal, the newest first: emails, notes, moves between stages, completed tasks and added files, with who
did it and when. The buttons above it show only one kind.

![Timeline of a deal with a file, emails, notes from a call and a meeting, a completed task and moves between stages](../../../assets/screens/deal-timeline.png)

- **Emails** come from the [inbox](/mautic-crm/docs/everyday-work/inbox/), from conversations linked to this deal.
- **Stages** also say when a campaign moved the deal.
- **Tasks** are the completed ones. Open tasks have their own table above.

### Notes

Write down what was said in a call or a meeting, so the whole team knows. Click **Add Note**, enter the text and choose **Type**:
**General**, **Call**, **Meeting** or **Email**. The type **Email** is only a label. It sends nothing.

The icons by a note edit and delete it.

## Tasks

**Add Task** opens a new task with this deal and its primary contact already filled in. Click the circle by a task to complete it. It
then moves to the timeline. More in [Tasks](/mautic-crm/docs/everyday-work/tasks/).

## Files

Drag quotes, contracts and other files to the field **Drop files here or choose from disk**. You can add several at once. Everybody who
may view the deal can download them. To add or delete files you need the permission to edit the deal.

One file can have up to 10 MB at first, and only common types are accepted, such as PDF, Word, Excel, pictures and ZIP. An administrator
changes both in **CRM Settings > General**. See [Files, backups and privacy](/mautic-crm/docs/administration/files-backups-privacy/).

## Copy a deal

When a customer orders something similar again, choose **Clone** from the menu next to **Edit**. You get the form of a new deal with the
same details, people and custom fields. Nothing is saved until you click **Save**.

Notes, tasks, files and emails stay only on the original. The stage is copied, too. If you copy a won deal, move the copy to an open
stage before you save it. Otherwise it counts as another deal won today.

## Deals on the page of a contact

The page of a contact in Mautic has the tab **CRM**. The number on it says how many open deals this person has.

![Tab CRM of a contact with their deals, emails, open tasks and latest notes, and buttons for a new deal, task and note](../../../assets/screens/contact.png)

- **Deals**: all deals this person is on, not only as the primary contact. Open ones are first.
- **Emails**: the latest 10 conversations from the inbox. You need the permission **Shared inbox** to see them.
- **Open Tasks**: tasks about this person or about their deals.
- **Latest CRM Notes**: the last five.

**New Deal**, **New Task** and **New Note** fill in this contact for you.

## Deals on the page of a company

The page of a company has the tab **Deals** with the number and value of open and won deals, a list of the open ones, and the button
**Won and lost deals** that shows the rest. Different currencies have separate totals.

![Tab Deals of a company with totals of open and won deals and a list of open deals](../../../assets/screens/company.png)

This tab needs Mautic 7.3 or newer.

## Good to know

- Deleting a deal also deletes its files. A deleted file can't be restored.
- Files are always downloaded. Mautic never opens them in the browser.
- The timeline also shows notes about the primary contact that aren't linked to any deal. That's why a note can appear on several deals of
  one person.
- You see only the notes and tasks that you may view, so a colleague may see a longer timeline.
- When you change **Primary contact** in the form of the deal, the previous one stays on the deal as one of its people.
- You can't leave **Primary contact** empty while there are people on the deal.

## Related pages

- [Pipelines and deals](/mautic-crm/docs/everyday-work/pipelines-and-deals/)
- [Tasks](/mautic-crm/docs/everyday-work/tasks/)
- [Inbox](/mautic-crm/docs/everyday-work/inbox/)
- [Where deals come from](/mautic-crm/docs/marketing/deal-sources/)
- [Custom fields](/mautic-crm/docs/data/custom-fields/)
