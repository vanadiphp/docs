---
title: Installation
description: Install Vanadi account, Kenya l10n, and eTIMS on a Laravel / Filament host.
---

## Requirements

- PHP 8.3+
- Laravel 11/12
- Filament 4/5
- Optional: [`coolsam/filament-grid`](https://github.com/coolsam726/filament-grid) for Odoo-like editable grids

## Composer

```bash
composer require vanadiphp/account vanadiphp/l10n-ke vanadiphp/etims
php artisan vendor:publish --tag="vanadi-account-config"
php artisan vendor:publish --tag="vanadi-etims-config"
php artisan migrate
```

Private GitHub packages need a Composer auth token that can read `vanadiphp/*`.

## Filament plugins

```php
use Vanadi\Account\AccountPlugin;
use Vanadi\L10nKe\L10nKePlugin;
use Vanadi\Etims\EtimsPlugin;

public function panel(Panel $panel): Panel
{
    return $panel
        ->plugins([
            AccountPlugin::make(),
            L10nKePlugin::make(),
            EtimsPlugin::make(),
        ]);
}
```

## Quick path

1. Create a company in Filament (or the **Setup wizard** under Accounting).
2. Install chart template `ke` (wizard, Company → Install chart, or artisan).
3. Set KRA PIN + device serial; run **Init eTIMS device**.
4. Sync classifications / code lists; sync products to eTIMS.
5. Draft → Confirm (post) → Fiscalize customer invoices.

```bash
php artisan vanadi-account:install-chart {companyId} ke
php artisan vanadi-etims:sync-classifications {companyId}
php artisan vanadi-etims:sync-code-lists {companyId}
```

## Local develop (path repos)

```json
"repositories": [
  { "type": "path", "url": "../account" },
  { "type": "path", "url": "../l10n-ke" },
  { "type": "path", "url": "../../filament-grid", "options": { "symlink": true } }
]
```
