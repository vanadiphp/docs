---
title: OSCU fiscalization
description: Mock vs live OSCU, outbox, and sandbox checklist.
---

## Drivers

```bash
# .env
VANADI_ETIMS_DRIVER=mock   # CI default
# VANADI_ETIMS_DRIVER=live
# VANADI_ETIMS_DRIVER=vscu   # local signer stub — not certified
VANADI_ETIMS_BASE_URL=https://etims-api-sbx.kra.go.ke/etims-api
VANADI_ETIMS_AUTO_FISCALIZE=false
VANADI_ETIMS_REQUIRE_SYNCED_ITEMS=true
```

| Driver | Behaviour |
|---|---|
| `mock` | Deterministic CU data, no HTTP |
| `live` | OSCU HTTP — **TIS cert path** |
| `vscu` | `LocalSigner` stub — see [VSCU stub](/docs/guides/vscu-stub/) |

## Fiscalize a posted invoice

```php
use Vanadi\Etims\Services\FiscalizeMove;

$submission = app(FiscalizeMove::class)->queue($postedInvoice);
```

Or enable `VANADI_ETIMS_AUTO_FISCALIZE=true` to listen on `MovePosted`.

Retry failed outbox rows:

```bash
php artisan vanadi-etims:retry-failed --due
```

## Sandbox checklist

Full runbook: `etims/docs/OSCU_SANDBOX.md` in the package repo.

Cert smoke (mock):

```bash
cd etims && vendor/bin/pest --filter=OscuCertSmoke
```

Walk: init → classifications → saveItem → sale → credit note.
