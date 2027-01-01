#!/bin/bash
# grid.sh name row from to height
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --user-data-dir=$PWD/chr_g$1 --hide-scrollbars --window-size=1900,$5 --virtual-time-budget=4000 --enable-logging=stderr --screenshot=$PWD/$1.png "file://$PWD/test.html#grid-$2/$3/$4" 2>&1 | grep -i uncaught | cut -c1-250
