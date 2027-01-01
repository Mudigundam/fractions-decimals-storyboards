#!/bin/bash
# shot.sh name size hash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --user-data-dir=$PWD/chr_$1 --hide-scrollbars --window-size=$2 --virtual-time-budget=4000 --enable-logging=stderr --screenshot=$PWD/$1.png "file:///Users/tnladmin/Manju%20Claude/storyboards/Fractions-and-Decimals-storyboards.html#$3" 2>&1 | grep -i "uncaught\|CONSOLE" | cut -c1-250
