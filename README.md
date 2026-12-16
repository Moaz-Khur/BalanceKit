# BalanceKit · Find the upgrade that makes players wait

[Try the demo](https://jigballeta.github.io/BalanceKit/) · [Download the offline app](https://github.com/jigballeta/BalanceKit/releases/latest/download/BalanceKit.html) · [Editor guide](docs/editor.md) · [Connect an agent](docs/agents.md)

BalanceKit is an open-source game balance debugger. Model your economy, replay individual players and catch regressions before release. The simulation runs locally with no runtime dependencies. AI is optional.

**Try it in 30 seconds.** Open Tideglass Harbor and choose **Fix it → Search → Apply candidate**. The ferry's P90 wait drops from **4m 17.3s to 2m 22.4s** on seed 42. Both failing checks pass. Undo and run again to see the original bottleneck.

![Harbor showing a failed ferry check, the scenario graph and the distribution of wait times](preview.png)

[Dark mode](docs/dark.png) · [Crystal Quarry](docs/quarry.png)

## Try your own balance check

Save JSON in the editor. With Node.js 20 or newer, check it from any folder.

```sh
npx balancekit check scenario.json
```

The command exits 1 when a check fails, so you can use it in CI. To try the included examples, run these from a copy of the source.

```sh
node cli.js check examples/harbor.json
node cli.js optimize examples/harbor.json ferry cost 600 1150 12
node cli.js compare examples/harbor.json examples/harbor-fixed.json
```

The first command deliberately exits 1. The second tests 12 prices and proposes 700. Its grid differs from the editor defaults. The third checks for regressions. Use `check --json` for the full machine-readable report. See [CLI and simulation rules](docs/scenarios.md).

## What can I model?

- [Foundry](docs/scenarios.md#competing-purchases) compares buying more miners with saving for a factory.
- [Summit Trail](docs/scenarios.md#trace-a-behavior) lets you replay players who quit or lost an encounter.
- [Tideglass Harbor](docs/scenarios.md#character-matchups) includes combat, [loot guarantees](docs/scenarios.md#loot-probabilities) and a prestige reset.
- [Crystal Quarry](docs/quarry.md) tests a price spike against 32 simulated cohorts.
- [Engine export](docs/engines.md) supplies runtime data for Godot, Unity and Roblox Studio.

These results describe the model. Validate its assumptions against real playtests.

## Connect Codex, Claude Code or another MCP client

With Node.js 20 or newer, run the command for your client. There is nothing to download first.

```sh
codex mcp add balancekit -- npx -y --package=balancekit balancekit-mcp
claude mcp add --transport stdio balancekit -- npx -y --package=balancekit balancekit-mcp
```

On Windows, put `cmd /c` before `npx`. See [other clients and running from source](docs/agents.md).

The [13 read-only tools](docs/agents.md) work with local stdio clients. Your agent provider may receive the data you share.

## Find it on Glama

[![jigballeta/BalanceKit MCP server](https://glama.ai/mcp/servers/jigballeta/BalanceKit/badges/score.svg)](https://glama.ai/mcp/servers/jigballeta/BalanceKit)

Browse the 13 tools and check the quality score on the Glama listing.

[Contribute a scenario](CONTRIBUTING.md) · [MIT license](LICENSE) · [Changes](CHANGELOG.md)
