---
title: vanadiphp/l10n-ke
description: Kenya localization pack reference.
---

**Namespace:** `Vanadi\L10nKe` · **Repo:** [vanadiphp/l10n-ke](https://github.com/vanadiphp/l10n-ke)

## Contents

- `KeChartTemplate` (`ke`)
- VAT sale A–E + purchase input VAT
- Migrations for company/partner/product fiscal columns + `branches`
- `BranchResource` (Filament nav group Kenya)

## Install chart

```php
app(\Vanadi\Account\Services\ChartInstaller::class)->install($company, 'ke');
// or
app(\Vanadi\Account\Services\ChartInstaller::class)->installForCountry($company, 'KE');
```

## Tests

```bash
cd l10n-ke && vendor/bin/pest   # 3
```
