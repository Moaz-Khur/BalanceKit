# Contribute to BalanceKit

Start with a reproducible pacing problem. Can you find a small economy where the average looks healthy but slower players wait too long?

- Add a fictional config in examples with a descriptive filename. Include the seed, expected worst level and the pacing rule it illustrates. Keep private game data out of submissions.
- Add a test under test that reproduces the result. Use node --test from the project root. For browser changes open index.html at desktop and phone widths and check the keyboard path.
- Explain the user problem, observed behavior and before/after numbers in your pull request. Declare any dependencies or changes to the simulation assumptions. A maintainer should reproduce the example before merging.
- Keep the shared engine deterministic. Update both client and server semantics when changing fields. Preserve the current fixture or document any expected numerical changes.

## Useful first projects

When changing protocol behavior, install the optional development dependency with `npm install --no-save --package-lock=false @modelcontextprotocol/sdk@1` and run `node scripts/mcp-smoke.cjs`. This checks every tool through an independent stdio client. Run the [browser checks](docs/editor.md#browser-verification) for UI work.

1. Add a flat-price tutorial where the opening upgrade is the slowest. Provide a failing example and a corrected config.
2. Add an accessible CSV download of the player replay and test the elapsed time total.
3. Add a chart alternative listing P10, median and P90 together for keyboard users.

For larger features such as rebirths or offline earnings, discuss the assumptions and a tiny worked example first. Feedback, documentation fixes and translations are welcome. Treat others respectfully.
