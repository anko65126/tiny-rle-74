import*as F from'fs'
F.readdirSync('/input').map(f=>F.writeFileSync('/output/'+f.slice(0,-2)+'out',(F.readFileSync('/input/'+f)+'').match(/\S+/g).slice(1).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n')+'\n'))
