---
title: Deal sources
description: See which campaigns and channels bring won deals. Where the source of a deal comes from and how to tag your links.
---

The source of a deal says what brought it: a campaign, a newsletter, an ad or a recommendation. With it you see which marketing brings
won deals, and not only clicks.

## Where the source comes from

The CRM fills in **Source** by itself when a deal is created. It takes the first of these that it knows:

1. **What you entered.** A source written by hand always stays.
2. **The campaign.** A deal created by the action **Create deal** gets the name of the campaign, for example "Spring webinar (campaign)".
3. **UTM tags of the primary contact.** The CRM takes the latest ones and writes the source and the medium, for example "google / cpc".
4. Otherwise the source is **Unknown**.

UTM tags are words added to the address of a link, such as `utm_source=google`. Mautic saves them with the contact who comes to your page
through this link.

After that the source never changes by itself. You can change it at any time in the form of the deal. The field suggests sources you
already use, so choose one of them when it fits.

## Tag your links

A link with UTM tags looks like this:

```text
https://www.example.com/offer?utm_source=newsletter&utm_medium=email
```

| Tag | What it says | Examples |
|---|---|---|
| `utm_source` | Where the person came from | `google`, `linkedin`, `newsletter` |
| `utm_medium` | The kind of channel | `cpc`, `social`, `email` |

1. Check that your website has the tracking code of Mautic. Landing pages made in Mautic are tracked by themselves.
2. Add both tags to the links in your ads, posts and in the profiles of your company.
3. For emails sent from Mautic, fill in **UTM tags** in the email. Mautic then adds them to its links.
4. Always write the same thing in the same way. "Google / cpc" and "google / cpc" are two sources in your results.

Other tags, such as `utm_campaign`, can stay in your links. Mautic saves them, but the source of a deal has only the two above.

## See the results

**CRM > Dashboard** has the chart **Won Deals by Source (Last 12 Months)**. The sources are sorted by the value of won deals.

![Chart of won deals by source: newsletter, LinkedIn, two campaigns and Google ads, with the number of deals and their value](../../../assets/screens/dash-sources2.png)

It shows one currency and, if you choose one, one pipeline. When there are many sources, the smaller ones are added up in one row.

You find the source also in other places:

- on the page of a deal, in **About this deal**,
- on the list **CRM > Deals**, where **Filter** has the field **Source**. Choose **Unknown** there to find deals you should complete,
- in the [export](/mautic-crm/docs/data/import-and-export/), as a column.

![Filters of the list of deals, with the field Source in the second row](../../../assets/screens/deals-filters.png)

## Good to know

- Only the primary contact at the moment of creating the deal counts. If you add the contact later, the source stays **Unknown**.
- The **latest** tags count, not the first ones. Somebody who found you through an ad and later clicked a newsletter counts for the
  newsletter.
- In an [import](/mautic-crm/docs/data/import-and-export/) the source comes only from the column **Source** in the file. Without it the
  source is **Unknown**, also when the contact has UTM tags.
- Deals from before the update that added sources are **Unknown**.
- When you rename a campaign, deals it has already created keep its old name.
- The board has no filter for the source. Use the list of deals.

## Related pages

- [Campaigns](/mautic-crm/docs/marketing/campaigns/)
- [Dashboard and goals](/mautic-crm/docs/everyday-work/dashboard-and-goals/)
- [Import and export](/mautic-crm/docs/data/import-and-export/)
