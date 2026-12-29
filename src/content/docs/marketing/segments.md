---
title: Segments
description: Build Mautic segments from deals with filters for the pipeline, the stage and the amount, and know which people get in.
---

Segments are groups of contacts for your emails and campaigns. The CRM adds three filters, so you can write to people according to their
deals, for example to everyone with an open proposal.

## Create a segment from deals

1. Open **Segments**, create a segment or edit one, and go to the tab **Filters**.
2. In **Choose one...** find a filter of the CRM. They are in the list together with the fields of contacts.
3. Choose the operator and the value, and save.

![Segment with the filter Has deal at stage is equal to New Business > Proposal](../../../assets/screens/segment.png)

Contacts appear in the segment after the next run of the cron job `mautic:segments:update`. They leave it the same way when their deals
change. See [Cron jobs](/mautic-crm/docs/getting-started/cron-jobs/).

## The filters

| Filter | Value | Example |
|---|---|---|
| **Has deal in pipeline** | A pipeline | Everyone with a deal in the pipeline Partners gets the partner newsletter. |
| **Has deal at stage** | A stage, listed as "Pipeline > Stage" | Everyone at New Business > Proposal gets a customer story. |
| **Deal amount** | A number | Everyone with a deal over 10,000 gets an invitation to a dinner. |

### Operators for the pipeline and the stage

| Operator | Who gets in |
|---|---|
| **is equal to** | People with a deal in this pipeline or at this stage. |
| **is not equal to** | People without any such deal, also those without any deal at all. |
| **includes any of** | People with a deal in at least one of the chosen ones. |
| **excludes any of** | People without a deal in any of the chosen ones, also those without any deal at all. |
| **is empty** | People without any deal. |
| **is not empty** | People with any deal. |

### Operators for the amount

| Operator | Who gets in |
|---|---|
| **is equal to** | People with a deal of exactly this amount. |
| **is not equal to** | People without a deal of this amount. Somebody who has a deal with no amount doesn't get in. |
| **greater than**, **greater than or equal** | People with at least one deal above the amount. |
| **less than**, **less than or equal** | People with at least one deal below the amount. |
| **is empty** | People without any deal. It does not find deals with no amount. |
| **is not empty** | People with any deal, also with no amount. |

Mautic offers a few more operators for the amount, such as **starts with**. They are made for text and aren't useful here.

## Who is included

- **Everyone on the deal**, not only the primary contact.
- Deals of all owners count, no matter who builds the segment.
- Open, won and lost deals count alike. To leave out closed deals, choose the stages you want with **Has deal at stage** and
  **includes any of**.
- Deals with **Active** turned off don't count.

## Examples

**Customers of one pipeline.** **Has deal at stage** - **is equal to** - New Business > Won.

**Contacts who have never had a deal.** **Has deal in pipeline** - **is empty**. Add filters for points or visited pages to find people
worth a call.

**All open deals of a pipeline.** **Has deal at stage** - **includes any of** - all stages except those for won and lost deals.

**Leave customers out of a promotion.** **Has deal at stage** - **is not equal to** - New Business > Won, together with your other filters.

## Good to know

- Each filter is checked separately. With **Has deal at stage** and **Deal amount** in one segment, a person gets in also when one deal is
  at the stage and another one has the amount.
- The amount is compared as a number, without the currency. 10,000 EUR and 10,000 PLN are the same for the filter.
- There are no filters for the source, the owner, the close date or the custom fields of deals.
- When you turn off **Active** in a pipeline, segments keep it. It is at the end of the list with "(unpublished)" after its name.
- To react to a move of a deal at once, start a campaign from the stage instead. A segment waits for the cron job.

## Related pages

- [Campaigns](/mautic-crm/docs/marketing/campaigns/)
- [Pipelines and deals](/mautic-crm/docs/everyday-work/pipelines-and-deals/)
- [Cron jobs](/mautic-crm/docs/getting-started/cron-jobs/)
