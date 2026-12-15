# Crystal Quarry

Open [Quarry](https://jigballeta.github.io/BalanceKit/#quarry) and choose Optimize. On seed 42, the price multiplier falls from 6× to 2.15× and peak P90 falls from 472.63 to 169.37 seconds. Of the 1,000 simulated players, 53 still exceed the 180-second limit at least once.

Level L costs `ceil(price × growth^(L−1) × spike)`. Spike equals surcharge at the wall and 1 elsewhere. Income is `income × boost^(L−1) × activity × variation`. Players spend their entire balance at purchase. Activity is sampled once per player from [0.6, 1.2). Variation is sampled per upgrade from [0.85, 1.15). Everyone finishes.

Each level passes when the nearest-rank 90th percentile wait meets the target. Optimization lowers the spike on a 0.01 grid down to 1×. It uses the selected seed and 31 deterministic alternatives. The edited level has a 5% safety margin. Other levels must meet the original target. Check top-level pass for all cohorts and result.pass for the selected seed.

```js
const {run, inspect, optimize} = require('./core')
const settings = {players: 2000, seed: 8, wall: 6, target: 150}
console.log(run(settings).failed)
console.log(inspect(settings, 47))
const proposal = optimize(settings)
if (proposal.pass) console.log(proposal.result.config)
```

Run `node scripts/seed-audit.cjs` to check [tuned Quarry](../examples/tuned.json) and [fixed Harbor](../examples/harbor-fixed.json) across seeds 0–199. This checks the supplied fixtures. Other projects and player populations need their own validation. Scenario grid searches use the project's seed only.
