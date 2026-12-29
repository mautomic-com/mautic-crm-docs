---
title: Tasks
description: Plan what to do next on your deals, work through the tasks of the day one by one, and get reminders in Mautic and by email.
---

A task says what to do next, who does it and when. Tasks belong to deals and contacts, so a colleague who takes over a deal knows at
once what is open.

## Create a task

1. Open **CRM > Tasks** and click **New**. On the page of a deal, click **Add Task** instead: the deal and its primary contact are
   already filled in.
2. Enter **Task Title**. Everything else is optional.
3. Choose **Due Date**. It has an hour, too. Without a due date the task doesn't appear in the queues described below.
4. Check **Assigned To**. At first it is you.
5. Set **Reminder** if you want one, and save.

![Form of a task with the title, description, deal, contact, due date, priority, status, reminder and the person assigned](../../../assets/screens/task-form.png)

You can also add a task from the **CRM** tab of a contact and from a conversation in the
[inbox](/mautic-crm/docs/everyday-work/inbox/). A [campaign](/mautic-crm/docs/marketing/campaigns/) can create tasks by itself.

## The task list

**CRM > Tasks** shows the tasks you may view, those with the earliest due date first. Tasks without a due date are last.

![Task list with the tabs Open, Mine, Overdue and Completed, and a circle to complete each task](../../../assets/screens/tasks.png)

- **Open**: all open tasks, also those of other people.
- **Mine**: open tasks assigned to you.
- **Overdue**: open tasks past their due date and hour, also those of other people.
- **Completed**: finished tasks.

The search finds a task by its title, by the name of its deal, and by the name or email address of its contact.

**Complete a task** by clicking the circle by its title. If that was a mistake, find it in **Completed** and click the circle again. When
the task has a deal, the timeline of the deal shows who completed it and when.

## Work through your day

**CRM > Task Queues** has two queues that fill up by themselves with tasks assigned to you:

- **Today**: your open tasks due today.
- **Overdue**: your open tasks from the days before.

![Task Queues with the queues Today and Overdue, their buttons Start, and the checkbox for emails with reminders](../../../assets/screens/task-queues.png)

**Start** opens the focus mode. It shows one task at a time with everything you need, so you don't have to choose what to do next.

![Focus mode with a task, the buttons Done, Skip and Snooze, and the open list of times to snooze it](../../../assets/screens/focus-snooze.png)

- **Done** completes the task.
- **Skip** leaves it open and goes to the next one. It comes back the next time you click **Start**.
- **Snooze** moves the task to later: **In 1 hour**, **Tomorrow** at 9:00, **Next week** on Monday at 9:00, or a date you pick. This changes
  its due date. The task leaves the queue and comes back at that time.

## Make your own queue

A queue of your own is useful for a one-time job, such as calling everybody after a trade show.

1. In **CRM > Task Queues** click **New** and enter **Queue Name**. **Sort Order** decides which tasks come first: by due date, priority
   or date created.
2. Turn on **Shared** if other people should work through it, too.
3. In **CRM > Tasks** tick the tasks you want, open the menu above the list and choose your queue.
4. Open the queue and click **Focus Mode**.

In your own queue a skipped task stays **Skipped**. To get it back, add it to the queue again.

## Reminders

A reminder is a notification in Mautic, under the bell at the top. It goes to the person in **Assigned To**. Choose in the field
**Reminder** when it should come:

- **When due**, **1 hour before** or **1 day before** need a due date. When the due date changes, also with **Snooze**, the reminder moves
  with it.
- **Pick a date** has its own date in **Remind on**. It stays the same when the due date changes.

To get an email as well, tick **Also send me an email with each task reminder** in **CRM > Task Queues**. It is off at first, and
everybody sets it for themselves.

:::caution
Reminders need a cron job on the server. Without it none of them are sent, neither in Mautic nor by email.
:::

The person who looks after your Mautic adds this line to the [cron jobs](/mautic-crm/docs/getting-started/cron-jobs/):

```bash
*/5 * * * * php /path/to/mautic/bin/console mautomic:tasks:send-reminders
```

With this line a reminder comes up to 5 minutes after its time.

## See your tasks when you open Mautic

Add the widget **My tasks** to the main dashboard of Mautic: click **Add widget** and choose **My tasks** from the group **CRM Widgets**.

![Widget My tasks on the main dashboard with the numbers Overdue, Today and Next 7 days, a list of tasks and the button Start today's queue](../../../assets/screens/my-tasks-widget.png)

It counts your tasks in **Overdue**, **Today** and **Next 7 days**, lists the nearest ones and opens the queue of today. **Next 7 days**
starts tomorrow.

## Good to know

- **Overdue** has two meanings. In the task list a task is overdue when its hour has passed. In the queues and the widget it is overdue
  from the next day, so a task due today at 9:00 stays in **Today** until midnight.
- A day starts and ends in the time zone of your Mautic account.
- When you set **1 day before** for a task due in two hours, that time has already passed. The reminder then comes when the task is due.
- A completed task sends no reminder. A task assigned to nobody waits with its reminder until you assign it.
- Each reminder is sent once. If you change its date, it is sent again.
- A shared queue can be opened by everybody who may view tasks. Completing a task in it needs the permission to edit this task.

## Related pages

- [Deal page](/mautic-crm/docs/everyday-work/deal-page/)
- [Cron jobs](/mautic-crm/docs/getting-started/cron-jobs/)
- [Campaigns](/mautic-crm/docs/marketing/campaigns/)
- [Users and permissions](/mautic-crm/docs/getting-started/users-and-permissions/)
