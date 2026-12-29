---
title: Installation and updates
description: Install Mautomic CRM in Mautic 7 with Composer or by hand, check that it works, and update it safely to a new version.
---

You need access to the server where Mautic runs. The installation takes a few minutes and changes none of your contacts, emails or
campaigns.

## Requirements

- Mautic 7.2 or newer. The **Deals** tab on the page of a company needs 7.3.
- PHP 8.2 or newer.
- [Cron jobs](/mautic-crm/docs/getting-started/cron-jobs/), as for Mautic itself.

## Install with Composer

Use this way when your Mautic was installed with Composer. Run in the folder of Mautic:

```bash
composer require mautomic/mautic-crm-bundle:^1.0@beta
php bin/console cache:clear
php bin/console mautic:plugins:reload
```

The part `@beta` is needed as long as the versions of the plugin are marked as beta.

The last command should say `1 new plugins were installed`. If it says 0, clear the cache and run it again: Mautic notices a new plugin only
after its cache is cleared.

## Install by hand

1. Download the newest version from [GitHub](https://github.com/mautomic-com/mautic-crm-bundle/releases).
2. Extract it to `plugins/MautomicCrmBundle/` in the folder of Mautic. The file `MautomicCrmBundle.php` must be directly in this
   folder.
3. Run:

   ```bash
   php bin/console cache:clear
   php bin/console mautic:plugins:reload
   ```

## Check that it works

Open Mautic and look for **CRM** in the menu on the left. If it isn't there, see
[Troubleshooting](/mautic-crm/docs/getting-started/troubleshooting/). Next, do the
[first setup](/mautic-crm/docs/getting-started/first-setup/).

## Update

:::caution
Back up the database first. An update can change the tables of the plugin, and there is no way back without a copy.
:::

With Composer:

```bash
composer update mautomic/mautic-crm-bundle
php bin/console cache:clear
php bin/console mautic:plugins:reload
```

Without Composer, delete the folder `plugins/MautomicCrmBundle/`, extract the new version there and run the last two commands.

The last command should say `0 new plugins were installed and 1 updated`. Only then are the tables ready for the new version, so don't stop earlier. What
changed is in [Versions](/mautic-crm/docs/administration/versions/).

## Related pages

- [First setup](/mautic-crm/docs/getting-started/first-setup/)
- [Cron jobs](/mautic-crm/docs/getting-started/cron-jobs/)
- [Files, backups and privacy](/mautic-crm/docs/administration/files-backups-privacy/)
