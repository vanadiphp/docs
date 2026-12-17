---
title: Kenya setup
description: Chart, PIN, branch, and device init for Kenya eTIMS.
---

Use the Filament **Setup wizard** (Accounting → Setup wizard) or do it manually.

## 1. Chart of accounts

```bash
php artisan vanadi-account:install-chart {companyId} ke
```

Installs KES CoA, sale VAT **A–E** (B = 16%), purchase input VAT, INV/BILL/BNK/CASH journals, and HQ `Branch` with `etims_bhf_id = 00`.

### VAT A–E (KRA)

| Code | Meaning | Rate |
|---|---|---|
| A | Exempt | 0% |
| B | Standard | 16% |
| C | Zero-rated | 0% |
| D | Non-VAT | 0% |
| E | Special | 8% |

## 2. Kenya fiscal fields

On the company:

- `kra_pin` — taxpayer PIN
- `etims_branch_id` — default `00`
- `etims_device_serial` — OSCU device serial

## 3. Device init

Filament Company → **Init eTIMS device**, or:

```php
app(\Vanadi\Etims\Services\DeviceInitService::class)
    ->initialize($company, 'DEV-SERIAL');
```

Stores `etims_cmc_key` and `etims_sdc_id` from `selectInitOsdcInfo` (live) or mock/VSCU stub values.

## 4. Catalogue

```bash
php artisan vanadi-etims:sync-classifications {companyId}
php artisan vanadi-etims:sync-code-lists {companyId}
```

On each product: set class code, then **Sync to eTIMS** (`saveItem`) before live sales when `require_synced_items` is on.
