---
title: Inbox
description: Connect the shared mailbox of your team to the CRM, answer customers together and turn their emails into contacts and deals.
---

The inbox brings one mailbox of the whole team, such as `sales@yourcompany.com`, into the CRM. All its messages come to **CRM > Inbox**,
and the team handles them conversation by conversation, next to the deals they are about.

![Inbox with the tabs Open, Mine, Unassigned and Done, and a list of conversations with their deals and people](../../../assets/screens/inbox.png)

## Connect Gmail or Google Workspace

Google doesn't accept your usual password from other programs. It needs an **app password**, a separate password for one program:

1. Sign in to Google as the mailbox you want to connect.
2. Turn on [2-Step Verification](https://myaccount.google.com/signinoptions/two-step-verification) if it is off.
3. Create an [app password](https://myaccount.google.com/apppasswords), for example named "CRM". Google shows 16 letters once.
4. In Mautic open **CRM Settings > Mailboxes** and click **New**. Enter the address, paste the 16 letters as the password and click
   **Use Gmail or Google Workspace**.
5. Check **Name**. People who get your answers see it as the sender.
6. Save. Mautic signs in to both servers first, and tells you what is wrong if it can't.

![Form Connect a mailbox with the address, password, name, date of the first messages and both servers filled in for Gmail](../../../assets/screens/mailbox-form.png)

In Google Workspace an administrator can turn off app passwords or IMAP, the way other programs read a mailbox. If the page with app
passwords doesn't open or the login is refused, ask them.

An address that is only an alias or a group has no mailbox. Connect the account that gets its messages.

## Connect another mailbox

It works with every provider that has IMAP and SMTP with a password, which is nearly every web hosting. IMAP is for reading messages and
SMTP for sending them. You need the names of both servers from the help of the provider.

Mautic suggests `imap.` and `smtp.` with your domain. The usual ports are 993 and 465 with **SSL/TLS**, or 143 and 587 with **STARTTLS**.
Fill in **User name** only when it isn't the email address.

:::caution
**Microsoft 365 and Outlook.com can't be connected yet.** They no longer accept passwords, only signing in on a page of Microsoft, and
the CRM can't do that yet.
:::

## What comes at the start

A new mailbox brings the messages of the last 30 days, or since the day you choose in **Messages since**. Of the older ones, only
unanswered messages from the last week are open. The rest are in **Done**, so you don't start with a long list.

You can't change **Messages since** later.

## Work with the inbox

**Open**, **Mine** and **Unassigned** show what is left to do, and **Done** what is finished. The search looks in all of them: in subjects,
texts, names and addresses. Every word you type must match.

Click a conversation to read and answer it.

![Conversation with a new customer, the field for the answer, and on the right the person, Assigned to, the deal and New Deal](../../../assets/screens/conversation-new.png)

- **Answer**: write below the last message and click **Send**. **Send and mark as done** also puts the conversation away. When the
  customer writes again, it is open again. People in copy of the customer's last message are already in **Cc**.
- **Decide who handles it**: choose a person in **Assigned to** and click **Save**. They get a notification. Whoever answers a
  conversation that nobody has takes it over.
- **Keep the sender**: **Add to contacts** creates a contact from them.
- **Start a deal**: **New Deal** creates the contact, too, and opens the form of a deal with the subject as its name. When you save it, the
  conversation belongs to the deal.
- **Finish without an answer**: click **Mark as done**. In the list you can tick many conversations and do it at once.

New conversations of a known contact are linked to them. If they have exactly one open deal, the conversation is linked to it, too. You
can choose another one in **Deal**.

Emails of a deal are on its [timeline](/mautic-crm/docs/everyday-work/deal-page/), and those of a contact on their **CRM** tab.

## Get messages when nobody looks

New messages come within a minute while somebody has the inbox open. For the rest of the time the person who looks after your Mautic adds
a [cron job](/mautic-crm/docs/getting-started/cron-jobs/):

```bash
*/5 * * * * php /path/to/mautic/bin/console mautomic:mailboxes:sync
```

## Who sees the messages

- Everybody with the permission **Shared inbox** reads all messages of all connected mailboxes. Don't connect a private one.
- Whoever may open a deal also reads the emails linked to it.
- Everybody else sees nothing.

Connecting mailboxes needs the permission for the CRM settings. See
[Users and permissions](/mautic-crm/docs/getting-started/users-and-permissions/).

## Good to know

- The CRM changes nothing in the mailbox: messages stay unread there, and nothing is moved or deleted. Only answers are added to the sent
  messages.
- It reads the inbox and the sent messages. What a filter moves to another folder, or spam, doesn't come.
- Messages are shown as text, without pictures, so a sender can't see that you opened them.
- Attachments stay in the mailbox. When a message is deleted there, its text stays in the CRM, but its attachments are gone.
- One answer can have up to 18 MB of attachments together.
- The password is encrypted with the key of your Mautic.
- Deleting a mailbox in the CRM deletes its conversations in the CRM, not the messages in the mailbox.
- Answers go out through the server of the mailbox, not through the one Mautic sends campaigns with.
- When Mautic can't sign in to a mailbox any more, the inbox shows a warning with the link **Check the settings**.

## Related pages

- [Deal page](/mautic-crm/docs/everyday-work/deal-page/)
- [Cron jobs](/mautic-crm/docs/getting-started/cron-jobs/)
- [Files, backups and privacy](/mautic-crm/docs/administration/files-backups-privacy/)
- [Troubleshooting](/mautic-crm/docs/getting-started/troubleshooting/)
