---
title: Reports
description: How to build your own reports about deals in Mautic, what the three data sources contain, and which deals each person sees in them.
---

The [dashboard](/mautic-crm/docs/everyday-work/dashboard-and-goals/) answers the usual questions about sales. For your own ones, such as
"won value by source this quarter" or "how many deals came to Proposal last month", build a report in **Reports** of Mautic. You can open
it, export it, have it sent by email and put its graphs on Mautic's dashboard.

## Choose the data source

In **Data Source** there are three in the group **CRM**. The dates at the top of a report mean something else in each:

| Data source | One row is | The dates are about |
|---|---|---|
| **Deals** | a deal | the day the deal was created |
| **Won and lost deals** | a closed deal | the day the deal was won or lost |
| **Stage changes of deals** | a move of a deal to another stage | the day of the move |

For questions about results, such as "won this quarter", choose **Won and lost deals**. In **Deals** you would miss the ones that were
created before the quarter.

## Example: won value by source

1. Open **Reports** and add a new report. Enter a name and choose the data source **Won and lost deals**.
2. On the tab **Data** move **Source** to the chosen columns.
3. Click **Add Filter** and choose **Outcome**, "is equal to", **Won**.
4. In **Group by** choose **Source**.
5. In **Calculated columns** click **Add function** and choose **SUM** and **Amount**.
6. On the tab **Graphs** choose the graphs you want, then save.

![Tab Data of a report: the columns Source and Currency, a filter by outcome, groups and the sum of the amount](../../../assets/screens/report-form.png)

The report adds the column **Currency** by itself, so that amounts in different currencies aren't added together.

![Report with the value of won deals for each source and currency, and a warning about the row Totals](../../../assets/screens/report-won-by-source.png)

## Example: where deals wait the longest

1. Choose the data source **Stage changes of deals**.
2. As columns and in **Group by** choose **From stage** and **Pipeline**.
3. In **Calculated columns** choose **AVG** and **Days in the previous stage**.

![Average days in each stage of two pipelines](../../../assets/screens/report-stage-times.png)

To see how many deals came to a stage, filter by **To stage** instead. Every row is one move.

## What a report can show

- **The deal**: name, amount, currency, pipeline, stage, outcome, owner, source, lost reason, dates, and your
  [custom fields](/mautic-crm/docs/data/custom-fields/).
- **The primary contact and the company** of the deal, with their fields.
- **The move**, only in **Stage changes of deals**: from which stage, to which, when, by whom or by which campaign, and the days in the
  previous stage. The other columns show the deal as it is now.
- **Graphs**: deals created and deals by stage in **Deals**, value of won deals, won and lost deals and lost deals by reason in **Won and
  lost deals**. **Stage changes of deals** has none.

## Who sees what

- Everybody sees in a report only the deals they may see in the CRM. Two people can open the same report and see different numbers.
- A report sent by email has the deals that both its **Owner** and the person who saved it last may see, whoever gets the message. It is
  empty when the owner was deleted or can't sign in any more.
- To make reports, people need Mautic's permissions in **Reports - User has access to**. Exporting a report needs Mautic's permission
  for that, not the one for the export of deals.

:::caution
A report too big for an email is kept in Mautic as a file, and everybody who may view the report can download it. Let people view the
reports of others only if they may see the same deals.
:::

Sending reports needs a [cron job](/mautic-crm/docs/getting-started/cron-jobs/) of Mautic.

## Good to know

- The row **Totals** adds up all rows, also in different currencies. The page of the report warns you, but an exported file doesn't. For a
  real total add a filter by **Currency**. For averages it shows the average of the rows, not of all deals.
- Deals that somebody switched off aren't in reports.
- The history of moves starts with version 1.0.8. An import adds no moves for new deals, so after you move from another CRM the report
  fills up as you work.
- A deal that came to the same stage twice has two rows, so its amount is added up twice, too.
- A deleted stage keeps the name it had. To find such moves, filter by **From stage** or **To stage** with "empty".
- In exported files sums have no cents.

## Related pages

- [Dashboard and goals](/mautic-crm/docs/everyday-work/dashboard-and-goals/)
- [Import and export](/mautic-crm/docs/data/import-and-export/)
- [Users and permissions](/mautic-crm/docs/getting-started/users-and-permissions/)
