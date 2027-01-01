#!/bin/bash
# all frames of the given rows, 35 to a picture
i=0; for r in $*; do n=$(node -e "process.argv.splice(1,9,'x','a1.js','a2.js','a3.js','a4.js','a5.js');const S=require('./load.js');console.log(S.find(s=>s.id==='$r').B.filter(b=>!b.st.lead).length)"); for ((a=0;a<n;a+=35)); do z=$((a+35)); m=$(( (n-a>35?35:n-a) )); h=$(( ((m+4)/5)*217+12 )); ./grid.sh g_${r}_$a $r $a $z $h & i=$((i+1)); [ $((i%4)) = 0 ] && wait; done; done; wait
