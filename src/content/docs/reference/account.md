---
title: vanadiphp/account
description: Accounting core reference.
---

**Namespace:** `Vanadi\Account` · **Repo:** [vanadiphp/account](https://github.com/vanadiphp/account)

## Domain

- Models: Company, Account, Journal, Tax, Partner, Product, Move, MoveLine, Payment
- Services: `ChartInstaller`, `InvoiceFactory`, `PostMoveService`, `RegisterPaymentService`, `TaxCalculator`, `Money`
- Event: `MovePosted`

## Filament

`AccountPlugin` registers companies, partners, products (grid), moves (Notebook + GridField), journals, taxes, CoA, **Setup wizard**, and **AccountingHealthWidget**.

## Artisan

```bash
php artisan vanadi-account:install-chart {company} {template}
```

## Tests

```bash
cd account && vendor/bin/pest   # 10
```
