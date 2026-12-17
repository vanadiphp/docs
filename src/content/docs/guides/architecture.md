---
title: Architecture
description: How Vanadi packages layer like Odoo account + l10n_ke + EDI.
---

## Package graph

```
vanadiphp/account
       ↑
vanadiphp/l10n-ke
       ↑
vanadiphp/etims
```

| Package | Odoo analogue | Role |
|---|---|---|
| `account` | `account` | CoA, journals, taxes, moves, payments |
| `l10n-ke` | `l10n_ke` | Kenya chart, VAT A–E, fiscal columns |
| `etims` | `l10n_ke_edi_oscu` | OSCU/VSCU drivers, outbox, receipts |

Hosts may install `account` + `l10n-ke` without eTIMS (books only). eTIMS requires both.

## Invoices are moves

Commercial documents are `account.move` rows:

| `move_type` | Meaning |
|---|---|
| `out_invoice` | Customer invoice |
| `out_refund` | Credit note |
| `in_invoice` | Vendor bill |
| `in_refund` | Vendor refund |
| `entry` | Misc journal entry |

Flow: draft lines → **post** (balanced GL) → optional **fiscalize** (soft-fail outbox).

## Chart templates

Country packs implement `Vanadi\Account\Contracts\ChartTemplate` and register via `ChartTemplateRegistry`. Kenya code: `ke`.

## Soft-fail fiscalization

eTIMS never rolls back a posted move. Failures set `etims_state = failed` and leave an `EtimsSubmission` for retry.
