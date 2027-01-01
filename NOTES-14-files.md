# The 14 files: what each one must follow (read 2027-01-01)
Every file: pastel template, ultra wide opens and closes WITH VO, mid centre / mid left between, background pans with presenter, guide rules. Their own art (dark blue board, cartoon teacher) is replaced by the template.
Drive pages: open in the built-in browser, Continue, then the "HTML" (code) view to read the text.

- **6** G06C07ST2J2 Always another between. Google Doc v5, about 2:20. One number line 0 to 1 all through, new marks shorter than old, zooms keep end labels, fractions stacked. Frame table (F1-F13) differs slightly from the script words: follow the script. Ending line: yes.
- **16** G04C05ST4J1 Fraction of a collection. Draft video 4:02 (scripts/r16.txt, auto transcript: "hole" = whole). Rotis, 2 then 4 friends. Ending: yes.
- **36** G07P1C03ST1J2 Why always ten. Notes only in column R, no script. Claude writes VO. Two lines WORD FOR WORD: "Each place is ten times the place to its right", "Each place is one-tenth of the place to its left". Also quoted: "Every one of them measures this pencil. So why always ten?", "And so on", "A unit is split into ten so its parts fit the chart we already count with". Order: pencil on tenths/fourths/sixteenths scales; 281 chart; ten ones/tens/hundreds; divide by ten down to one; arrow carries past one, bold divider; tenth; hundredth; faded unlabelled places; quarter floats to Tenths, does not fit, drifts back. Ref BTLA-VID-CBSE-MAT-G5-C05-91 (not seen).
- **42** G07P1C08ST5J1 Finding the whole. Aarav, 3/8 of earnings = Rs 75, total 200. 1:57. Three steps, 8-part bar. Ending: yes.
- **43** G07P1C08ST5J2 Fractions inside fractions. 48 lines, far longer than the others. Shaded = 3/32. Every line has its own on-screen cues in the file. Copies slide/turn only, never flip. Ending: yes.
- **44** G07P1C08ST5J3-J4 Four fountains. WIP in sheet. 1:42. 1, 2, 4, 5 cisterns = 12 a day, 2 hours. Ending: yes.
- **49** G07P1C08ST1J1 A fraction several times. WIP. Doc, about 3:45. Aisha = Mindie's character from the library, do not redraw: leave a marked placeholder. Bakery is story art. 3 x 2/5 = 6/5. Last two lines are narrator only, no visuals. Ending: yes.
- **52** G07P1C08ST3J1 Bigger or smaller product. WIP. No link in sheet. Row 64's note says its storyboard already exists, built from Preethi's script.
- **59** G07P1C03ST4J2 Closest to a target. Draft video 3:36 (scripts/r59.txt). Lock 3.04; keys 2.8, 2.95, 3.1, 3.25. Ending: yes.
- **64** G07P2C04ST4J2 Product and quotient. 1:40 (scripts/r64.txt). Recall of row 52's video 2.1 "Greater, less, or in between?": same board, same words, best made together. Note is cut off in the sheet itself ("Best made togeth..."). Ending: yes.
- **65** G08P2C01ST2J6 Finding the whole (percent). scripts/r65-storyboard.txt, 2:55. Same story and steps as row 42 with 10% = 75, total 750. No cross anywhere; no caption on the last words. Ending: yes.
- **69** done, version 2.
- **70** G07P1C03ST4J3 Reasoning with sums. scripts/r70-storyboard.txt is the script (24 lines), NOT the draft video: lines 12A, 20A new, 13 and 21 reworded. Hold still about 1 s after 12A and after 20A; send Kushal both times. No captions inside the video. Pop-up questions are not drawn. Finished row stays about 4 s. Ending line: NONE.
- **76** G07P1C03ST1J7 Steps on the scale. DJ's storyboard, 44 frames, 2:27. Say every line exactly, same order and numbers, stacked fractions never decimals. Goal card top left, Pattern card top right to the end. At 1:50 (before frame 37) the board holds still; if the time moves, tell DJ. Learner question and answer cards are not drawn. Ending line: NONE, and words must stay exact.

User decisions 2027-01-01: one page with a list of names, click opens the full storyboard (same as row 69). Build 11 now (6, 16, 42, 43, 44, 49, 59, 64, 65, 70, 76). Rows 36 and 52: LEAVE, the user will say tomorrow.
## VERSION 2 RULES (user feedback, 2027-01-01; replaces the old "use the team's own wording" rule)
- Mid shot, presenter in the CENTRE, is the default. Everything comes in front of the presenter (box centre about y 760). Mid left only when boxes stack one below the other or a big figure is needed (used in rows 43, 44 steps 1-2, 59).
- Fixed font sizes, never varied: question / definition / paragraph text 50; single line (keyword) box and label box 60; calculation box and free numbers 75, bigger (100) if there is space, 50 only when it is too long or too many.
- Number line like the user's reference: purple box, white line, even marks, arrow on the right, numbers below, yellow rounded outline box on the number being said. 75 where it fits, 50 for twentieths.
- Less on-screen text; Claude may reword it. "=" signs line up one below the other.
- Boxes from the review guide (https://mudigundam.github.io/video-review-guide/): label box, definition box, single line box for a single keyword, image revealer for a character or object.
- VERSION 3: every question, instruction and step heading is a PARAGRAPH BOX: helper QB in eng.js, Lato 50, sentence case, left aligned, words fill in as they are read; o.a puts the answer in a small box beside it. Single line box 60 is only for a keyword.
- VERSION 3: no box touches another. Clear gap of at least 24 px on every side, measured by audit.sh (reports GAP / EDGE). audit.sh must say CLEAN for every row (row 70's two "size 83" lines are a deliberate pulse).
- QUESTION COMES BACK: wherever a question is asked and later solved, bring the same question back once the working is done, with the answer in a small box beside it (QB with a:'*answer'), both size 50. Skip only when there is no definite answer (user, 2027-01-01). Row 69 asks no question; row 64's answers are in its table.
- BOX PLACE: a box in front of the presenter is always centred on the presenter (x 415 when the presenter is mid left, 960 when in the middle), never between the presenter and the figure. Long workings go to size 50 so they fit; only a question with its answer box may run further right (user's mark on row 43 line 6, 2027-01-01).
- Never end with "I'll see you soon" or similar; write a different closing line.

## Built: Fractions-and-Decimals-storyboards.html (12 storyboards, version 3; row 44 is version 3, row 43 is version 5, the rest are version 4). Version 1 is in old-version-1/.
Source: source-all-storyboards/. Voice lines in vo.js. Edit a1.js (rows 6, 16), a2.js (59, 64), a3.js (42, 65, 44, 49), a4.js (70, 76), a5.js (69, 43); helpers in eng.js. Then: node load.js a1.js a2.js a3.js a4.js a5.js; if voice lines changed, node dump.js and python3 au.py; then python3 build.py "<output path>". Layout check: page address #audit/r42; all frames: #grid-r42.
Open points: row 70 and 76 closing lines written by Claude (DJ to OK 76); hold times to Kushal/DJ come from the FINAL video; Aisha (49) and Aarav (42, 65) are marked spaces for library art; rows 44, 49 still WIP in the sheet; row 59 ends "Thank you." from the draft.

## Drawing feedback (ink.js, added 2027-01-01)
The user draws on a frame (pen, line, arrow, circle, square) with an optional note. To read it: in the built-in browser page run inkText(SBS.find(s=>s.id==='r6')) for each storyboard, or the user pastes "Copy my feedback". Each mark starts tool/colour/thickness (older marks: tool only). Coordinates are in 1920x1080: pen = points; line/arrow = start, end; circle/square = two opposite corners. Saved under ink-<row id>-1 as "line:letter position".
Read each drawing against that frame's elements (positions in a1-a5.js), fix that frame AND the frames before and after that share the same layout. Do not change a line's VO or cue words while feedback is open, or marks move to the nearest frame. After fixing, ask before clearing the user's marks.

Interface: buttons are icons (IC / setI in page.js), the name shows on hover. Keep it that way; no worded buttons (user, 2027-01-01).
The browser pane keeps an old copy on reload: open the file again with a new ?v= at the end of the address.
