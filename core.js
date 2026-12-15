// Browser and Node share the same synchronous, deterministic engine.
(function (root) {
  'use strict'
  const defaults = Object.freeze({
    players: 1000, seed: 42, income: 5, price: 90, growth: 1.58, boost: 1.36,
    stages: 12, wall: 8, surcharge: 6, target: 180
  })
  const bounds = {
    players:[1,10000], seed:[0,4294967295], income:[0.1,10000], price:[1,100000],
    growth:[1,2.5], boost:[1,2.5], stages:[2,24], wall:[1,24],
    surcharge:[1,20], target:[1,86400]
  }
  const integers = ['players','seed','stages','wall']
  function config(input={}) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw Error('Expected a JSON object')
    for (const key of Object.keys(input)) if (!Object.hasOwn(defaults,key)) throw Error('Unknown field '+key)
    const c = {...defaults,...input}
    for (const [k,[min,max]] of Object.entries(bounds)) {
      if (!Number.isFinite(c[k]) || c[k]<min || c[k]>max || (integers.includes(k) && !Number.isInteger(c[k])))
        throw Error(k+' must be '+(integers.includes(k)?'an integer ':'')+'between '+min+' and '+max)
    }
    if(c.wall>c.stages) throw Error('Spike level must be within the upgrade count')
    return c
  }

  // Derive a stable stream per player so a single replay matches the cohort.
  function journey(c,id) {
    let state=(c.seed+Math.imul(id,0x9e3779b1))>>>0
    function random() {
      state=(Math.imul(state,1664525)+1013904223)>>>0
      return state/4294967296
    }
    const activity=0.6+0.6*random()
    let elapsed=0
    const events=[]
    for(let level=1;level<=c.stages;level++){
      const cost=Math.ceil(c.price*c.growth**(level-1)*(level===c.wall?c.surcharge:1))
      const rate=c.income*c.boost**(level-1)*activity*(0.85+0.3*random())
      const wait=cost/rate
      elapsed+=wait
      events.push({level,cost,rate,wait,elapsed})
    }
    return events
  }
  function inspect(input,id) {
    const c=config(input)
    if(!Number.isInteger(id)||id<1||id>c.players) throw Error('Invalid player ID')
    return journey(c,id)
  }
  function quantiles(values){
    values.sort()
    const at=q=>values[Math.ceil(values.length*q)-1]
    return {p10:at(.1),p50:at(.5),p90:at(.9)}
  }
  function run(input) {
    const c=config(input)
    const totals=new Float64Array(c.players)
    const waits=Array.from({length:c.stages},()=>new Float64Array(c.players))
    let stalled=0
    for(let i=0;i<c.players;i++){
      const events=journey(c,i+1)
      if(events.some(e=>e.wait>c.target)) stalled++
      for(const e of events) waits[e.level-1][i]=e.wait
      totals[i]=events.at(-1).elapsed
    }
    const levels=waits.map((w,i)=>({level:i+1,...quantiles(w)}))
    const worst=levels.reduce((a,b)=>a.p90>=b.p90?a:b)
    const failed=levels.filter(l=>l.p90>c.target).map(l=>l.level)
    return {config:c,finish:quantiles(totals),stalled,levels,worst,failed,pass:!failed.length}
  }
  // Preserve the highest feasible spike multiplier on a 0.01 grid.
  // Only one stage changes, so reuse its stable rates and verify the full result.
  function optimize(input){
    const c=config(input)
    const rates=new Float64Array(c.players)
    for(let i=0;i<c.players;i++) rates[i]=journey(c,i+1)[c.wall-1].rate
    rates.sort()
    const rate=rates[c.players-Math.ceil(c.players*.9)]
    const base=c.price*c.growth**(c.wall-1)
    let n=Math.round(c.surcharge*100)
    while(n>100 && (n/100>c.surcharge || Math.ceil(base*(n/100))/rate>c.target)) n--
    const result=run({...c,surcharge:n/100})
    return {before:c.surcharge,after:n/100,result}
  }
  const api={defaults,bounds,integers,config,inspect,run,optimize}
  if(typeof module!=='undefined') module.exports=api
  else root.BalanceKit=api
})(globalThis)
