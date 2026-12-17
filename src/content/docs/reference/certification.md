---
title: TIS certification boundary
description: What is in and out of Kenya TIS scope for Vanadi.
---

Kenya KRA **Tax Invoice System (TIS)** certification for Vanadi covers exactly three packages:

| Package | Role |
|---|---|
| `vanadiphp/account` | Accounting core — journals, taxes, posted moves |
| `vanadiphp/l10n-ke` | Kenya CoA, VAT A–E, PIN / branch / item fields |
| `vanadiphp/etims` | OSCU outbox, soft-fail fiscalization, CU / QR |

Anything else (other Coolsam Filament plugins, POS chrome, bank recon UI, etc.) is **out of certification scope**.

## Guarantees

1. Customer invoices and credit notes are `account.move` (`out_invoice` / `out_refund`).
2. Posting balances the GL; fiscalization never rolls back a posted move.
3. Failed OSCU calls leave `etims_state = failed` and retry metadata.
4. Signed moves carry CU invoice number, receipt number, signature, internal data, and QR URL.

## Still out of TIS MVP

- Certified VSCU / POS / stock-BOM
- Production KRA credentials in CI
- Bank statement reconciliation UI
