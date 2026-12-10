import*as F from'fs'
let e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output'
F.readdirSync(I).map(f=>F.writeFileSync(O+'/'+f.slice(0,-2)+'out',(F.readFileSync(I+'/'+f)+'').match(/\S+/g).slice(1).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n')+'\n'))
