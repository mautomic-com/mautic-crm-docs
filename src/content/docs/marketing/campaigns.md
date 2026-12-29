---
title: Campaigns
description: Start a Mautic campaign when a deal reaches a stage, and let campaigns create deals, create tasks and move deals for you.
---

Campaigns connect marketing with sales. A deal that reaches a stage can start a campaign, and a campaign can create a deal, give a
salesperson a task or move a deal. You build all of it in the campaign builder of Mautic.

## Start a campaign from a stage

Use this when the same thing should happen each time a deal gets to a stage, for example a series of emails after a proposal.

1. Create the campaign in **Campaigns** and turn on **Active**. Mautic asks for a contact source in every campaign. If only the stage
   should start it, choose an empty segment there.
2. Open **CRM > Pipelines** and edit the pipeline.
3. Next to the stage choose the campaign in **Add to campaign**.
4. Below it choose who is added: **Primary contact** or **All on the deal**.
5. Save the pipeline.

![Form of a pipeline where the stage Proposal adds the primary contact to the campaign Proposal follow-up](../../../assets/screens/pipeline-form.png)

People are added at once when a deal reaches the stage, no matter if somebody moved it, a campaign moved it or a new deal starts there.
The first steps of the campaign run with the next cron job.

- Deals that are already at the stage when you choose the campaign are not affected. Imported deals don't start campaigns either.
- The contact stays in the campaign when the deal moves on.
- Somebody who has already been in the campaign starts again only when the campaign has **Allow contacts to restart the campaign** turned
  on and a person moved the deal, not another campaign.
- Somebody you removed from the campaign by hand is not added back.

## Actions and the decision

In the campaign builder you find three actions and one decision of the CRM.

| Name | Kind | What it does |
|---|---|---|
| **Create deal** | Action | Creates a deal with the contact as its primary contact. |
| **Create task** | Action | Creates a task about the deal, by default for its owner. |
| **Move deal** | Action | Moves the deal of the contact to another stage. |
| **Deal stage changed** | Decision | Waits until a deal of the contact moves to a stage. |

### Create deal

![Settings of the action Create deal with a name made of the contact's company, an amount, a pipeline and a stage](../../../assets/screens/campaign-create-deal.png)

| Field | What to enter |
|---|---|
| **Deal Name** | Required. It can have contact fields, see below. |
| **Description** | Optional text. Contact fields don't work here. |
| **Amount** | Optional. |
| **Currency** | Optional, three letters, such as EUR. When it is empty, the deal gets the currency that most of your deals have. |
| **Owner** | **Owner of the contact** by default. You can also choose a user or **Nobody**. |
| **Pipeline** | Required. |
| **Stage** | Optional. **-- First stage of pipeline --** is the default. If you choose a stage of another pipeline, the deal starts at the first stage of the pipeline you chose. |

Contact fields in the name are written as `{contactfield=firstname}`. You can use the alias of every contact field, for example
`{contactfield=lastname}`, `{contactfield=company}` or `{contactfield=email}`. If the contact has no value there, nothing is put in.

The new owner gets a notification in Mautic, one for all deals of the same run. If the contact has no owner, the deal has none either, and
people who may see only their own deals don't see it. The deal has no company and no close date, and its
[source](/mautic-crm/docs/marketing/deal-sources/) is the name of the campaign.

:::note
Campaigns made before version 1.0.13-beta keep creating deals without an owner. To change it, open the action and choose **Owner**.
:::

### Create task

| Field | What to enter |
|---|---|
| **Task Title** | Required. Contact fields work here, too: `Call {contactfield=firstname} about the proposal`. |
| **Due, days after this step** | Required, 1 by default. 0 means the end of the same day. The task is always due at the end of a day, in the time zone of the person who gets it. |
| **Assign to** | **Owner of the deal** or a chosen user. Without a deal, or when it has no owner, the task goes to the owner of the contact. When there is none either, nobody is assigned. |
| **Priority** | **Normal** by default. |
| **Deal from pipeline** | **Any pipeline** by default. Choose one if a contact can have deals in several. |

If the contact has no open deal, the task is still created. It is then only about the contact.

### Move deal

It has one field, **Move to**. The deal must be open and in the pipeline of the chosen stage. Deals that are won or lost stay where they
are, and a campaign can't move a deal to another pipeline.

When there is nothing to move, the campaign goes on, and its log says why, for example: "Nothing was moved: there is no open deal in the
pipeline "New Business"."

### Deal stage changed

![Settings of the decision Deal stage changed that waits for a move to the stage Proposal from any stage](../../../assets/screens/campaign-decision.png)

| Field | What to enter |
|---|---|
| **Moved to** | Required. The stage you wait for. |
| **From** | Optional. **Any stage** by default. |
| **All people on the deal** | **No**: only the primary contact goes on. **Yes**: everyone on the deal who is in this campaign. |

The decision reacts at once when a deal moves. The contact must already be in the campaign at that moment. A new deal that starts at the
stage is not a move, so the decision doesn't react to it. To catch new deals, too, start the campaign
[from the stage](#start-a-campaign-from-a-stage).

## Which deal an action works with

A contact can have several deals. **Create task** and **Move deal** choose one in this order:

1. The deal from the nearest decision **Deal stage changed** above the action, also when the action runs days later.
2. The deal that brought the contact into this campaign from a stage.
3. The newest open deal of the contact, in the pipeline of the action. The contact can be anyone on that deal, not only the primary one.

In the first two cases the campaign never takes another deal instead, even when that one was deleted.

## Example: follow up after a webinar

You have a segment **Webinar guests**. Each guest should become a deal. A salesperson should call when the deal gets to the stage
Proposal, and find out what is missing when it doesn't get there within 7 days.

![Campaign that creates a deal, checks if it moved to Proposal and creates one of two tasks](../../../assets/screens/campaign-builder.png)

1. Set the owner of the contacts in the segment. They become the owners of the new deals and get the tasks.
2. Create the campaign **Webinar follow-up** with the segment **Webinar guests** as its contact source.
3. Add the action **Create deal**. As **Deal Name** enter `{contactfield=company} website`, and choose the pipeline and its first stage.
4. Below it add the decision **Deal stage changed** and choose the stage Proposal in **Moved to**.
5. On the green side add the action **Create task**: "Call `{contactfield=firstname}` about the proposal", due 2 days after this step.
6. On the red side add another **Create task**: "Ask what is missing". Set it to run 7 days later in **Execute this event...**.
7. Turn on **Active** in the campaign and save it.

With the next cron jobs each guest gets a deal at the first stage. When a salesperson moves a deal to Proposal, its primary contact goes
to the green side at once and the task appears. For the others the second task is created after 7 days.

## Cron jobs

Campaigns need three commands of Mautic: `mautic:segments:update`, `mautic:campaigns:rebuild` and `mautic:campaigns:trigger`. You probably
run them already. How to check and set them is in [Cron jobs](/mautic-crm/docs/getting-started/cron-jobs/).

## Good to know

- **Protection against loops.** Two campaigns could move a deal back and forth forever. So campaigns make the same move of a deal, from
  one stage to the same other stage, only once. They can do it again after a person moves the deal. The log of the campaign says when
  a move was refused.
- **Create deal** creates a new deal each time it runs. A contact who starts the campaign again gets a second deal.
- Actions after **Create deal** don't remember that deal. They take the newest open deal of the contact, which is normally the same one.
- The timeline on the page of a deal shows which campaign moved it.
- A stage adds nobody while **Active** is off in its campaign. The form of the pipeline then shows "(unpublished)" after the name of the
  campaign.

## Related pages

- [Segments](/mautic-crm/docs/marketing/segments/)
- [Pipelines and deals](/mautic-crm/docs/everyday-work/pipelines-and-deals/)
- [Tasks](/mautic-crm/docs/everyday-work/tasks/)
