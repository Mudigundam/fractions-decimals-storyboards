#!/bin/bash
for p in "r6 r16 r59" "r64 r42 r65" "r44 r49 r70" "r76 r69 r43"; do (for r in $p; do ./audit.sh $r > au_$r.txt; done) & done; wait
