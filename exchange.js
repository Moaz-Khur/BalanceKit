// Build a plain JSON resource with precomputed values for game runtimes.
(function(root){
  'use strict'
  const sim=typeof module!=='undefined'?require('./scenario'):root.Scenario
  function encode(s){
    sim.compile(s)
    const nodes=s.nodes.map(n=>{
      const {x,y,...data}=n
      if(n.type==='progression'){
        data.costs=Array.from({length:n.levels},(_,i)=>Math.ceil(n.base*n.growth**i))
      }
      if(n.type==='loot'){
        const total=n.items.reduce((sum,row)=>sum+row.weight,0)
        let cursor=0
        data.thresholds=n.items.map(item=>(cursor+=item.weight)/total)
      }
      return data
    })
    return structuredClone({format:'balancekit/v1',title:s.title,start:s.start,
      currencies:s.currencies,nodes})
  }
  const api={encode}
  if(typeof module!=='undefined')module.exports=api
  else root.BalanceExchange=api
})(globalThis)
