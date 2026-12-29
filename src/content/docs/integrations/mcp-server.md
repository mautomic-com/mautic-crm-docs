---
title: MCP server
description: Connect an AI assistant to the CRM through MCP and ask about deals, tasks and the forecast. What it can read and who gets the data.
---

The CRM has a server for the [Model Context Protocol](https://modelcontextprotocol.io) (MCP), an open standard for connecting AI assistants
with other programs. Your assistant can read the CRM and answer questions in your own words, such as "Which of my deals have gone quiet?".
It can't change anything.

You choose the assistant and the model. The server needs an app that can connect to a remote MCP server over HTTP and send a header with a
key. The CRM itself has no AI model and sends nothing until you connect an assistant and ask.

## Turn it on

It is off by default. You need the permission to edit the CRM settings.

1. Click the gear at the top right and choose **CRM Settings**. You are in **General**.
2. In the section about assistants turn on **Allow assistants to read the CRM**.
3. Click **Save**.

![General settings of the CRM with the switch Allow assistants to read the CRM turned on](../../../assets/screens/settings.png)

Before you do it, read [what is sent and who sees it](#what-is-sent-and-who-sees-it).

## Create your key

Each person connects with their own key. Anyone who may see deals, tasks or notes can create one.

1. Open **CRM > Dashboard** and click **Ask Claude**. The button has this name in version 1.0.13-beta, but the key works with every
   assistant.
2. Enter the **Name of the key**, for example the device you use it on.
3. In **Works for** choose 30, 90 or 365 days.
4. Click **Create a key**.
5. Copy the key. It is shown only once, and the CRM keeps only a hash of it, a fingerprint from which the key can't be read.

![Page with a new key, the address of the MCP server and an example of a command that connects an assistant](../../../assets/screens/assistant-key.png)

:::caution
Whoever has your key can read the CRM as you. Don't send it to anyone, and don't use it for a connector shared by a team: everybody would
see the CRM as you.
:::

## Connect the assistant

Every app needs the same settings:

| Setting | Value |
|---|---|
| Type of the server | Remote, HTTP. Some apps call it "Streamable HTTP". |
| Address | The **Address of the server** from the page, such as `https://mautic.example.com/mautomic/mcp` |
| Header | `Authorization` with the value `Bearer YOUR_KEY` |

Where to enter them is in the documentation of your app, usually under "MCP" or "Connectors". Many apps read them from a JSON file that looks
like this. The names of the fields can differ:

```json
{
  "mcpServers": {
    "mautic-crm": {
      "url": "https://mautic.example.com/mautomic/mcp",
      "headers": { "Authorization": "Bearer YOUR_KEY" }
    }
  }
}
```

Other apps are set up with a command. The page with your key has a ready one for Claude Code:

```bash
claude mcp add --transport http mautic-crm https://mautic.example.com/mautomic/mcp --header "Authorization: Bearer YOUR_KEY"
```

An assistant that runs on the servers of its maker, for example in a browser, reaches only a Mautic with a public HTTPS address. An app on
your computer can also reach a Mautic in your own network. If your Mautic has no HTTPS, the page with the key warns you, because others in
the network could read the key on its way.

To check the connection, ask your assistant: "Which pipelines do I have in the CRM?"

## What it can read

| Tool | Answers |
|---|---|
| `list_deals` | Deals by status, pipeline, stage, owner, company, source, close date and amount, or only stuck ones, with totals by currency |
| `get_deal` | One deal with its people, custom fields, tasks, notes, stage changes and names of files |
| `list_pipelines` | Pipelines with their stages |
| `list_tasks` | Tasks by status, date, owner and deal |
| `list_notes` | Notes by text, type, date and deal |
| `get_forecast` | The numbers of the dashboard, with goals |

You don't have to know these names. The assistant chooses the tool that fits your question.

## What is sent and who sees it

- **You see what you may see.** A key shows what its person may see in the CRM. It is checked at every question, so changed permissions
  count at once.
- **Answers go to the assistant, and so to the company that runs its model.** They have names of people, companies and deals, amounts and
  texts of notes. Check that your company allows it. With a model on your own server they stay with you.
- **Not sent:** email addresses and phone numbers of contacts, unless somebody wrote them in a note or another text. The messages of the
  [inbox](/mautic-crm/docs/everyday-work/inbox/) and the contents of files aren't available to the assistant either.
- **Notes can have text from people outside your company**, also text that tries to give the assistant orders. The assistant is told to treat
  it as information and not as instructions. As it can't change anything here, a trick in a note can't change the CRM. Remember the other
  tools your assistant can use.

## Turn it off

- **One key:** open **CRM > Dashboard > Ask Claude** and delete it in the list **Keys**. It stops working at once. The list shows when each
  key was last used and until when it works.
- **All keys:** turn off **Allow assistants to read the CRM** in the settings and save. All keys stop at once. They aren't deleted, so they
  work again when you turn it on, if they haven't expired.
- **A person who leaves:** their keys stop when you deactivate or delete their user in Mautic.

Administrators see and delete the keys of everybody.

## Good to know

- The assistant can make mistakes. Check important numbers on the [dashboard](/mautic-crm/docs/everyday-work/dashboard-and-goals/).
- An expired key can't be extended. Create a new one.
- The key opens only this connection. It doesn't work for the [REST API](/mautic-crm/docs/integrations/rest-api/).

### For developers

- Each key can make 120 requests a minute.
- The server speaks the protocol version 2026-07-28 without sessions, and with older clients that start with `initialize`, versions
  2025-03-26 to 2025-11-25.
- You can add your own tool: a class in the folder `Mcp/Tool` of the plugin that implements `Mcp\ToolInterface` is found by itself. It must
  only read, and use `RecordVisibility` for everything it answers.

## Related pages

- [Users and permissions](/mautic-crm/docs/getting-started/users-and-permissions/)
- [REST API](/mautic-crm/docs/integrations/rest-api/)
- [Files, backups and privacy](/mautic-crm/docs/administration/files-backups-privacy/)
