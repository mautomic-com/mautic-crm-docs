---
title: First setup
description: Set up Mautomic CRM in the right order. Pipeline and stages, currency, lost reasons, general settings and your first deal.
---

After the installation the CRM is empty: it has no pipeline and no deals. This page takes you from there to your first deal. Do it as
an administrator of Mautic, before you invite your salespeople.

## 1. Write down your stages

A **pipeline** is the way a deal goes from the first talk to a signed contract, or to a refusal. **Stages** are the steps on this way.
Each deal is always in one stage.

Start with four to six stages which your team already uses in talks. An example:

| Stage | Probability | Limit in days | Type |
|---|---|---|---|
| Qualification | 10 | 14 | Open |
| Discovery | 25 | 21 | Open |
| Proposal | 50 | 14 | Open |
| Negotiation | 75 | 21 | Open |
| Won | 100 | | Won |
| Lost | 0 | | Lost |

Stages of the CRM are something else than **Stages** in the main menu of Mautic. Those describe contacts, these describe deals.

## 2. Create the pipeline

1. Go to **CRM > Pipelines** and click **New**.
2. Fill in **Pipeline Name**, for example "New Business".
3. Set **Default Pipeline** to **Yes**. New deals then start in this pipeline.
4. Click **Add Stage** and fill in the row. Do this for each stage.
5. Save.

![Form of a pipeline with six stages, each with its order, probability, limit in days, type and campaign](../../../assets/screens/pipeline-form.png)

What the columns mean:

| Column | What it does |
|---|---|
| **Stage Name** | The name on the board and on the page of a deal. |
| **Order** | The place of the stage, from the lowest number. A new deal starts in the first stage. |
| **Probability (%)** | How likely it is that a deal from this stage will be won. The forecast on the dashboard counts this part of the amount: a deal of 10,000 at 25% counts as 2,500. |
| **Limit (days)** | After this many days in the stage the deal is stuck. It gets a warning, and the filter **Stuck** finds it. Leave it empty for no warning. |
| **Type** | **Open** for deals in progress, **Won** and **Lost** for the end. |
| **Add to campaign** | Adds the people of the deal to a campaign when the deal reaches this stage. Leave **None** for now and see [Campaigns](/mautic-crm/docs/marketing/campaigns/) later. |

:::caution
Give each pipeline a stage of the type **Won** and a stage of the type **Lost**. The name isn't enough. The CRM knows only from the
type that a deal has ended, and the results on the dashboard depend on it.
:::

## 3. Check the lost reasons

When somebody moves a deal to a lost stage, the CRM asks why. After a few months the answers show what to improve.

1. Click the gear at the top right and choose **CRM Settings**.
2. Open **Lost Reasons**. Five reasons are there from the start.
3. Change them, or click **New** to add your own. **Order** decides which comes first in the list.

![List of lost reasons in the CRM settings: price too high, chose a competitor, no budget, no response and bad timing](../../../assets/screens/lost-reasons.png)

If you don't want a reason any more, switch it off instead of deleting it. Deals lost for a deleted reason show "No reason given".

## 4. Look at the general settings

In **CRM Settings > General** you find:

- **Allowed file types** and **Largest file (MB)**: what can be attached to a deal. The server has its own limit, which is shown below
  the field. If it is too low, ask the person who takes care of your server.
- **Allow assistants to read the CRM**: off at first. Read [MCP server](/mautic-crm/docs/integrations/mcp-server/) before you turn
  it on.

If your deals need information that has no field, such as a contract number, add it in **Deal Fields**. See
[Custom fields](/mautic-crm/docs/data/custom-fields/).

## 5. Add your first deal

1. Go to **CRM > Pipelines** and click the name of your pipeline. Its board opens.
2. Click **New Deal**.
3. Fill in **Deal Name** and **Amount**.
4. In **Currency** type three letters, for example EUR. The next deals get the currency which most of your deals have.
5. In **Primary contact** and **Company** type a part of a name and choose from the list. They must already be in Mautic.
6. Check **Stage** and **Owner**. You are the owner unless you choose somebody else.
7. Save. The page of the deal opens.

Go back to the board: the deal is there as a card, and you can drag it to the next stage.

## 6. Prepare the CRM for the team

- Set up the [cron jobs](/mautic-crm/docs/getting-started/cron-jobs/). Without them there are no reminders.
- Give your people [permissions](/mautic-crm/docs/getting-started/users-and-permissions/). Only administrators have them from the start.
- [Import](/mautic-crm/docs/data/import-and-export/) the deals you already have, or
  [move from HubSpot](/mautic-crm/docs/data/hubspot/).
- Connect the mailbox of the team to the [inbox](/mautic-crm/docs/everyday-work/inbox/), if you want to answer customers from the CRM.

## Good to know

- There is no setting for the currency. Each deal has its own, and the dashboard never adds up different currencies.
- Only one pipeline is the default one. If you choose another, the previous one is switched off as the default.
- You can have several pipelines, for example for new customers and for renewals. Each has its own stages.
- A stage with deals can't be removed, and a pipeline with deals can't be deleted. Move the deals first.
- When at least one lost reason is switched on, people have to choose one. When all are switched off, nobody is asked.

## Related pages

- [Pipelines and deals](/mautic-crm/docs/everyday-work/pipelines-and-deals/)
- [Users and permissions](/mautic-crm/docs/getting-started/users-and-permissions/)
- [Dashboard and goals](/mautic-crm/docs/everyday-work/dashboard-and-goals/)
