import{readdirSync as R,readFileSync as F,writeFileSync as W}from'fs'
for(let f of R('/input')){let t=(F('/input/'+f)+'').match(/\S+/g);W('/output/'+f.replace(/in$/,'out'),t.slice(1).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n')+'\n')}
