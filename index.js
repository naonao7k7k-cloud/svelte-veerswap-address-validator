import * as validator from "veerswap-address-validator";

const validateFn = validator.validateAddress || validator.default?.validateAddress;
const memoFn = validator.requiresMemo || validator.default?.requiresMemo;

export function checkCryptoAddress(address, network) {
  const valid = typeof validateFn === "function" ? Boolean(validateFn(address, network)) : false;
  const requiresMemo = typeof memoFn === "function" ? Boolean(memoFn(network)) : false;
  return { valid, requiresMemo, network: String(network || "").toUpperCase() };
}

/**
 * Svelte `use:cryptoAddress` action for <input> elements.
 */
export function cryptoAddress(node, params) {
  let current = params || { network: "ETH" };

  function run() {
    const value = (node.value || "").trim();
    if (!value) {
      node.setCustomValidity("");
      return;
    }
    const { valid, requiresMemo, network } = checkCryptoAddress(value, current.network);
    node.setCustomValidity(valid ? "" : `Invalid ${network} address format`);
    node.dataset.cryptoValid = String(valid);
    node.dataset.requiresMemo = String(requiresMemo);
    if (typeof current.onValidate === "function") {
      current.onValidate({ valid, requiresMemo, network, address: value });
    }
  }

  node.addEventListener("input", run);
  run();

  return {
    update(nextParams) {
      current = nextParams || { network: "ETH" };
      run();
    },
    destroy() {
      node.removeEventListener("input", run);
    },
  };
}
