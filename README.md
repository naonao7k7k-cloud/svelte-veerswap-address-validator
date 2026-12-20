# svelte-veerswap-address-validator

Lightweight Svelte 4/5 `use:cryptoAddress` action and form validation helper for offline multi-chain cryptocurrency address format checks and XRP/XLM/TON destination-tag/memo detection. Built by [VeerSwap](https://veerswap.com/).

## Installation

```bash
npm install svelte-veerswap-address-validator
```

## Usage

```svelte
<script>
  import { cryptoAddress } from 'svelte-veerswap-address-validator';
  let network = $state('XRP');
  let needsMemo = $state(false);
</script>

<input
  type="text"
  use:cryptoAddress={{ network, onValidate: (r) => (needsMemo = r.requiresMemo) }}
  placeholder="Enter wallet address"
/>
```

## License

MIT — [VeerSwap](https://veerswap.com/)
