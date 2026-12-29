---
title: REST API
description: Read and change deals, tasks, notes and pipelines from another program. Endpoints, fields, curl examples, permissions and errors.
---

This page is for developers. The CRM adds its records to the REST API of Mautic, so a form on your website, an invoicing program or a script
can create deals, move them and read the forecast.

## Authentication

It is the same as for the rest of Mautic's API.

1. In Mautic open **Configuration > API Settings** and turn on **API enabled?**.
2. For a user name and password also turn on **Enable HTTP basic auth?**. Otherwise use OAuth 2.
3. Create a separate Mautic user for your program, with a role that has only the permissions it needs.

How to sign in with each of them is in the
[developer documentation of Mautic](https://devdocs.mautic.org/en/latest/rest_api/authentication.html). A key for the
[MCP server](/mautic-crm/docs/integrations/mcp-server/) doesn't work here.

The examples use basic authentication and these two variables:

```bash
export MAUTIC="https://mautic.example.com/api"
export LOGIN="api-user:password"
```

## Endpoints

All addresses start with `/api`.

| Address | Record | Name of one | Name of a list |
|---|---|---|---|
| `/mautomic/deals` | Deals | `deal` | `mautomic_deals` |
| `/mautomic/tasks` | Tasks | `task` | `mautomic_tasks` |
| `/mautomic/notes` | Notes | `note` | `mautomic_notes` |
| `/mautomic/pipelines` | Pipelines with stages | `pipeline` | `mautomic_pipelines` |
| `/mautomic/task-queues` | Task queues | `taskQueue` | `mautomic_task_queues` |
| `/mautomic/deal-fields` | Custom fields of deals | `dealField` | `mautomic_deal_fields` |
| `/mautomic/forecast` | Numbers of the dashboard, only `GET` | | |

Each of them, except the forecast, has the same operations:

| Method and path | What it does |
|---|---|
| `GET /mautomic/deals` | List |
| `GET /mautomic/deals/{id}` | One record |
| `POST /mautomic/deals/new` | Create |
| `PATCH /mautomic/deals/{id}/edit` | Change only the fields you send |
| `PUT /mautomic/deals/{id}/edit` | Replace: fields you don't send are cleared, and a record that doesn't exist is created |
| `DELETE /mautomic/deals/{id}/delete` | Delete |
| `POST /mautomic/deals/batch/new` | Create many |
| `PATCH` or `PUT /mautomic/deals/batch/edit` | Change many |
| `DELETE /mautomic/deals/batch/delete` | Delete many |

For everyday changes use `PATCH`.

## Examples

### List deals

```bash
curl -u "$LOGIN" "$MAUTIC/mautomic/deals?limit=20&search=bakery"
```

The answer has the number of all matching deals in `total` and the deals in `mautomic_deals`.

### Create a deal

```bash
curl -u "$LOGIN" -X POST "$MAUTIC/mautomic/deals/new" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Maple Bakery website",
    "amount": "18500.00",
    "currency": "EUR",
    "pipeline": 1,
    "stage": 2,
    "contact": 45,
    "closeDate": "2027-02-10",
    "customFields": {"contract_number": "C-2027-014"}
  }'
```

The answer has the status 201 and the new record in `deal`. You find the IDs of pipelines and stages with `GET /mautomic/pipelines`.

### Move a deal

Send the ID of the new stage:

```bash
curl -u "$LOGIN" -X PATCH "$MAUTIC/mautomic/deals/12/edit" \
  -H "Content-Type: application/json" \
  -d '{"stage": 3}'
```

It is the same as a move on the board: it is written to the timeline and starts [campaigns](/mautic-crm/docs/marketing/campaigns/). If the
stage belongs to another pipeline, the deal moves there. If you send only a new `pipeline`, the deal goes to its first stage.

### Create a task

```bash
curl -u "$LOGIN" -X POST "$MAUTIC/mautomic/tasks/new" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Call about the proposal",
    "deal": 12,
    "dueDate": "2027-01-15 10:00",
    "priority": "high",
    "status": "open",
    "reminderType": "hour_before"
  }'
```

### Read the forecast

```bash
curl -u "$LOGIN" "$MAUTIC/mautomic/forecast?pipeline=1&currency=EUR"
```

## Fields

### Deal

Only `name` is required.

| Field | Value |
|---|---|
| `name`, `description` | Text |
| `amount` | Number |
| `currency` | Three letters, such as `EUR` |
| `pipeline`, `stage` | ID. Without them the deal goes to the first stage of the default pipeline. |
| `contact` | ID of the primary contact |
| `company` | ID of the company |
| `owner` | ID of the user. Without it a new deal belongs to the user of the API. |
| `closeDate` | Expected close date, `2027-02-10` |
| `source` | Text. Without it the CRM [fills it in](/mautic-crm/docs/marketing/deal-sources/) for a new deal. |
| `lostReason`, `lostComment` | ID of the reason and text, for a lost deal |
| `category` | ID of the category |
| `isPublished` | `true` or `false` |
| `customFields` | Object with aliases and values, such as `{"contract_number": "C-2027-014"}` |

The answer has these fields, too, but you can't set them:

| Field | Value |
|---|---|
| `customFieldValues` | Values of the custom fields. You send `customFields` and read `customFieldValues`. |
| `closedAt` | When the deal was won or lost |
| `stageSince` | Since when it has been at its stage |
| `externalId` | The ID from an import |

When you change `contact`, the previous one stays on the deal as one of its people. An empty `contact` removes the only person. If there are
others, you get an error, because one of them has to be the primary contact.

### Task

| Field | Value |
|---|---|
| `title` | Text, required |
| `description` | Text |
| `deal`, `contact`, `owner` | ID. Without `owner` a new task belongs to the user of the API. |
| `dueDate` | `2027-01-15 10:00` |
| `priority` | `low`, `normal`, `high`, `urgent` |
| `status` | `open`, `completed` |
| `reminderType` | `due`, `hour_before`, `day_before`, `custom`. The first three need a `dueDate`. |
| `reminderDate` | Date and time for `custom` |

You can only read `reminderSent`, `snoozedUntil`, `completedAt` and `completedByUser`.

### Note

| Field | Value |
|---|---|
| `text` | Text, required |
| `type` | `general`, `call`, `meeting`, `email` |
| `deal`, `contact` | ID |

The author is the user of the API.

### Pipeline

It has `name` (required), `description`, `isDefault`, `isPublished` and `stages`. Each stage has `id`, `name`, `order`, `probability` and
`type` (`open`, `won` or `lost`). Use the API to read stages, and change them in **CRM > Pipelines**, where you see what you do.

### Task queue

It has `name` (required), `description`, `sortOrder` (`due_date`, `priority` or `created`), `isShared` and `owner`. The API doesn't return the
tasks of a queue.

### Deal field

It has `label` (required), `alias`, `type` (`text`, `textarea`, `number`, `select`, `date` or `boolean`), `isRequired`, `fieldGroup`,
`fieldOrder`, `properties` and `isPublished`. They are described in [Custom fields](/mautic-crm/docs/data/custom-fields/).

### Forecast

Both parameters are optional: `pipeline` is an ID and `currency` three letters. Without `currency`, or when no deal has it, the answer is in
the currency most deals have.

| Field | Value |
|---|---|
| `currency` | The currency of all amounts in the answer |
| `currencies` | Currencies with their numbers of deals |
| `kpis` | `open_deals_count`, `open_deals_value`, `weighted_forecast`, `won_count`, `won_value`, `lost_count`, `lost_value`, `win_rate`, `avg_deal_size`, `avg_sales_cycle`. Won and lost deals are those of this month. |
| `funnel` | Stages with `name`, `count`, `value` and `probability` |
| `deals_by_stage` | The same with `id`, `pipeline` and `type` of the stage |
| `revenue_over_time` | 12 months with `month`, `revenue` and `count` |
| `won_by_source` | Sources with `name`, `count` and `value`. `name` is `null` when the source is unknown. |

Goals and lost reasons aren't in it.

## Lists

These parameters come from Mautic and work for every list:

| Parameter | What it does |
|---|---|
| `start`, `limit` | Which part of the list you get |
| `search` | Looks for a text. For deals in the name, the company and the primary contact. |
| `orderBy`, `orderByDir` | Order, for example `orderBy=amount&orderByDir=desc` |
| `minimal=1` | Only the main fields. For a deal: `id`, `name`, `amount`, `stage` and who created it when. |
| `where` | A condition for a field |

For example, deals over 10,000:

```bash
curl -u "$LOGIN" -G "$MAUTIC/mautomic/deals" \
  --data-urlencode "where[0][col]=amount" \
  --data-urlencode "where[0][expr]=gt" \
  --data-urlencode "where[0][val]=10000"
```

You can't filter by custom fields. The filters of the list on the screen, such as **Stuck**, aren't in the API either.

## Permissions

The API shows and changes only what its user may see and change in Mautic, see
[Users and permissions](/mautic-crm/docs/getting-started/users-and-permissions/).

| Endpoint | Permission |
|---|---|
| Deals, tasks, notes | Those of the same name, with the difference between own and others |
| Task queues | Tasks |
| Pipelines | Pipelines |
| Deal fields | CRM settings |
| Forecast | Viewing deals. The numbers are only of the deals the user may see. |

## Errors

| Status | What it means |
|---|---|
| 400 | A value is wrong, for example a text in a number field or an `owner` who doesn't exist. Nothing is saved. |
| 401 | The sign-in failed. |
| 403 | The user doesn't have the permission. |
| 404 | There is no such record. |

The body says what is wrong:

```json
{"errors": [{"code": 400, "message": "There is no user with ID 9999.", "details": []}]}
```

## Good to know

- Fields with a wrong name are ignored without an error. If a value isn't saved, check the spelling first.
- A deal created without `currency` gets the one that most of your deals have. To create a deal without a currency, send an empty value.
- `owner` can be changed, but not cleared.
- A lost deal is accepted without a reason, while the screen asks for it.
- A new deal needs a value in every **Required** custom field. When you change a deal, only the fields you send are checked.
- Only the primary contact is in the API. Other people on a deal, its files and the history of stages aren't.

## Related pages

- [Custom fields](/mautic-crm/docs/data/custom-fields/)
- [Users and permissions](/mautic-crm/docs/getting-started/users-and-permissions/)
- [MCP server](/mautic-crm/docs/integrations/mcp-server/)
