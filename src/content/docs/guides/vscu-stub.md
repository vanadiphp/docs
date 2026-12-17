---
title: VSCU stub
description: Local signer seam — not a certified Virtual Sales Control Unit.
---

`VANADI_ETIMS_DRIVER=vscu` selects `VscuEtimsClient`, which signs sales through `Vanadi\Etims\Contracts\LocalSigner` (default `StubLocalSigner`).

**Caution:** stub receipts are **not** valid for TIS certification or production. Use `live` OSCU for sandbox/cert demos.

## What shipped

- Driver binding + Pest coverage
- `LocalSigner` interface for a future hardware/software SCU
- Deterministic stub CU / QR for wiring tests
- Catalogue endpoints still mock-shaped

## Replace the stub

```php
use Vanadi\Etims\Contracts\LocalSigner;
use App\Etims\HardwareLocalSigner;

$this->app->singleton(LocalSigner::class, HardwareLocalSigner::class);
```

Details: [`etims/docs/VSCU.md`](https://github.com/vanadiphp/etims/blob/main/docs/VSCU.md).
