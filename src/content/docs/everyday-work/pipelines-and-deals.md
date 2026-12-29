---
title: Pipelines and deals
description: Move deals on the pipeline board, filter the deal list, save views, spot stuck deals and close a deal as won or lost.
---

A **deal** is one chance to sell something. A **pipeline** is the row of stages a deal goes through until you win or lose it. The board
shows where every deal is now, and the deal list helps you find the ones you need.

You set up pipelines and their stages once, in the [first setup](/mautic-crm/docs/getting-started/first-setup/).

## Work on the board

Open **CRM > Pipelines** and click a pipeline. The tab **Board View** shows one column for each stage, also for won and lost deals.

![Pipeline board with the columns Qualification, Discovery, Proposal, Negotiation and Won, and a card for every deal](../../../assets/screens/board.png)

- **Move a deal**: drag its card to another column. The change is saved at once.
- **Open a deal**: click its name.
- **Add a deal**: click **New Deal**. It starts in the first stage of this pipeline.
- **Change the pipeline**: choose another one in **Switch Pipeline**. You see this field when there is more than one active pipeline.

A card shows the name and the amount of the deal, the days in this stage, the expected close date, the company, the primary contact and
the owner. A close date that has passed is red. Won and lost deals have no days and no close date on their cards.

The top of each column shows the number of deals, the total of their amounts and the limit of days, if the stage has one. The newest
deals are first.

If a card goes back to its old column by itself, the change couldn't be saved. Reload the page and try again. You can't drag the cards of
deals that you have no permission to edit.

## Filter the board

Click **Only mine** to see the deals you own, or **Stuck** to see the ones that wait too long. For more, click **Filter**, choose what you
need and click **Show deals**.

![Open filter form above the board, with fields for the owner, company, expected close date and amount](../../../assets/screens/board-filters.png)

Every filter you use appears above the board with an x that removes it. **Clear filters** removes all of them. Numbers and totals in the
columns follow the filters. The filters are also in the address of the page, so you can send a colleague a link to the same view.

## Find deals in the list

**CRM > Deals** shows deals from all pipelines in one table. You can sort it by name, amount, expected close date and ID.

![Deal list with the tabs All deals, My open deals, Closing this month and Overdue, and the button Filter](../../../assets/screens/deals.png)

The tabs are ready-made views:

- **All deals**: everything you may view, also won and lost deals.
- **My open deals**: open deals that you own.
- **Closing this month**: open deals with an expected close date in this month.
- **Overdue**: open deals with an expected close date before today.

**Filter** has the same fields as on the board, and also **Pipeline**, **Stage**, **Status**, **Source** and your
[custom fields](/mautic-crm/docs/data/custom-fields/). To see your own deals here, choose **Me** in **Owner**.

### Save a view

When you use the same filters often, keep them as a tab:

1. Set the filters.
2. Click **Save view** and enter **Name of the view**. If you already have a view with this name, it gets the new filters.
3. Tick **Share with the team** if everyone should have this tab. Leave it empty to keep the view for yourself.

In a shared view everybody sees only the deals they may view. If its filter for the owner is **Me**, everybody sees their own deals.

To remove a view, open its tab and click **Delete view**. A shared view can be deleted only by the person who made it or by an
administrator.

## Search

Use the search above the deal list, or the search of Mautic at the top of every page. Both find a deal by its name, by the name of its
company, and by the name or email address of its primary contact. They don't look at the other people on the deal, notes or files.

## Spot stuck deals

A deal is **stuck** when it has been in its stage for as many days as the limit of this stage, or longer. The card then shows a warning,
for example "25 days, limit 21". The deal list and the page of the deal show it, too.

![Board with the filter Stuck: three deals, each with a red warning about the days in the stage and the limit](../../../assets/screens/board-stuck.png)

Set the limit in **Limit (days)** of each stage when you edit the pipeline. A stage without a limit never has stuck deals. The days start
again when the deal moves to another stage. Editing the deal doesn't change them.

## Close a deal

To win a deal, drag its card to the column of the won stage, or click this stage on the page of the deal.

To lose it, do the same with the lost stage. A window asks why:

![Window that asks for the lost reason and a comment, with the buttons Mark as lost and Cancel](../../../assets/screens/lost-dialog.png)

Choose **Lost reason**, add **Comment** if you want, and click **Mark as lost**. **Cancel** leaves the deal where it was. The reasons are
later on the [dashboard](/mautic-crm/docs/everyday-work/dashboard-and-goals/), so you can see what costs you the most deals. You edit the
list of reasons in **CRM Settings > Lost Reasons**. If the list is empty, the window doesn't require a reason.

The date of winning or losing is set by itself, to the moment you move the deal. The expected close date stays as it was.

### Reopen a deal

Move the deal back to an open stage. This removes the date it was closed, the lost reason and the comment. If you may need them later,
copy them to a note first.

## Good to know

- **The total of a column adds up all currencies.** If a stage has deals in EUR and USD, its total is one number without a currency, and
  you shouldn't rely on it. The amount on each card is right. The dashboard never mixes currencies.
- The board shows only active deals. The deal list also shows deals that somebody switched off in the form of the deal or with
  the switch by the name.
- A saved view keeps the filters, not the text in the search field. Opening a tab clears the search.
- **Only mine** and **Me** mean deals where you are the **Owner**. The search command `is:mine` is different: it finds deals that you
  added, also when somebody else owns them.
- Days count from midnight to midnight in the time zone of your Mautic account. For imported deals they start on the day of the import.
- A deal closed by a [campaign](/mautic-crm/docs/marketing/campaigns/) or through the [REST API](/mautic-crm/docs/integrations/rest-api/)
  may have no lost reason. It counts as **No reason given**.
- A campaign can react to a move and move the deal further at once. The card then goes to the new column by itself.

## Related pages

- [Deal page](/mautic-crm/docs/everyday-work/deal-page/)
- [Dashboard and goals](/mautic-crm/docs/everyday-work/dashboard-and-goals/)
- [Import and export](/mautic-crm/docs/data/import-and-export/)
- [Users and permissions](/mautic-crm/docs/getting-started/users-and-permissions/)
