process.argv.splice(2,9,'a1.js','a2.js','a3.js','a4.js','a5.js');const S=require('./load.js');const fs=require('fs');S.forEach(s=>fs.writeFileSync('txt_'+s.id+'.json',JSON.stringify({L:s.L,G:s.G})));
console.log(S.find(s=>s.id==='r70').L[12],'|',S.find(s=>s.id==='r70').L[21],'|',S.find(s=>s.id==='r76').L[28]);
