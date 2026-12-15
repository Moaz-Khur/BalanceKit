# Changes

## 0.9.0 · Scenario workspace

- Inspect a selected node's wait distribution beside its inputs, routes and test results.
- Switch between light and dark mode. Open the full scenario graph by default and use the Crystal Quarry tab for the original demo.
- Updated the graph layout, keyboard focus, phone layouts and example screenshots.

## 0.8.0 · Engine adapters

- Export validated runtime data with precomputed level costs and cumulative drop thresholds from the editor or CLI.
- Use the Godot 4 loader, Unity asset importer, or Roblox Studio plugin and Luau reader in the source release.
- The integration guide includes portable fixtures, expected results and the limits of each adapter test.

## 0.7.0 · Scenario tools for MCP

- Eight new read-only tools join the original five. Load examples, filter and replay players, analyze combat and loot, tune a parameter and compare candidates against the original tests.
- Connect agent generates a prompt for the currently open workspace.
- The CLI, browser and local MCP server share one deterministic engine. No model or key required to simulate.

## 0.6.0 · Player behavior and progression

- Explore Summit Trail. Branch on player preferences and available funds. Set level cost curves and progression multipliers.
- Find players by outcome, route and profile. Inspect level purchases, encounter turns and drop counts in replay.
- Use the find CLI command or findPlayers library function to reproduce the filtered results.

## 0.5.0 · Visual scenario editor

- Open Scenario editor in the web demo or offline download. Insert and move nodes, wire alternate routes and undo changes.
- Check economy and player traces, see drop probabilities and combat outcomes, and preview a parameter search.
- Import and export scenario JSON. Crystal Quarry and its original controls are still available.

## 0.4.0 · Character matchups

- Compare up to 16 builds per encounter. Inspect cumulative win probability, mean duration and win-only timing percentiles by profile.
- Run `node cli.js combat examples/harbor.json reef examples/builds.json` from the extracted source. Use player replay for individual turns.
- The offline HTML app still contains the Quarry demo. The matchup tools ship in the Node library and CLI.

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
