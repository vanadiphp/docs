---
title: vanadiphp/etims
description: Kenya eTIMS OSCU/VSCU package reference.
---

**Namespace:** `Vanadi\Etims` · **Repo:** [vanadiphp/etims](https://github.com/vanadiphp/etims)

## Drivers

`mock` | `live` | `vscu` via `VANADI_ETIMS_DRIVER`.

## Services

- `DeviceInitService`, `FiscalizeMove`, `ItemSyncService`, `PurchaseImportService`
- `CatalogueGate`, `CodeListSyncService`, `BranchCustomerService`
- `LocalSigner` / `StubLocalSigner` (VSCU stub)

## Artisan

```bash
php artisan vanadi-etims:sync-classifications {company}
php artisan vanadi-etims:sync-code-lists {company}
php artisan vanadi-etims:import-purchases {company}
php artisan vanadi-etims:retry-failed [--due] [--limit=50]
```

## Docs in package

- [`docs/OSCU_SANDBOX.md`](https://github.com/vanadiphp/etims/blob/main/docs/OSCU_SANDBOX.md)
- [`docs/VSCU.md`](https://github.com/vanadiphp/etims/blob/main/docs/VSCU.md)

## Tests

```bash
cd etims && vendor/bin/pest   # 14
```
