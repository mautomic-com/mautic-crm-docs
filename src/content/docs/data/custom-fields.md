---
title: Custom fields
description: Add your own fields to deals, such as a contract number or a renewal date, and see where in the CRM you can use them.
---

Every company wants to know something else about its deals: a contract number, the number of users, the date of a renewal. Add a field for
it, and it appears in the form of every deal.

## Add a field

You need the permission for the CRM settings.

1. Click the gear at the top right, choose **CRM Settings** and then **Deal Fields**.
2. Add a new field.
3. Enter the **Field Label**, the name people see.
4. Choose the **Field Type**, and for the type **Select** enter the options in **Properties**.
5. Save.

![CRM Settings, where Deal Fields is the third item of the menu on the left](../../../assets/screens/settings.png)

| Setting | What it is for |
|---|---|
| **Field Label** | The name in the form, on the page of a deal and in files. |
| **Field Alias** | The name for programs, used by the API. Leave it empty and it is made from the label. Only letters without accents, digits and underscores. |
| **Field Type** | What can be entered, see below. |
| **Group** | Fields of the same group stand next to each other. The name of the group isn't shown. |
| **Order** | The order in a group, from the lowest number. |
| **Properties** | The options of a **Select** field, separated by a pipe: `Basic|Standard|Premium`. |
| **Required** | Marks the field in the form. See [Good to know](#good-to-know). |
| **Active** | Turn it off to hide the field. |

## Types of fields

| Type | For what | Example |
|---|---|---|
| **Text** | One line | Contract number |
| **Textarea** | Several lines | Special terms |
| **Number** | A number | Number of users |
| **Select** | One of your options | Plan |
| **Date** | A day | Date of the renewal |
| **Yes/No** | A switch | Contract signed |

## Where you use them

| Place | What you can do |
|---|---|
| Form of a deal | Fill them in, under the heading **Custom Fields**. |
| Page of a deal | See them in **About this deal**. Empty fields aren't listed. |
| List **CRM > Deals** | Use them in **Filter**. Numbers and dates have a range from and to. You can save the filters as a view. |
| [Import](/mautic-crm/docs/data/import-and-export/) | Fill them from a file. A column with the same name as the label is matched by itself. |
| [Export](/mautic-crm/docs/data/import-and-export/) | Take them as columns. |
| [REST API](/mautic-crm/docs/integrations/rest-api/) | Read and change them by their alias. |
| [Ask Claude](/mautic-crm/docs/integrations/ask-claude/) | An assistant sees them when it reads a deal. |

They don't work on the board, in the search, in filters of segments or in campaigns.

## Remove a field

:::caution
When you delete a field, its values in all deals are deleted, too. There is no way back without a backup.
:::

If you only want to hide a field, turn off **Active** in its settings. It disappears from the form, the page, the filters, the import and
the export, but the values stay. When you turn it on again, they are back.

If you want to keep the values outside Mautic, [export the deals](/mautic-crm/docs/data/import-and-export/) before you delete the field.

## Good to know

- **Required** only marks the field. The CRM doesn't stop you from saving a deal without it, and neither do the import, the API and
  campaigns. Agree with your team that the field has to be filled in.
- On the page of a deal a **Yes/No** field shows 1 for yes and 0 for no. The export has the words.
- When you rename an option of a **Select** field, deals keep the old text on their page. In the form the field is then empty, and saving
  the deal removes the old text. So change these deals with an export and an import right after you rename the option.
- Choose the type carefully at the start. When you change it later, values that don't fit the new type are empty in the form, and saving the
  deal then removes them.
- Don't change the alias when another program uses it through the API.

## Related pages

- [Pipelines and deals](/mautic-crm/docs/everyday-work/pipelines-and-deals/)
- [Import and export](/mautic-crm/docs/data/import-and-export/)
- [REST API](/mautic-crm/docs/integrations/rest-api/)
