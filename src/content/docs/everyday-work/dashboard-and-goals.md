---
title: Dashboard and goals
description: What every number and chart on the sales dashboard counts, what it leaves out, and how goals for each person are measured.
---

**CRM > Dashboard** shows how sales are going: what is open, what was won and lost, and how close everybody is to their goal. If a number
looks wrong, find it below. Usually it counts something slightly different from what you expect.

![Sales Dashboard with seven numbers at the top, the goals of the team, charts and the table of top deals](../../../assets/screens/dashboard.png)

## Which deals are counted

These rules are the same for the whole dashboard:

- **Your permissions.** You see only the deals you may view. If you may view only your own, the page says "These numbers cover only your
  own deals." Your own deals are those you own, and those you added that nobody owns. Two people can therefore see different numbers.
- **One currency.** Amounts in different currencies are never added together. At first you see the currency that most deals have. When
  there are more, a list at the top lets you change it, and a note says how many deals are left out. Deals without a currency are
  a group of their own, **no currency**.
- **The pipeline.** **All Pipelines** counts all of them. Choose one at the top to see only its deals.
- **Active deals.** Deals that somebody switched off aren't counted, although the deal list shows them.

Amounts are rounded to whole numbers. A deal without an amount counts as a deal, but adds nothing to a value.

Two things work differently: the number of stuck deals covers all currencies, and [goals](#goals) cover all pipelines and have currencies
of their own.

## Which date is used

Won and lost deals belong to the day they were **moved to a won or lost stage**, not to their expected close date. A deal expected in May
and won in June counts in June.

- When you reopen a deal, it disappears from the won or lost numbers, also from past months.
- When you change the amount of a won deal, the month it was won in changes, too.
- For [imported](/mautic-crm/docs/data/import-and-export/) deals it is the date they were closed on in the file or, if the file doesn't
  have it, their expected close date.

## The numbers at the top

| Number | What it counts | Period |
| --- | --- | --- |
| **Open Deals** | Deals in open stages: how many, and their value | Now, with any expected close date |
| **Weighted Pipeline** | Open deals, each amount multiplied by the probability of its stage | Now, with any expected close date |
| **Won This Month** | Won deals: how many, and their value | Since the 1st of this month |
| **Lost This Month** | Lost deals: how many, and their value | Since the 1st of this month |
| **Win Rate** | Won deals as a share of all deals won and lost, by number, not by value | Since the 1st of this month |
| **Avg Deal Size** | Average amount of won deals. Deals without an amount are left out | All time |
| **Avg Sales Cycle** | Average days from adding a won deal to Mautic to winning it | All time |

**Weighted Pipeline** is a careful estimate of what the open deals are worth. A deal of 10,000 in a stage with a probability of 20% adds
2,000. The probability belongs to the stage, in **Probability (%)** of the pipeline. You can't set it for one deal.

**Win Rate** starts from zero every month. On the first days it is 0% until something is won, and one lost deal changes it a lot.

**Avg Sales Cycle** starts on the day the deal was added to Mautic. Deals added late, or imported, can make it shorter than it really is.

## Charts and tables

### Open Pipeline by Stage

The number and full value of open deals in each stage, not weighted. Stages without deals aren't shown. Point at a bar to see the
probability of the stage.

### Won per Month

The value of deals won in each of the last 12 calendar months, this one included. The "k" means thousands. Point at a bar to see the exact
value and the number of deals.

### Won Deals by Source (Last 12 Months)

The same won deals as in **Won per Month**, divided by where they [came from](/mautic-crm/docs/marketing/deal-sources/). The eight sources
with the highest value have their own bars. The rest are together in **Other sources**. **Unknown** means that the deal has no source.

![Won deals by source: five sources with the number and value of deals, and the total below](../../../assets/screens/dash-sources2.png)

### At-Risk Deals

Open deals with an expected close date **before today**, up to 10, those waiting the longest first. A deal that should close today isn't
there yet. A deal without a close date never is.

This isn't the same as a [stuck](/mautic-crm/docs/everyday-work/pipelines-and-deals/) deal, which is too long in one stage. To see all
deals after their date, open **CRM > Deals** and the tab **Overdue**.

### Average Time in Stage (Last 12 Months)

How many days deals stayed in a stage before they left it, for every move in the last 12 calendar months, this one included. It helps you
choose the limit of days for each stage.

![Average time in stage: four stages with days, the number of deals and their limits, and a link to three stuck deals](../../../assets/screens/dash-stage-times.png)

- Deals that are still in the stage aren't counted, even if they have been there for months.
- A deal that left the same stage twice is counted twice.
- A deal moved to another pipeline no longer counts in the old one.

The link below, for example "3 stuck deals", opens the list of deals that are over the limit of their stage now.

### Top Deals

The 10 open deals with the highest amounts.

### Why Deals Were Lost (Last 12 Months)

How often each reason was chosen, as a share of the number of lost deals, not of their value. **No reason given** means deals closed
without one, for example by a campaign.

Here 12 months are counted to the day. On June 15 the chart starts on June 15 of last year, while the other charts start on July 1.

### Recent Activity

The 10 deals that were changed last, in any stage.

## Goals

A goal says how much a person should win in a month, a quarter or a year. The dashboard compares it with what they have won.

![Goals of a team for this quarter: a bar for the team and for each person, with the percentage and the amount to go](../../../assets/screens/dash-goals.png)

### Set goals

1. On the dashboard click **Set goals**, or **Edit goals** if there are some. You need the
   [permission](/mautic-crm/docs/getting-started/users-and-permissions/) to set sales goals.
2. Enter **Goal**, **Currency** and **Period** for each person. Leave the amount empty for people without a goal.
3. Click **Save**.

![Form of goals with an amount, currency and period for each of four people](../../../assets/screens/goals-form.png)

A person has one goal at a time. A new goal starts this month, and earlier months keep the one they had. The first goal of a person also
applies to the months before it.

### How goals are counted

Choose the period above the goals: this or last month, quarter or year. These are calendar periods. A goal for another period is divided
or multiplied evenly: 90,000 every quarter is 30,000 a month and 360,000 a year.

- **What counts as won**: deals won in this period in the currency of the goal, from **all pipelines**. A deal counts for its owner, or for
  the person who added it if nobody owns it.
- **Other currencies** aren't counted. A note under the bar says how much was won in them.
- **"Expected from open deals"** is what open deals may still bring: their amounts multiplied by the probability of the stage. It covers
  deals with an expected close date before the end of the period, also those already late. Deals without a close date aren't included.
- **Team** adds up all people with a goal in the same currency. Deals of people without a goal aren't in it.

If you may view only your own deals, you see only your own goal.

## Good to know

- If a sum here is different from the total of a column on the board, check currencies first. The board adds all of them together.
- When the number of deals differs from the deal list, look for inactive deals and deals in other currencies.
- When you change the pipeline or the currency, the goals go back to **This month**.
- For deals closed in old versions of the plugin, which didn't save the date yet, it is the date of the last change of stage, or of the
  last change of the deal.

## Related pages

- [Pipelines and deals](/mautic-crm/docs/everyday-work/pipelines-and-deals/)
- [Where deals come from](/mautic-crm/docs/marketing/deal-sources/)
- [Import and export](/mautic-crm/docs/data/import-and-export/)
- [Ask Claude](/mautic-crm/docs/integrations/ask-claude/)
