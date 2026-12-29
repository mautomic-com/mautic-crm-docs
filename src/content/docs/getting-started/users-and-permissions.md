---
title: Users and permissions
description: Who sees which deals, tasks and notes in Mautomic CRM, what each permission opens, and two example roles to copy.
---

The CRM uses the users and roles of Mautic. A role decides what a person may see and change. After the installation only administrators
can use the CRM, so give the permissions to your other roles.

## Give permissions to a role

1. Click the gear at the top right and choose **Roles**.
2. Open the role of your salespeople, or create a new one.
3. Open the tab **Permissions** and find **Mautomic CRM Permissions**.
4. Tick the permissions and save.

A role with **Has full system access** may do everything, and you can't limit it. Use it only for administrators.

## Own and others

Most permissions come in pairs, such as **View Own** and **View Others**. "Own" means:

- **Deals, tasks and task queues**: those you are the owner of. For a task this is the person in **Assigned To**. When there is no
  owner, the record belongs to the person who created it.
- **Notes**: those you wrote.

If you assign your deal to a colleague, it becomes theirs. Without **View Others** you don't see it any more.

:::caution
A deal created by a [campaign](/mautic-crm/docs/marketing/campaigns/) can be without an owner, for example when its contact has none. Only
people with **View Others** see it, until somebody sets the owner.
:::

## What each permission opens

### Deals, tasks and notes

The groups are **Deals - User has access to**, **Tasks - User has access to** and **Notes - User has access to**.

| Permission | Deals | Tasks | Notes |
|---|---|---|---|
| **View Own**, **View Others** | **CRM > Dashboard**, **CRM > Deals**, deals on the board and on pages of contacts and companies, their files | **CRM > Tasks**, **CRM > Task Queues**, the widget **My tasks** | Notes on pages of deals and contacts |
| **Edit Own**, **Edit Others** | Changing a deal, moving it to another stage, its people and files | Changing a task, completing and snoozing it | Changing a note |
| **Create** | New deals, a copy of a deal, import of deals | New tasks and queues | New notes |
| **Delete Own**, **Delete Others** | Deleting deals | Deleting tasks and queues | Deleting notes |
| **Publish Own**, **Publish Others** | The switch next to the name on the list of deals | Not used on any page | Not used on any page |
| **Full** | All of the above | All of the above | All of the above |

A person without **View Others** sees numbers only of their own deals on the dashboard and on the board.

### The other groups

| Group | Permission | What it opens |
|---|---|---|
| **Pipelines - User has access to** | **View** | **CRM > Pipelines** and the board. On it people see only the deals they may view. |
| | **Create**, **Edit**, **Delete** | Adding, changing and deleting pipelines with their stages. |
| **CRM settings - User has access to** | **Edit** | **CRM Settings** in the menu under the gear, with **General**. Without it the other settings aren't in the menu either. |
| | **Create**, **Delete** | Adding and deleting mailboxes, deal fields and lost reasons. |
| **Export of deals - User has access to** | **Enable** | The button **Export** on the list of deals. The file has only deals which the person may view. |
| **Setting sales goals - User has access to** | **Enable** | Setting goals of all people on the dashboard. |
| **Shared inbox - User has access to** | **Enable** | **CRM > Inbox** with all messages of all connected mailboxes. |

## Example: salesperson

Works with their own deals and answers customers from the shared inbox.

| Group | Tick |
|---|---|
| **Deals - User has access to** | **View Own**, **Edit Own**, **Create** |
| **Tasks - User has access to** | **View Own**, **Edit Own**, **Create**, **Delete Own** |
| **Notes - User has access to** | **View Own**, **Edit Own**, **Create**, **Delete Own** |
| **Pipelines - User has access to** | **View** |
| **Shared inbox - User has access to** | **Enable** |

If salespeople should see notes which others wrote on their deals, add **View Others** for notes.

## Example: sales manager

Sees the work of the whole team, sets goals and takes care of the pipelines.

| Group | Tick |
|---|---|
| **Deals - User has access to** | **Full** |
| **Tasks - User has access to** | **Full** |
| **Notes - User has access to** | **View Own**, **View Others**, **Edit Own**, **Create**, **Delete Own** |
| **Pipelines - User has access to** | **View**, **Edit**, **Create** |
| **CRM settings - User has access to** | **View**, **Edit**, **Create** |
| **Export of deals - User has access to** | **Enable** |
| **Setting sales goals - User has access to** | **Enable** |
| **Shared inbox - User has access to** | **Enable** |

## Permissions for contacts

Both roles also need permissions from **Contact Permissions**, in the group **Contacts - User has access to**:

- **View Own** or **View Others**: a deal can be linked only to contacts and companies which the person may view.
- **Create**: needed to add a new person to a deal by email address, and to make a contact from a message in the inbox.

Contacts from forms usually have no owner. A person with only **View Own** doesn't find them.

## Good to know

- The menu **CRM** appears for people who may view deals, pipelines or tasks, or use the inbox.
- Mautic ticks what a permission needs by itself. For example, **Edit Others** also gives **View Others**.
- An email linked to a deal is visible to everybody who may open this deal, also without access to the inbox.
- A shared task queue can be used by everybody who may view tasks.
- Without the permission for goals, people still see goals: with **View Others** those of everybody, otherwise only their own.
- **Publish Own** looks at who created the record, not at its owner. This is how Mautic checks it.
- Keys for the [MCP server](/mautic-crm/docs/integrations/mcp-server/) have no permission of their own. When assistants are allowed, everybody who
  uses the CRM can make a key, and it shows only what this person may see.
- Tasks and notes are imported in **CRM Settings > Move from HubSpot**. This needs **Edit** for the CRM settings and **Create** for tasks
  and notes.

## Related pages

- [First setup](/mautic-crm/docs/getting-started/first-setup/)
- [Troubleshooting](/mautic-crm/docs/getting-started/troubleshooting/)
- [Inbox](/mautic-crm/docs/everyday-work/inbox/)
- [Files, backups and privacy](/mautic-crm/docs/administration/files-backups-privacy/)
