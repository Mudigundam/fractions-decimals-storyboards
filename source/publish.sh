#!/bin/bash
# publish.sh "what changed": copies the page, notes and source to GitHub and waits until the live link matches
set -e; export PATH="$HOME/.local/bin:$PATH"; S="$(cd "$(dirname "$0")/.." && pwd)"; R=Mudigundam/fractions-decimals-storyboards; W=$(mktemp -d)
G=(git -c http.postBuffer=100000000 -c credential.helper= -c credential.helper='!gh auth git-credential')
"${G[@]}" clone -q --depth 1 https://github.com/$R.git "$W/r"; cd "$W/r"
git config user.name Mudigundam; git config user.email "$(gh api user -q .id)+Mudigundam@users.noreply.github.com"
cp "$S/Fractions-and-Decimals-storyboards.html" "$S/NOTES-14-files.md" .; cp "$S"/source-all-storyboards/* source/
git add -A; git commit -q -m "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; "${G[@]}" push -q origin HEAD:main
U=https://mudigundam.github.io/fractions-decimals-storyboards/Fractions-and-Decimals-storyboards.html
for i in $(seq 1 11); do curl -s "$U?$RANDOM" -o "$W/live.html"; cmp -s "$W/live.html" "$S/Fractions-and-Decimals-storyboards.html" && { echo "live link matches"; exit 0; }; sleep 6; done; echo "not live yet"; exit 1
