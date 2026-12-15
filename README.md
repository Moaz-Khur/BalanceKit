# BalanceKit · Catch the upgrade that makes players wait

**[Try the live demo](https://jigballeta.github.io/BalanceKit/)** · [Download the offline app](https://github.com/jigballeta/BalanceKit/releases/latest/download/BalanceKit.html) · [Connect an AI agent](#connect-codex-claude-code-or-another-mcp-client)

An open-source progression debugger for idle games and tycoons. Simulate a purchase path, replay any player, and turn your pacing target into a failing test. Works offline with zero runtime dependencies.

**Try it in 30 seconds.** Download the source ZIP, extract it and open [index.html](index.html) in your browser. No sign-in or API key. If you have the standalone BalanceKit.html release, just open that file.

![Tideglass Harbor with the ferry selected, its wait-time histogram and the two failed pacing checks](preview.png)

[Open the dark workspace preview](docs/dark.png) · [See the Quarry comparison](docs/quarry.png)

## Test a multi-currency economy

Open the [scenario editor](https://jigballeta.github.io/BalanceKit/#studio) and select **ferry → Optimize → Search**. Apply the preview to repair both time checks in Tideglass Harbor. Use the [editor guide](docs/editor.md) to trace the change, or read about the [scenario engine](docs/scenarios.md). The five original MCP tools use the Crystal Quarry format.

Run `node cli.js check examples/mill.json` for a passing two-currency example. Try `node cli.js optimize examples/harbor.json ferry cost 600 1150 12` to reproduce a search with 12 samples.

Run `node cli.js loot examples/harbor.json cache` to see how a 3% base drop chance changes with a five-pull guarantee. The [loot guide](docs/scenarios.md#loot-probabilities) explains how to test the percentage of visitors who receive the reward.

## Compare character builds

Run `node cli.js combat examples/harbor.json reef examples/builds.json` to compare three characters in the same encounter. The Sprinter wins about 68% of the time in this model and averages seven seconds per encounter. The Guardian wins every matchup and averages 19 seconds. [Inspect the assumptions](docs/scenarios.md#character-matchups) before applying the comparison to your game.

## Replay an abandonment

Choose **Open → Summit Trail** in the scenario editor. Open **Players → Find player** and filter by abandoned. Inspect a player's route and expand the training details. This fixture intentionally fails its completion goal despite passing its early progression check. [Run the same query from the command line](docs/scenarios.md#trace-a-behavior).

## Use the numbers in a game

Choose **Engine export** in Scenario editor for a .balancekit runtime file. Follow the [integration guide](docs/engines.md) for the Godot loader, Unity importer or Roblox Studio plugin. The Godot loader ran in the engine. Unity and Roblox editor behavior was tested using host simulations, so check native import in a test project before adopting it.

## Can you spot the bad upgrade?

1. Open [Crystal Quarry](https://jigballeta.github.io/BalanceKit/#quarry) with 1,000 simulated players. At level 8, 90% can buy the next upgrade within **472.63 seconds**. Our budget is 180 seconds.
2. Open **Player replay** and inspect player 47. Compare the cost at levels 7, 8 and 9.
3. Choose **Optimize** and preview the change from 6× to 2.28×. Apply it, then open **Balance tests**. Peak P90 falls to **179.63 seconds**. All 12 checks pass. 99 players still exceed the limit at least once.
4. Export a PNG comparison for your team or save a JSON config to reproduce the run. The browser keeps changes in memory until you reload. Import sets a new baseline.

The output describes a seeded model. Real player behavior needs separate validation.

## Put a pacing check in CI

Node.js 20+ runs everything from source. No install step.

```sh
node --test
node cli.js run examples/quarry.json
node cli.js inspect examples/quarry.json 47
node cli.js optimize examples/quarry.json
node cli.js check examples/tuned.json
node cli.js compare examples/harbor.json examples/harbor-fixed.json
node bundle.js
```

Check your own exported config with `node cli.js check game.json`. A pass exits 0, a missed target exits 1, and invalid input exits 2. The original quarry example intentionally fails. The [workflow](.github/workflows/test.yml) tests the tuned version. The bundler creates a standalone BalanceKit.html.

## Use as a library

```js
const {run, inspect, optimize} = require('./core')
const settings = {players: 2000, seed: 8, wall: 6, target: 150}
console.log(run(settings).failed)
console.log(inspect(settings, 47))
console.log(optimize(settings).result.config)
```

Use a full exported config for reproducibility. Partial configs override [quarry defaults](examples/quarry.json). Only numeric fields are accepted. See [core.js](core.js) for limits. Browser export also produces a Luau data table you can adapt to your own game. There is no Studio synchronization in v0.1.

## Connect Codex, Claude Code or another MCP client

Install Node.js 20+ and keep the extracted source folder. Run **one** command for your client with the absolute path to mcp.js. Replace the example path, including on Windows where forward slashes work in Node paths.

```sh
codex mcp add balancekit -- node "/absolute/path/to/BalanceKit/mcp.js"
claude mcp add --transport stdio balancekit -- node "/absolute/path/to/BalanceKit/mcp.js"
```

For other local stdio clients set the command to `node` and pass the absolute script path as the only argument. Reopen the client and check its tool list. The server has [13 read-only tools](docs/agents.md), no provider credentials and no connection to the open browser tab. Your agent provider may receive what you paste. The browser's **Connect agent** panel generates a prompt with your exact settings.

> Run run_simulation with the default config. Use inspect_player for player 47. Call optimize_parameters, then use compare_versions with the returned result.config as candidate. Run run_balance_tests on that candidate. Explain why a passing result still leaves some players above the limit.

The original five tools take an optional config object. For the editor, ask the agent to use get_example with name harbor and pass the returned object as project to run_scenario. Compare with the same seed and player count. The agent can recommend settings. Import a reviewed config into the browser to use them.

## Crystal Quarry model and limits

At level L starting at 1, coins cost `ceil(price × growth^(L−1) × spike)`. The spike is surcharge at wall and 1 elsewhere. Rate is `income × boost^(L−1) × activity × variation` in coins per second. A player starts empty and spends every coin as soon as the upgrade is affordable. Activity is sampled once per player from [0.6, 1.2). Variation is sampled per upgrade from [0.85, 1.15). A fixed seed and ID determine the random stream. Everyone finishes. No abandonment, trading, offline income or resets are modeled.

Wait equals cost divided by rate. Each level passes when the nearest-rank 90th percentile is at or below target in seconds. Tests use unrounded values. The optimizer only lowers the spike on a 0.01 grid down to 1× and checks the entire result. Other failures can remain. Set surcharge to 1 to remove the spike. Fold real economy data into this model only where the assumptions fit.

[Contribute a scenario](CONTRIBUTING.md) · [MIT license](LICENSE) · [Changes](CHANGELOG.md)
