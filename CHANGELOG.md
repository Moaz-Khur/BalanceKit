# Changes

## 0.3.0 · Loot probability analysis

- Run `node cli.js loot examples/harbor.json cache` for expected rewards, the first-drop curve and the effect of guarantees.
- Check the fraction of visitors finding an item. Compare actual drops and unique recipients to the analytical result.
- The HTML download continues to run the original Quarry demo. Use the source archive for the CLI and library.

## 0.2.0 · Multi-currency economies

- Run versioned scenarios through the CLI or scenario.js. Follow balances through purchases, offline time and prestige resets.
- Inspect individual player decisions, trace interrupted purchases, and check both cohort completion and pacing.
- Compare candidate parameters with a bounded grid search. Try the River Mill and Tideglass Harbor fixtures.
- The standalone app remains the original Crystal Quarry preview. Existing configs and MCP calls remain compatible.

## 0.1.0 · Local preview

- Added the deterministic Crystal Quarry example, percentile chart, replay and pacing checks.
- Added spike multiplier optimization, JSON import, config and report export, Luau data export and PNG comparison cards.
- Added the Node library, CLI, read-only stdio MCP tools and test workflow.

This preview models one incremental purchase path. The next design question is how to handle multiple price spikes without losing the ability to explain each change.
