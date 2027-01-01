# Nightcap: progress

## Finish time, break and reminder (1.39.0, 2 Jan 2027)

Branch `claude/night-tools`, on `claude/closing-bomb-pot` (1.38.0, pull request 26).
- Built: `src/lib/night.ts` (rules), `src/components/night.tsx` (host buttons, line in the player view, pill on the Table), `reminderText` in `src/lib/settleText.ts`. The rules are in `CLAUDE.md`.
- Game time (Running) still runs in a break. Only the clocks of the players stop.
- Not built: a sound or a notification at the finish time.

## Closing bomb pot (1.38.0, 2 Jan 2027)

Branch `claude/closing-bomb-pot`, on main (1.37.0).
- Built: a Bomb pot button on the Hands tab and on End Game (`src/lib/bombPot.ts`, `src/components/bombPot.tsx`). The rules are in `CLAUDE.md`.
- The owner's case is the main test: 47 chips moved off the table first, then credited to one winner, in a live, reopened and closed game. Names and amounts per player in the test are made up.
- Not built: cards and a board for the bomb pot.

## Four tools for a home game (1.37.0, 1 Jan 2027)

Branch `claude/home-game-tools`, with main (1.36.0, pull request 24) merged in.
- Built: Keep screen on, the backup card on Home, Same players as the last game, Head to head. The rules are in `CLAUDE.md`.
- A phone that made a backup before 1.37.0 has no date for it, so the card shows once. A restore or a new backup sets the date.
- Checked in Chrome at 390 px, light and dark. The screen lock was checked with a stand-in for the browser call: on in the recorder and the Table, off elsewhere and with the switch off.
- Not checked: the screen lock on a real iPhone (iOS 16.4 or later; older Home Screen apps may ignore it).

## School, tournaments (8 lessons, 1.36.0, 1 Jan 2027)

- Part Tournaments in `src/learn/deep/plan.ts`: levels, antes, shovechart, callshove, icm, bubble, finaltable, winheadsup. One file and one test each in `src/learn/deep`.
- `icm(stacks, prizes)` in `src/learn/deep/check.ts` gives what a stack is worth. New words: Ante, Bubble.
- The critique also grades all-ins at 5 and 15 BB. It counts chips only and does not know the prizes.
- Sources and limits: `docs/SCHOOL-SOURCES.md`. Every card was walked at 375 x 667, dark.
- Tournament games stay parked (`FEATURES.tournaments`). The lessons show in School all the same.

## Crash on a page change in WebKit (1.35.1, 31 Dec 2026)

- Cause: WebKit 26.6 (Playwright on Windows) crashes when `document.startViewTransition` swaps in a large page while any CSS animation or transition runs. With a live game, the pulsing dot on Home was enough: Home to New Game crashed 3 of 3. A page of 12 lines with no Felt code crashes too.
- Fix: on WebKit a page change uses no view transition. The new page fades in for 200 ms (`canTransition`, `fadeSwap`, `src/lib/viewSwap.ts`). Other browsers keep their transitions. Every new `startViewTransition` call must ask `canTransition` first.
- Lost on WebKit: the Log hand morph, the glide of a game name, and the glide of the mark from the Start view. Tab swipes, sheets and the swipe back on the hand page are the same as before.
- Tried first: stop the animations two frames before the transition. Single page changes were safe (0 of 51 runs), but quick changes still crashed in some runs.
- Not known: if a real iPhone crashes. WebKit 2.52.6 on Linux does not. Open `docs/webkit-crash-test.html` on an iPhone (it crashes the WebKit that has the bug, 5 of 5). If it passes, set `WEBKIT_TRANSITIONS` to true in `viewSwap.ts`, and the transitions are back.

## The open checklist (1.35.0, 31 Dec 2026)

Pull request 22, with main (1.34.0, pull request 21) merged in.
- Built: `TabPeek` (the neighbour page in a tab drag), `closeGroups` in `src/lib/format.ts` (closes from before `Game.pauses`), `handsWonOf` (one count for hands won), the doubled CSS rules merged into one place each. The filter of Leaderboard and Stats leaves the page of the Players list.
- Found by the checks and fixed: the button on the Table never glided, because `.tf-noanim` stopped it on each new hand. The all-in sheet and Button in the quick editor had no players in a closed game. Showdown was cut off in the Table timeline.
- CSS merge: computed styles of all elements on 11 screens were the same before and after. The shared report loads `styles.css` without the later files, so its count bars and the lines of its tips now have the app's spacing (44 px value column, 6 px between lines).
- Not seen: a real iPhone, a cast to a TV, two phones. The list is in `docs/CHECKLIST.md`.

## School, second course (45 lessons, 1.32.0, 31 Dec 2026)

- 1.32.0 is on main (pull requests 16 and 18). 1.32.1: Hands to play has a line of the share each seat raises (`opens` in `src/learn/more.ts`, worked out by `openShares`). 1.33.0: the BTN has eight hands of its own (`BTN_ONLY` in `src/report/critique.ts`, source in `docs/SCHOOL-SOURCES.md`), in the chart, the practice and the critique; the CO and SB keep one list. 1.34.0: the critique sees short and deep stacks and boards with four cards of one suit or to a straight (rules in `docs/SCHOOL-SOURCES.md`, tests in `src/report/stacks4.test.ts`).
- Roadmap approved by the owner on 30 Dec: one agent for each lesson.
- Plan and order: `src/learn/deep/plan.ts`. Rules for a lesson: `docs/SCHOOL-WRITING.md`. Checker: `src/learn/deep/check.ts`.
- State, 31 Dec: done. All 45 lessons are written, reviewed, wired and seen at 375 x 760 (every card). 86 lessons have checked sources, which are all Advanced strategy and People lessons and some Math and Basic strategy lessons. Version 1.32.0, pull request 16, with main (pull request 17) merged in. The language of all 45 was reviewed against the stop-slop and humanizer rules. Next: the owner merges it. Not done: teach the critique the spots in `docs/SCHOOL-SOURCES.md`.
- Credits for higher-level lessons (owner, 31 Dec 2026). Data in `src/learn/credits.ts` by lesson: name, company, title, link, and (for our records only) the idea it supports and the date checked. The last card of a lesson has a "Learn more" row. It opens a card with sources only: the heading "Source" (or "Sources"), a line "Name, Company", then the article or chapter title, linked to the exact page. Nothing else is on the card: no "worked out by Nightcap", no "No source found", no idea text. Links use the text colour with a dotted line, never web blue. The owner refused "Where this comes from" as AI language. Credit only what is on a page that was opened, with the author named there; with no author named, show the company alone. A lesson with no verified source has no row, and the owner gets the list of those lessons in the thread. Scope: Advanced strategy, People, the 45 new lessons, and the 4 Math lessons with sources.

## Earlier (31 Dec 2026): 1.31.0, mobile refactor in seven areas (owner brief)

Branch `claude/project-thread-ntkw0u`, on main (pull request 17 merged).
- Built: font roles, no opening screen in a live game, Host and Player cards, tab bar on main tabs only, live player cards with a sheet, recorder preview and a keypad of one height, Settle Up copy and backup, School cards in four blocks.
- School cards: `More` in `src/learn/more.ts` holds `head`, `text`, one picture, `points` (two) and `key`. New lessons need `points` and `key` too; `lessons.test.ts` holds the lengths. All cards are rewritten.
- Rules that the brief replaced are changed in CLAUDE.md and the felt-ui skill.
- Checked: all tests, the build, all 249 explanation cards (Chrome 375x667, WebKit 390x844), and the questions and takeaways of 6 lessons (375x667, dark and light). An arrow shows that there is more.
- Owner notes on School (31 Dec 2026): action on the cloth (`acts`), a `note` for the exception, a line per sentence, new titles, chips for words about chips, new words Slow roll and Short all-in, one more card in `raises` (250 cards; 27 have no picture). Rules in CLAUDE.md, sources in `docs/SCHOOL-SOURCES.md`. Fit without a scroll: 247 of 250 at 390x844, 134 of 250 at 375x667.
- The WebKit crash on the way to Home that was open here: see 1.35.1.

## Earlier (31 Dec 2026): 1.30.0, seven more kinds of practice

Branch `claude/school-more-practice`, on main (pull request 15 merged).
- Owner: "keep building content". The seven endless exercises planned on 25 Dec are built, 15 kinds in all.
- Practice: `facing`, `bet`, `size`. Exercises: `turn`, `sides`, `outs`, `ways`. They sit in `src/learn/drillsMore.ts`; `src/learn/drillKit.ts` holds what all practice shares (dealing, number answers, hand names).
- The critique grades the three choices, and each question has exactly one green answer. Left out on purpose: hands good players argue about, and the spots in `docs/SCHOOL-SOURCES.md` where a lesson and the critique differ. So `size` deals top pair and overpairs only, and `facing` deals no premium hand after a raise and a call.
- Counts are checked a second way in `drills.test.ts` (chips add up, outs and ways counted from the deck, the turn read from the bets).
- Review keys: `drill:<id>`, so a missed question comes back with new cards.

## Earlier (30 Dec 2026): 1.29.0, 20 lessons from the pros

Branch `claude/project-thread-xd47dv`, not on main yet. 1.28.0 is on main (pull request 13 merged).
- Owner: 20 new lessons from what pros teach (people, math, ranges, sizing, blockers), one agent per lesson. School has 83 lessons: 3 new in Basic strategy, 4 in Math, 9 in Advanced strategy, 4 in People.
- Owner (30 Dec 2026): a lesson is a card flow, not a long page. `src/learn/flow.ts` holds the steps, the frames of a played hand and the reducer (tested for all lessons); `src/screens/LessonFlow.tsx` draws the cards; `src/screens/learnParts.tsx` holds what lessons, practice and quizzes share. The words sheet is `Meanings`. His dark colours (#121417, #1E2229, #1A73E8) apply to a lesson in the dark theme only, not to the rest of the app.
- Owner (30 Dec 2026): the cards were too flat, with dead space at the top. Now: felt stage, two-tab table (`TWO_WAYS`, `src/learn/stage.ts`), tag, card edge, button glow. Text starts at the top of every card.
- Owner (30 Dec 2026): every board splits into flop, turn and river, in the whole app (`.felt-board`, `boardLine`).
- Owner (30 Dec 2026): dotted poker words with an example on the cloth, Complete Lesson on the last card, cards also turn with a mouse drag.
- Owner (30 Dec 2026): lessons keep the tab bar and their place, `< School` and a list of all cards, Check Answer with a verdict, For you as its own card, progress bars per topic, Go to School opens Host on the School tab.
- The lesson `often` was unreachable, because the Look up page had the same address. That page is `learn/chances` now, and a test holds the two apart.
- A word question can carry a played hand (`hand` in `ChoiceSpot`): the page then draws the table and one line per action. 38 of the 62 new questions have it.
- Owner (30 Dec 2026): build on each chapter and flesh it out before adding more nuance. That is done for all 83 lessons. Each lesson gets In full (`src/learn/more/<topic>.ts`, 3 parts). A new lesson needs one too, and `lessons.test.ts` holds the figures.
- Owner (30 Dec 2026): the 3-1-1 split is about the board (flop, turn, river), always. The tab bar stays evenly spaced.
- Sources for each lesson, and the spots where a lesson and the gameplay critique differ: `docs/SCHOOL-SOURCES.md`. Open question to the owner: teach the critique these spots, or leave the difference.
- Basic strategy has two parts now (Before the flop, After the flop). After the flop in Advanced strategy and the whole of People hold 10 lessons, the most for one heading: the next lesson there needs a new part.
- Old lesson ids, questions and hands did not change, so progress and Review lists stay (checked in a browser with a saved score).
- Checked in Chrome at 390 px (dark) and 320 px (light): all 83 lessons stepped through to the takeaways and all 223 questions answered, no error, nothing off the side. At 390 or 320 px about 1 in 5 questions needs a short scroll to reach the last answer. Not checked: a real iPhone.

## Earlier (26 Dec 2026): 1.28.0, School reads like a person wrote it

Branch `claude/project-thread-w1e3kh`. 1.27.0 is on main (pull request 12 merged).
- Owner: the lessons sound "absolutely claude-written, with short sentences and no connectors"; show the diagram, and break the action into single lines.
- Cause: the ASD-STE100 rule. School is now an exception (CLAUDE.md, UI copy). Text of all 63 lessons, the practice answers and part of the word list rewritten with `stop-slop` and `humanizer`. Grades, cards, figures and option labels did not change.
- `steps` on a choice question: the action, one line per step. `example.hand`: the action of an example, drawn as a table with `Scene` (src/screens/Learn.tsx).
- `src/learn/kept.ts`: a question with new wording keeps its old key, so Review lists stay. When an `ask` or `steps` changes again, add the new key there.
- The planned exercises below are still open.

## Earlier (25 Dec 2026): 1.27.0, five new Rules lessons (stopped early, usage limit)

Branch `claude/project-thread-w1e3kh`. 1.26.0 is on main (pull request 11 merged).
- Owner: "create more lessons and exercises", then "wrap up at the next check point". Done: 5 lessons in Rules (`five`, `slang`, `raises`, `showdown`, `wrong`), 63 lessons in all. No new exercises yet.
- `since` on a lesson marks one that came with an update. `nextStep` does not call back a player who is in a later section for it, and offers it at the end. The list says New.
- Basic strategy has 10 lessons, the most for one heading. Give its lessons a `part` (Before the flop, After the flop) before adding one. Exercises must stay under 6 lessons, or it gets a quiz.

Next, planned and not started:
- Basic: small pairs after the flop, when you only called.
- Math: what flops look like, the EV of a bet with a draw, swings.
- Advanced: paired and one-suit flops, pots after a re-raise, run it two times.
- People: play with friends, winning or tired, tricks of your own mind.
- Endless exercises: built in 1.30.0.
- Test each new figure, and ask the critique for a grade before writing the text of a hand question.

## Earlier (24 Dec 2026): 1.26.0, School closes the loop

Branch `claude/project-thread-ltx34f`. 1.25.0 is on main (pull request 10 merged).
- Owner: "Drive the academy project further". No new lessons: the work is on what happens around the 58 lessons.
- `nextStep` (src/learn/progress.ts): the main card shows the next lesson, or the section quiz when its lessons are done. A quiz never calls back a player who is in a later section.
- Section quiz (`learn/quiz/<section>`): 6 questions from 6 lessons, 5 to pass. A pass offers the next section and marks the unread lessons as read (`READ`), so scores stay.
- Review (`src/learn/review.ts`): `felt-learn-review` holds `{ n, due }` for each missed question. Right on three days (WAIT = 1, 3) takes it off. The old list `felt-learn-missed` is read once and left in place.
- Practice misses are kept by kind (`drill:odds.ev`), not by cards, so they come back with new cards. `DRILL_LESSON` and `ODDS` name the lesson for each kind.
- `held` (src/screens/Learn.tsx): Back from a lesson returns to the same answered question.
- Fixed: `nutsDrill` said "possible" for hands the board cannot give (62 of 120 test boards).
- Tests for one part only: `npx vitest run src/learn/drills.test.ts -t "<practice id>"`.
- Checked in a browser at 390, 375 and 320 px wide, light and dark. Not checked: a real iPhone.

## Earlier (24 Dec 2026): 1.25.0, School in seven sections, with pictures

Branch `claude/project-thread-f3ss38`. 1.24.0 is on main (pull request 9 merged).
- Owner: seven sections (Rules, Basic strategy, Math, Advanced strategy, People, Practice, Exercises). Rules starts from zero. Poker words are links that open their meaning. Questions and explanations have pictures and plain sentences. Jargon such as EV is fine once a lesson has taught it.
- Lessons sit in `src/learn/topics/*.ts`, one file per section. `part` groups the lessons of Math and Advanced strategy. The order rule is tested: no lesson uses a poker word before the lesson that explains it (`in` in `src/learn/words.ts`).
- Pictures: `src/screens/learnPics.tsx` (`TablePic`, `WhyPic`, `Bars`, `Piles`). A choice question takes `chips`, `bars`, `seats`, `sum` or `five` (src/learn/spots.ts).
- Practice and Exercises: 8 generators in `src/learn/drills.ts`. Answers are worked out from the cards. `shareOf` counts every run-out after the flop and samples 400 boards before it.
- Math figures are held by a test ("the Math figures are right").
- Lesson ids and old questions did not change, so progress stays.
- Checked in a browser at 390 x 844, 375 x 667 and 320 px wide, light and dark theme. Not checked: a real iPhone.

## Earlier (24 Dec 2026): 1.24.0, School from your own hands

Branch `claude/project-thread-f3ss38`. 1.23.0 is on main (pull request 8 merged).
- Owner, later: "take it as far as you can". Added:
  - For you: `useFocusRead` (src/learn/forYou.ts) reads all closed games, one at a time, after the page is in. `LESSON_FOR` (src/learn/reads.ts) maps each weakness to a lesson. It stays out of src/report, because the report has no lessons.
  - Look up (`learn/ranks`, `learn/chart`, `learn/points`, `learn/words`). Mixed questions (`learn/practice/mixed`, `mixedFrom`). A round shows the lesson title only after the answer.
  - Back from a lesson returns to the page that opened it (School, Stats, One line per lesson).
- No more lessons or topics planned: the owner wants fewer topics and less scrolling.
- Checked in a browser at 390 x 844 and 375 x 667 with made-up games. Not checked: a real iPhone.

## Earlier (24 Dec 2026): 1.23.0, School on one screen

Branch `claude/project-thread-f3ss38`. 1.21.0 and 1.22.0 are on main.
- Owner: takeaways first and the rest as optional expansion; fewer topics with lesson counts; minimal scrolling; keep the main button; a vertical navigation bar that expands on click.
- `TOPICS` (src/learn/lessons.ts) replaces `LEVELS`: 5 topics, 4, 8, 5, 10 and 4 lessons. Lesson ids and questions did not change, so progress stays. Order: a lesson uses only what earlier ones teach.
- `Fold` (src/screens/Learn.tsx) is the row that opens, for topics and lesson parts. The open topic is kept until Felt closes.
- `READ` (-1, src/learn/progress.ts): done with no questions answered.
- Checked in a browser at 390 x 844. Not checked: a real iPhone.

## Earlier (24 Dec 2026): 1.22.0, more lessons

Branch `claude/project-thread-f3ss38`. It contains 1.21.0 (pull request 6), so merging it makes both live.
- Owner: "add more lessons and keep this format".
- `src/learn/lessons.ts`: 31 lessons in 7 levels (were 18 in 5). New levels: Turn and river (`later`), The whole night (`night`). (Replaced by 5 topics in 1.23.0.)
- The 18 old lessons, their ids and their questions did not change, so progress on a phone stays.
- Use a word question where the critique cannot give the grade: folding top pair to a big bet, straddles, two players, and an all-in with 6 to 12 BB (the critique calls it too big).
- An example must not show the hand of a question in the same lesson. A test holds this since 1.24.0.
- Checked in a browser at 390 px. Not checked: a real iPhone.

## Earlier (24 Dec 2026): 1.21.0, School

Branch `claude/project-thread-unrfp6`. 1.17.0 to 1.20.0 are on main (pull request 3 merged).
- Owner: "a single-click SCHOOL option, housed with Home, Games, Players, Settings", also in the middle of a game, for host and player.
- Learn is now School, the fourth tab. The route (`learn`) and the storage keys did not change.
- `schoolIsTab` (src/router.ts) decides between the tab and the page with Back. `learnFrom` holds the game screen it was opened from; `goTab('learn')` clears it.
- `tabPos('learn', sub)` is -1 for a lesson, so lessons keep the page transition and the tab swipe cannot leave them.
- Hidden cards of an open hand are now in the recorder draft (`Draft.priv`). Before, leaving the hand lost them.
- The Learn row on Home and the Learn to play line in the Action view are gone: the tab and the button replace them.
- Checked in Chrome at 320, 375 and 390 px. Not checked: a real iPhone.

## Earlier (23 Dec 2026): 1.20.0, second review pass

Branch `claude/project-thread-ovnkib` (pull request 3) holds 1.17.0 to 1.20.0 together. Merging it to main makes all of them live.
- Viewers: `withoutOpenCount` (src/store.ts) hides the cash-outs of an open End game count from the live room and from the Table.
- Money: `rebuildTransfers` keeps paid payments; `groupSettlement` (src/screens/Group.tsx) nets each currency on its own. Undo on a paid payment works the open ones out again when they cross. The leaderboard image follows the unit on screen.
- Stack graph: `againstPar` (src/lib/stacks.ts). A rebuy between two hands was in the stack and not in the chips bought.
- Table: `runBoards` (src/lib/felt.ts) and `.tf-runs` (tablefelt.css) show one row per run, for host and viewers.
- Test: src/lib/fuzz.test.ts plays random hands (2 to 9 players, all minimum raise rules) and checks that no chip appears or vanishes.
- Not checked: a real iPhone, two real phones on one live room.

## Earlier (23 Dec 2026): 1.19.0, Learn

Built on 1.18.0 (player reads), because the lessons teach the pre-flop grades corrected there.
- Owner: "a tutorial, to teach new players (progressively) different available techniques and strategies".
- Routes: `learn` (list), `learn/<lesson>`, `learn/practice/<drill>`, `learn/words`. A sub page with no tab bar: the four tabs stay as they are. Entry: a row at the end of Home, and a text line on Start, mirrored in the static copy in app/index.html.
- Content: `src/learn/lessons.ts` (5 levels, 18 lessons), `words.ts`. No lesson is locked; the next one is the main action. Score = right at the first try, best kept, in localStorage `felt-learn`.
- `src/learn/spots.ts` turns a question into the written log that `critiqueFor` reads. `lessons.test.ts` fails when a lesson grade and the critique grade differ. After a change in critique.ts, run it and change the lesson text.
- `openFrom` (starting-hand chart) follows the critique (tested by seat). UTG raises 77 and up, A-Q and up, and suited broadways. For the edge of that range (`edgeOf`) a fold from UTG is graded green too. The practice deals skip hands where raise and fold are both fine.
- Missed questions: localStorage `felt-learn-missed`, keyed by what the question asks (`spotKey`), so a changed question leaves the list. A repeat never changes a lesson score.
- Player view: Learn to play sits under Flag a wrong update. `openLearn` keeps the game address for the tab (`felt-learn-from`), so Back returns to the game after a reload too.
- `drills.ts`: random questions graded by the critique; close prices are dealt again.
- Not checked: a real iPhone.

## Earlier (23 Dec 2026): 1.18.0, player reads

- Owner: "develop more robust insights from player play".
- `src/report/reads.ts`: every read is a count of chances, never a chip result. All cutoffs sit in `tests()`. Certainty: `sureOf` (Wilson 95%): clear = 15+ chances and the whole range past the cutoff; early = 8+ chances and the range leaves out the solid rate.
- `reads.test.ts` simulates a solid player: no false clear leak in 1,500 nights of 30, 80 or 200 hands, and a false early sign in about 1 of 10. An 80% range gave 4 of 10, so both rules use 95%.
- Card reads come from `CritClose.d` (`Decision`, with `miss`), new in critique.ts.
- Four pre-flop grades corrected in `decidePre` (the tutorial thread found the first three): any suited hand opened from the CO (now `steal`); all-in calls used the price alone (now simulated odds per hand and all-in size, `src/report/allin.ts`; the three all-in ranges are assumptions); UTG opens 77+ and suited broadways, as the commentary says; UTG with 4 players opens like the CO, with 5 like the HJ. `HandView.dealt` holds the players dealt in, because the log leaves out closing folds.
- On the one real night with cards: 21 of 734 graded actions changed, 4 of them from red to green. Every read kept its verdict; the weak hands counts fell (44 to 29, 37 to 25, 33 to 17), also because close spots (`Decision.close`) no longer count for or against.
- One read per topic. Card reads replace action reads only with 20+ graded chances over half of the hands.
- Removed: `notesFor` and `TrialPlayer.notes` (chip-based strengths and weaknesses).
- App: `src/report/readsApp.ts` pools games, grades one game at a time and keeps the result. UI: `src/components/reads.tsx`.
- Reads are worked out on the page, so they never sit in the open part of a shared report.
- The cutoffs are rules of thumb for a home table, not solver figures. Only one real night has cards entered. Not checked: a real phone.

## Earlier (23 Dec 2026): 1.17.0, whole-app review

On branch `claude/project-thread-ozrf9d`. Merging its pull request to main makes it live.
- Money: `potsAndReturns` (src/lib/hand.ts) counts folded players when it returns unmatched chips. Saved hands keep their payouts. 66 hands in the trial backups: none affected.
- Time: `runningMs`, `idleSpans` (src/lib/format.ts) and `timePlayed` (src/lib/calc.ts) leave out closed time.
- Settle Up: `settleGap` (src/lib/calc.ts) and its note in CloseTable.tsx.
- Greyed controls: `WhyHost` (src/components/ui.tsx) opens the text in `data-why` on a tap. Use `aria-disabled`, never `disabled`.
- Live link: `database.rules.json` allows 24,000 characters for a player photo. **Publish it by hand** in the Firebase console (docs/FIREBASE-SETUP.md, section 4). Until then a photo over about 1 KB can be refused.
- Removed: `birdsEye.tsx` with its CSS, and a stray rule in motion.css that broke the CSS around it in a build.
- Dev server only: the live link row can keep the words Live link off while the link is on (React StrictMode). A production build shows the row correctly.
- Not checked: a real iPhone, two real phones on one live room.

## Earlier (8 Dec 2026): joint page presentation

- Owner: review and refine the joint report presentation. Rendered on Potato Day test data at 390 px (dark) and changed scripts/trial-report.tsx, scripts/trial-report.css, src/lib/help.ts only. No figure logic changed.
- Headline: "Folds ahead" and "Bluffs won" (were "Best hand folded" and "Bets behind that won", which wrapped their tips onto a second line); NA with "No folds to read" instead of "0, Of 0 folds to a bet".
- Rows: "N of M right", None for empty rows, "Won N of the hands bet from behind", 7-2 aggression "7-2 NA, other 37%".
- Hand list: sub line names the known seats ("Known: Bel, Nat") and shows one dot per graded call or fold, worst first. Action rows: 44 px, repeated odds figure removed.
- Light theme, 320 and 430 px, and every card known: checked on 23 Dec 2026. Not checked: a real phone.
- Design rule added to docs/DESIGN-PRINCIPLES.md: a greyed control or error icon explains itself on tap.

## Earlier (6 Dec 2026): 1.15.0

Owner's 10-item list, split across 5 sessions (Felt sidebar section) plus this one.
- Item 4 (here): stack counts typed during an open hand were charged twice (Saturday cash, 5 Dec). `StackCount.inPot` from the open draft (`openHandPot`, src/lib/openHand.ts); `countBase` adds it back, older counts add wagers on streets closed before the count. Call logic and 7-2 bounty verified clean (1,229 actions, 87 pots, 11 bounty payments). Report: trial/count-investigation-2026-12-05.md (git-ignored). Open: a 10-chip Mike to Clar difference only the table can explain.
- Items 1, 2, 6: Big pips enlarges face-up Table cards; Leave cards open eye (`felt-leave-open`); `.tfp` z-index 60, 44 px controls, portrait safe-area mapping (src/css/tablefelt.css, tableFelt.tsx, Join.tsx).
- Items 3, 7: private card entries tied to a hand id (src/lib/privateCards.ts); sleeper straddle: only a call or raise ends the straddles (src/lib/hand.ts).
- Item 5: Export Game Data, one Markdown file (src/report/dataMd.ts, Report.tsx row).
- Items 8, 10: luck rating (src/report/luck.ts, `luck` / `luckPub`), sortable hand lists (`useHandSort`, `HandView.nets`).
- Item 9 (1.16.0): joint report approved by the owner and shipped (`src/report/joint.ts`, Export tick, Joint page). Open: a player with no code blocks the joint report (no Generate button on that row); Cards known counts seats with clashing entries.

## Earlier (20 Nov 2026): 1.14.0

- Critique stacks (owner): `HandView.stacks` (name to chips at hand start, exact only; new reports only). `stacksOf` adds the stack of any player who went all-in (total put in). `walk` tracks `spent`; `Spot.myMax/oppMax`; `fit()` caps every raise recommendation at the reachable street total (own chips, or the most the deepest other player can match), says All-in for N, or turns it into a call when no raise fits. `closingFor` never grades an all-in as too small.
- Check-trap (owner): a check with a monster or strong hand is held in `traps`; a later call or raise of a bet with a strong hand regrades each held check green "Good trap".
- Hand lists (owner): `HandCard` (whole-row hit button under the content; the tag sits above it), `HandBody` (streets as toggles, head = name, cards, closing pot from `streetPots`), `useHandList` (Expand all / Collapse all; `epoch` reopens every street). Rows keep the `.felt-list` row margin (`--sat-space-4`), which the old nested rows missed. "Action log" toggle label and arrow removed.
- Grade tag (owner): `CritTag` replaces the verdict text line. `Info` takes `trigger`, `className`, `label` for a custom button. `HandCrit.verdict.why` and `CritClose.why` hold the reason. Labels shortened so a tag fits 118 px.

## Earlier (20 Nov 2026): 1.13.0

- Player log (owner): `LogDrop` takes `me`; only segments with that player's colour index keep `trial-pc` and colour. Game Log tab unchanged (every player coloured).
- Compare (owner): metric names are sort buttons (`sortBy`, best first by the bold rule, players with no value last). Hold 300 ms on a name lifts the column, drag swaps it; columns glide (FLIP, 240 ms). Order lives in component state only: decided not to save it (a shared report has many viewers). "Seat order" resets.
- Settings (owner, impeccable pass): three `Section`s: Game, Minimum Raise, 7-2 Bounty. Row names drop the section word ("Win"); tips from `HELP` by label (`TIP_OF`).
- Known: Compare at 375 px already scrolls sideways by about 30 px (player name buttons are 44 px minimum). Detector flags the 3 px left border on critique notes (older).

## Earlier (19 Nov 2026): 1.12.0

- 7-2 bounty in the critique (owner): `Bounty`, `bountyFromRules` (reads the "7-2 win/hand/amount" rule rows of a report or live room), passed as `critiqueFor(..., { bounty })` from the report template and Join live commentary.
- Prize in a hand = amount x (players dealt in - 1). Holding a paying 7-2 (`is72`): `bountyPre`/`bountyPost` replace the normal decision. Revealed = cheap showdown, call when the price is under the prize. Winning/Best hand = bluff, fold rate needed = bet / (pot + bet + prize); no bluff into a calling station or 3+ players.
- Habits: `b72` = hands where the player showed 7-2. `chaser` = aggressive or loose, or showed 7-2 earlier. Commentator adds a bounty note to that player's raises and bets (limps under Revealed). Facing a chaser's bet, a weak pair calls to 33% (was 25%).
- Saturday check: Bel's 72o in #66 (Revealed, 30 prize) now limps, calls and checks green with the bounty reason.

## Earlier (19 Nov 2026): 1.11.1

- Size grades (owner: tune sizes): `Rec.lo`/`Rec.hi` hold a range of good sizes (`sized`, `band` in `decidePost`). Value bands as pot shares: strong hands 25% (dry) / 45% (wet) / 40% (river) up to 75% or the pot; top pair and overpairs 25 to 60% dry, 33 to 75% wet, 33 to 66% river; weak pair 20 to 50%; semi-bluff 33 to 75%. A calling station raises only the top of a band by 10%. Raises: 2.5 to 4 times the bet; opens 2.2 to 4.5 BB; isolation 0.75 to 1.6 times 3 BB plus 1 BB per limper. Slack: a size must miss by max(1 BB, 10% of the pot). Bluffs are never size-graded.
- Saturday data: "Bet a bit more" 50 to 33 (32 of them under 30% of the pot: real small value bets). "Raise a bit more" 15 to 7 (isolation raises under 75% of the standard size).
- `outs()` returns 0 when the hand already holds a straight or better (was "a flush, with 46 cards that make a straight").

## Earlier (19 Nov 2026): 1.11.0

- Critique rewrite (owner): basic analysis = a commentator with no cards (`commentate`, src/report/critique.ts): notes on every action at the table and on each street's cards (`HandCrit.lines`, line -1 = the cards). Advanced = first person (`thinkHand`): one decision function (`decidePre`, `decidePost`) gives both the quiz answer and the grade (`closingFor`), so they agree. `Rec.ok` = other actions graded green; `Rec.altTo` = the size for an accepted raise. One walker (`walk`) keeps pot, blinds, straddle level, raises, limpers, all-ins and last street's bettor for both layers.
- Rules fixed after an instructor pass over the Saturday data (Mike, Bel, Nat): board trips/quads text (`newCard`), story bet green (`Consistent story`), all-in = call or fold only (no re-raise in `choices`), SB completion, BB check option, isolation raise vs limpers with offsuit high cards, stab after a checked street, weak-pair raise = blue Call instead, straddle not a raise, size grades skipped on bluffs, suited marginal hands may call one raise in position.
- Hand verdict = the worst closing grade. Summary counts value bets, semi-bluffs and bluffs from the advanced pass.
- Report player page (scripts/trial-report.tsx): Result by Seat, Hand Record (grid only), Alternate Plays (`p.advice`), Action Log (every dealt hand: own entry, else shown cards, critique switch on top). Your Cards and Cards Shown removed. Critique runs for any player with logs (basic needs no cards).
- Plain words: rules for isolation raise, barrel, stab, donk bet, block bet, flat call, 3-bet, kicker, quads, heads-up. trial/plain-check.ts: no term left.
- Checked: 241 tests, build, local sample (trial/saturday-local.html via the trial-static preview) with the critique and Advanced insights on. Churchies hands from the screenshots are test fixtures only: no Churchies card data on disk. Join live commentary uses `close` and was not checked in a live room.

## Earlier (16 Nov 2026): 1.10.1

- Use jargon (owner): report add-on, ticked by default, applies to the short critique and Advanced insights (owner answers). `plainWords` (src/report/plain.ts) rewrites the finished text with ordered regex rules (longer phrases first), so ticked = text exactly as written. `useSay()` in scripts/trial-report.tsx applies it to notes, quiz questions and answers, closing comments and verdicts; the summary line has its own plain version.
- Advanced insights and Use jargon are native checkboxes in `.trial-addons` (indented, small) under the Gameplay critique switch. Checked on the Saturday data: no term left in 1756 rewritten texts (trial/plain-check.ts).

## Earlier (16 Nov 2026): 1.10.0

- Closing commentary (owner): `thinkHand` returns `{ deep, close }`. `close[street][line]` = `CritClose { g, v, text }` for each own action. The recommended action comes from the first quiz answer of that action (`recOf` parses "Raise to about N", "Bet ... (N)", "Call", "Check", "Fold", "With X: raise.") or from `recSet` (check with an aggressor behind, own bets). `closingFor` compares it with the action: grade, label, then what the action shows and what to represent next. No cards = no grade.
- Grades (owner): green good or reasonable, blue think again, red do not do this. Short notes get `g` from their verdict (`gradeOf`); a hand verdict takes the worst grade. A preflop limp that should fold is blue (Fold more often), not red.
- Report: `CloseNote` under each own line in Advanced insights. Quiz border is now muted, so blue means a grade only.
- Live commentary (owner, v1.10): `Game.liveTalk`, switch in `LiveRow` (shown while the link is on, tip `liveTalk`). `buildPub` adds `game.talk` and the report `log` (`handView`) per hand. Join `ActionLog` runs `critiqueFor` for the signed-in player (own entries, else their shown cards) and renders `Talk` at the top of each closed `HandFrame`.
- Seen while testing: a reopened and closed game showed Length 12h (was 1h 29m) with no new events. Not checked further.

## Earlier (16 Nov 2026): 1.9.1

- Quiz answers (owner): every `ask` note carries `a` (recommended action, then the reason), computed from your made hand, texture and habits. Report `QuizNote` hides it behind Show answer (`.trial-quiz-grow`). `choices()` explains call, re-raise to 3x and fold wherever a call price shows. Wet board answer names what a bettor represents and "deny the draws their equity". Preflop seat order for "players after you" uses `PRE_ORDER`.

## Earlier (16 Nov 2026): 1.9.0

- Gameplay critique (owner): `critiqueFor` in src/report/critique.ts reads each HandView's log lines back into actions (positions from "POS (Name)", amounts, pot from the blinds in `m.sub`), tracks habits from earlier hands (6+ hands: calling station, loose-aggressive, aggressive, folds to bets, tight) and writes rule notes per line plus one verdict per hand. Red entry = invalid, blue = counts, no entry = action-only notes.
- Runs inside the report template (scripts/trial-report.tsx, `CritCtx`, `CritNotes`, `CritVerdict`) after a page unlocks, so reports already online get it once the template deploys. Switch sits in Your Cards; comments use `.trial-grow` (class `trial-crit`). Tests: critique.test.ts.
- Sample: trial/build-sample.ts wraps the online Saturday report (still sealed per player) in the new template; published as a private artifact. Everett's code still fails (old code; republish the link).
- Advanced insights (owner): `thinkHand` in critique.ts writes `HandCrit.deep` (line -1 = street cards: texture via `texture()`, what the new card changes, paired high cards left). Notes tone `ask` = a question. Template: second switch "Advanced insights" (inside the critique grow); on, the deep notes replace the short ones in every action log.
- Settings > Cards: `SuitBoard` removed. `CardLookEditor` renders `CardPlayground suits={list.projected}`; `CardPickerGrid live` glides cards (FLIP on offsets) on suit or rank order change and wipes a new suit colour (`@property --felt-wp`, styles.css) column by column. A > 2 at the right of the slots, no Clear. Checked in the browser with pointer events: rows swap mid-drag, 26 cards glide; flip glides 48; wipe staggers left to right.

## Earlier (15 Nov 2026): 1.8.9

- New hand shows to viewers at once (owner): Join and viewerTable no longer wait for `now.acted`; `buildNow` takes the blinds out of the stacks from the start. Host Table shows the new hand too (the 1.8.8 gate in Spectator.tsx is gone); `TableFelt` hides hole cards in a live hand until the first real action. CLAUDE.md rule updated. Test in live.test.ts. Not checked in a live room.

## Earlier (15 Nov 2026): 1.8.8

- Skill `saas-card-kit` installed (.claude/skills, from anthropics/skills frontend-design). Units rule merged into felt-ui skill.
- Repeated cards: every page section was `.sat-glass.sat-card` (same glass, radius, border, shadow). Sections are now flat on the page (styles.css, end). Lists, sheets and tips keep their surfaces. Checked on Settings only.
- Host action log: book button on the hand page (`HandLogSheet`, src/components/handLogSheet.tsx, uses `handView`).
- Event ledger: `gameLedger` (src/report/ledger.ts) feeds the CSV (new `ref`, `after_hand` columns) and the report (Event Ledger section, events in Game Log, anchors #ledger-E3).
- Host Table: live hand hidden until a real action (Spectator.tsx). Pickers: shown cards are public and blocked (HandRecorder `used`, Join `publicOf`). CLAUDE.md rule updated.
- Everett report lock: not a crypto fault. The page is locked with the code the player had when the report went online. Republish the link (Export, Interactive Game Dashboard, copy) to relock with current codes.

## Earlier (13 Nov 2026): 1.8.7

- Table: fixed 1.8.6 photos (spans were inline, so tiny). Fit now leaves 12 m above the table for upper-seat actions. Brighter spotlight, white plate on the player to act. Big pips (`.tfp-big`) on the Table.
- Player view: Card Settings = Big pips + host `CardsView` (exported from Settings.tsx). Viewer custom colours are no longer read; the phone card look is used. Players tab: photo and plate seats (`.felt-pseat`), no dealer button, no stack bubble. Candle: figures at wick ends, no Low and High words.
- Checked in a browser: host Table (4 players, landscape 844 x 390). Not checked: player view Card Settings, Players tab, candle (needs a live room).

## Earlier (13 Nov 2026): 1.8.6

- Table seat layout E (owner pick from docs/mockups/seat-options.html): name plate on the photo foot, action above the head, stack in one row in front of the player, hole cards past the row. Rule in `seatSpots` (src/lib/felt.ts); plate and action CSS in src/css/tablefelt.css.
- Not seen in the real app yet (no game in dev storage); the mockup uses the same numbers. Check on the live test.

## Earlier (13 Nov 2026): 1.8.5
- Table: one seat rule in `seatSpots` (src/lib/felt.ts) for every size. `FELT_MOVES` (src/lib/feltLayout.ts) is empty; add a move there only for a place the rule cannot give. Checked at 6, 9 and 10 players in docs/mockups/table-sizes.html.
- Table timeline (src/components/tableFelt.tsx `TablePage`): tap = show step; swipe = scroll; hold 250 ms then drag = scrub (`.tfp-track.is-scrub`). Not tried on a phone, and not in portrait, where the whole table screen is rotated 90 degrees by CSS: check that a swipe still scrolls there.
- Player view (src/screens/Join.tsx): Header icon tabs (Action book, Hands cards, Players person, Game Settings chip, Card Settings spade); Settings split into Game Settings (`Rules`) and Card Settings (`ViewerLookSettings`). Action tip = HELP.viewerAction. Code boxes: caret and selection hidden (styles.css `.felt-boxes-input`). Min raise and 7-2 tips show the selected option only (components/rules.tsx `MinRaiseTip`, `BountyWinTip`, `BountyHandTip`). Pot figure in the Hands rows no longer uses `.sat-num`.
- NOT SEEN IN A BROWSER: every player-view change above. The synthetic test game was gone from the Browser pane storage, so only `npx tsc -b`, `npx vitest run` and `npm run build` were run (all pass).

## Owner list of 13 Nov 2026 (Card Settings, the Players table and the review: done by 23 Dec 2026)
- Player view > Card Settings: make it the same as host Settings > Cards (card picker order, suit colours). Today it shows the viewer look settings only; check what is missing.
- Player view > Players: redraw like a table seat (round photo or silhouette, name and stack under it), no action, no dealer button, no second bubble. Current standing chart (src/components/candle.tsx `StandingChart`): drop the Low and High words, put each number at the outer end of its wick. Check every other user of `StandingChart`.
- Table, top half: put the hole cards above the heads? Recommendation: put the NAME and ACTION above the photo for top-half seats (outside the table, mirroring bottom seats), and keep the cards in front of the photo. Waiting for the owner.
- Whole-app review: not done. The review agent stopped at the usage limit before it reported. Run it again next session (read-only, against CLAUDE.md; focus on the Table, the look sync in src/live/host.ts `applyInbox`, and backup or restore of `Player.look`).
- Known risks to check: a photo is a data URL from a player's phone that the host stores and sends to all viewers (host.ts checks the JPEG data-URL form and 16,000 characters); `src/components/birdsEye.tsx` is no longer imported by Join (dead code?); the build prints a CSS warning about `opacity 220ms` with an empty identifier (search the CSS for `transition: opacity 220ms var(--sat-ease), scale`).

## Latest (13 Nov 2026): 1.8.4
- Table layout per size: src/lib/feltLayout.ts `FELT_MOVES` holds the owner's drags for 2 to 10 players (m right and down, added to the rule in `seatSpots`). To change a place: open docs/mockups/table-sizes.html from the dev server (it edits on top of the rule alone and keeps its work in localStorage `nightcap-table-sizes-v1`), drag, then copy the moves into feltLayout.ts. Do not change the rule in `seatSpots` without redoing the moves.
- Committed chips show the amount alone; "All-in to N" stays under the player's name for the rest of the hand.
- Table figures use the UI face with tabular digits, not Geist Mono.

## Earlier (13 Nov 2026): 1.8.3
- Player view Table: the card button opens a panel out of itself inside the table screen (`TableCards` in Join.tsx): code boxes when not logged on, else the cards for the hand on show. It is not a Sheet, so it turns with the table.
- Player look: `Player.look` ({ hue, photo }). The player's phone writes `inbox/<id>/look` (locked with the player code); host.ts `applyInbox` checks it and saves it with `setPlayerLook`; `buildPub` carries `hue` and `photo` on each player; both Tables draw them. Photo: 96 px JPEG data URL, 16,000 characters at most. `LookPanel` in Join.tsx opens from a tap on your own photo.
- seatSpots: south edge seats keep chips on their west.
- Seen in the Browser pane with a mock room and two tabs: log on in the panel, cards saved and applied by the host, colour applied by the host. Not seen: the camera and a real photo, a real phone.
- Open: the owner wants to drag the parts for each table size (2 to 10) in docs/mockups/table-sizes.html and send back the layout; `seatSpots` then takes those places.

## Earlier (13 Nov 2026): 1.8.2
- Shipped: the Table rebuilt to the owner's design notes, for the host (game page > Table, #/watch/<id>) and for the player view (Join > Action > Table).
- One engine: src/lib/felt.ts (`FeltHand`, `feltSteps`, `feltAt`, `feltPots`, `seatSpots`, chips). One screen: src/components/tableFelt.tsx (`TableFelt`, `TablePage`), styles src/css/tablefelt.css. spectator.css is gone; birdsEye.tsx is no longer used by Join.
- Host adapter: src/screens/Spectator.tsx (replay.ts `handSteps` -> FeltHand). Player adapter: src/live/feltView.ts (`viewActions` reads the viewer boxes) and src/components/viewerTable.tsx.
- Layout rule (`seatSpots`): every part is measured from its own seat's point on the rail. Lower and side seats: cards straight in front of the photo, stack beside it. Upper seats (name hangs over the cloth): stack and cards beside the name, toward the middle. Test: each part is nearer to its own photo than to any other, 2 to 10 players.
- Pots: the pot that still grows is "Pot" (centred under the board); a pot capped by an all-in is "Side pot", to its left, with that player's mark.
- Tests: src/lib/felt.test.ts, src/live/feltView.test.ts (viewer boxes give the same chips per player as the host replay, on the trial backups).
- Seen in the Browser pane on the synthetic 4-player game: host Table (side pot hand step by step, lit player, fold fade), player view Table through a mock room, the code sheet above the table. Not seen: a real phone, 9 players in the real app, chip slides frame by frame.
- Not built: selfies, colour pick on your own photo (both need a sync path), stacks on finished hands in the player view (the snapshot has none).
- Mockups (not in the build): docs/mockups/table.html, table-editor.html, table-v3.html.

## Earlier (13 Nov 2026): 1.8.0
- Shipped: rename Felt to Nightcap (user text only; code names and storage keys stay), Table (spectator view), load screen inside the app page with a glide into the first screen, new mark (smaller chips, open S ends), rail dot fix, Export rows with explicit heights, four CSV files (action log added, hand start/end/duration/final pot).
- Table: game page > Table tab, or the link button opens #/watch/<id> in a new window. Engine: src/lib/replay.ts (`handSteps`, `tableAt`, `resultAt`), tests in src/lib/replay.test.ts (66 real hands from the trial backups: wagers match `contributions`, end stacks match the next hand's stacks). The watch window never writes: store.ts skips IDB writes when WATCH; other windows post "saved" on BroadcastChannel nightcap-store and the watch window rehydrates. The live hand comes from the recorder draft (felt-draft-<id>, localStorage); `mine` is dropped on read.
- Seen in the Browser pane (synthetic 4-player game built in the page, not owner data): side pot and split hand, hand won pre-flop, live follow across two tabs (draft and saved hand), Live with a behind count, scrubbing leaves the scorer data unchanged, 44 views with no private card in the DOM, the watch window cannot write IDB, TV layout at 1280 x 720.
- Brief mismatch: the brief (spectator-view-brief.md) describes a single-file app (Nightcap.html, E.*, nightcap.v1, 10-game test set). This repo is the React app; the replay was built on the action boxes instead. No 10-game test set exists here.
- Not built: cross-device spectating outside the live link (the live link and player view already cover other phones).

## Earlier (13 Nov 2026): 1.7.4
- Shipped: gap under the load screen and Start view on the iPhone Home Screen app, no stack figure for range stacks (recorder, player view), one search bar on Games and Players (game name and date modes on Players list players), Export opens with the first row and only that row open, action log with position first and one colour per player, gold S highlighted on the card back, game captions "Potato Day (1 Nov 2026)" with "4 Pax, 4 Buy-ins".
- Built by agents (Sonnet). Owner rules of 13 Nov are in CLAUDE.md; open owner questions are in docs/CHECKLIST.md with their navigation paths.
- Tab bar rail dots (owner item): not found. Two agents looked at the rail in Chromium and in Playwright WebKit at 3x and 6x, at rest and mid-roll, and saw no dots. The rail path now drops flat points and snaps depths under 0.25 px (navRail.tsx tidy). Owner to say when and where the dots show, best with an iPhone screenshot.
- Not seen: the player view with a range stack (code path only), the HTML dashboard Game Log in a browser (built template checked), the PNG title render, every fade and grow (the Browser pane clock does not run animations; end states and computed styles only), the iPhone gap fix (cannot show on desktop).
- Check on a real iPhone: the load screen gap, the Start view, the card back gold S in Safari.

## Earlier (12 Nov 2026): 1.7.3
- Shipped: shared search bar (Players, Games), House rules preset in Game Defaults, keypad All-in merged into the Bet or Raise key, Export Share with image sets, new action log text and position names (src/report/logText.ts), rename in the header tab, tip and sheet fixes, toasts at the bottom (--felt-bottom-stack), full Felt mark on the card back, Settings scroll to top, trial report cross-fade, iPhone nav bar rule in src/styles.css.
- Opus review found 17 faults; all fixed by seven agents (Sonnet and Haiku). Range stacks: All-in only at or above the high end of the range, logged at the floored low end with `est` (stackBounds, roomFrom, shoveAt in src/lib/stacks.ts); an est all-in reads "all-in for about N". Full Action Log uses only hands that are not missed and have a log; above 10 images the warning row draws the rest, then Share shares.
- Not seen: fade frames of the search list, banner field and trial report (the Browser pane clock does not run animations; only timing and computed styles were read). Reduced motion in the trial report (CSS only). Card back at 31 and 54 px only on injected test cards (76 px is the only live size).
- Check on a real iPhone: the nav bar height after the load screen and Host; the native share sheet with 10 and more images; sheet swipes with a field focused; the card back in Safari (chips and the S).
- Owner to pick: chip opacity on the card back is 50% in code, 40% in .claude/skills/card-design/SKILL.md.

## Earlier (11 Nov 2026): 1.7.1
- Owner list built by four Sonnet builders (Export to mockup, shared swipe chrome and one New Game, run switch bug, Settings ranks and suit swatches), then a Fable advisor reviewed the whole app (IDs A1 to A25) and four fix agents closed A1 to A24 and cleaned duplicates and dead code.
- Open gaps, owner questions and untested areas: docs/CHECKLIST.md. Start there.
- Watch: two meanings of one class name broke layout once (.felt-grow). Check computed styles after any CSS merge.

## Earlier (10 Nov 2026): 1.7.0
- Owner spec built by six agents plus an Opus review and two fix agents: PNG sets (src/report/pngSets.ts), Export screen, player card single list and sideways sheet swipe, Games search and press contraction, tab drag that follows the finger, Settings Display section and per-theme palettes, card back logo 40%.
- Test servers: felt-agent-1 to felt-agent-6 (ports 5181 to 5186, vite --mode mock), one per agent, so data does not mix. Test data: trial/potato-test-backup.json loaded through __store.setState.
- Not seen: real iPhone (clipboard copy of link and image, haptics, back swipe), a rebuy circle on screen (unit test only).
- Open: the neighbour tab is blank page colour during a drag (screens are routed, not pre-rendered). Banner theme switch is 60 px, content switches 52 px. CSV label says event ledger, not action log (owner wrote action log).

## Earlier (10 Nov 2026): 1.6.3 to 1.6.5 from docs/PLAN-v1.7.md
- Done: revisions 1.6.3 (count gives back its cash-outs, also after an app close: rememberCountOpen/undoCountOpen in store.ts; rebuy Undo; felt-test runs vite --mode mock), 1.6.4 (closed record, one game clock from first buy-in, Results in chips, Off cuts all motion via html[data-motion-off] and a 0 ms Element.animate wrapper in motion.ts, calm springs have no bounce, toasts, live row fade), 1.6.5 (viewer Result label, closed room text, Sign in words, viewer Settings order, bar labels).
- Commits are local, not pushed: Q9 and Q10 are open (CLAUDE.md: no push while a question is open).
- Next: answers to Q9 and Q10, push, then 1.7.0 (second review R1 to R5, then D1, D2 if Q9 is yes, D3).
- Not seen in a browser: the table bar with a non-zero range (C3), sign-in with a real player code (fold checked by flipping data-words), the takedown label in the viewer (unit tests only).
- Edge: Undo on a rebuy for a player who was out leaves them seated with their old chips (addBuyIn resumes the seat; removeBuyIn does not undo that).
- Tests share one origin: agents in separate tabs overwrite each other's store. Seed and check in one tab per run.

## Earlier (10 Nov 2026): 1.6.2 and the review plan
- End-to-end review of the host flow and the viewer flow. Findings, owner questions, revisions 1.6.3 to 1.7.0 and agent roles: docs/PLAN-v1.7.md. Start there.
- Fixed in 1.6.2: the buy-in pill on the game page shared the class .felt-pill with the tab highlight (invisible and dead since 1.2.3), now .felt-buyins. The live link row says Live link off, or No password.
- Not fixed, first in the plan: End game writes cash-outs on open, and Back to game leaves every stack at 0 (F1). The rebuy + has no Undo (F21).
- The felt-test server uses the real Firebase project unless localStorage felt-live-mock is 1.

## Earlier (7 Nov 2026): 1.3.3
- Five Haiku agents, one per set. Figure helpers (format.ts: figureText, figureNumber, figureUnit, figureDelta; calc.ts gameFigure; stats summaryFigure). Header `banner` prop; FeltMark `full` matches the splash. FEATURES.tournaments in src/lib/features.ts.
- Motion catalogue for the owner to pick from: https://claude.ai/artifact/QJyKRx8wHqDoAUFj7nch1u (IDs match docs/MOTION-LIST.md; L1 and L2 are the two load-screen options).
- Still money: Settle Up, payments, share image, report and CSV exports.

## Earlier (7 Nov 2026): 1.3.2
- Done by six parallel agents, one per area; area CSS now lives in src/css/{nav,motion,players,chrome,review}.css (loaded after styles.css).
- Not checked on a real iPhone: tall-bar fix (bottom inset measured late and capped at 34 px), bar hidden while typing, Safari's own back swipe, code-replace feedback. Bar charts with axis titles not seen with real hand data.
- Left: the old tab icon draws over the chip for a moment as a roll starts.

## Earlier (6 Nov 2026): 1.3.1
- Header `tabs` prop (notebook tabs per view). NavRail draws the rail as one sampled path with a dip under the chip (rAF during the roll). Sheet exit always slides down; Log hand close fades (no tint). Start view (screens/Start.tsx, sessionStorage felt-role). Settings You by player code. PaletteEditor shows defaults on Default. reopenGame() in ui.tsx. Fixed: .felt-swipe-face name clash (Games rows lost their titles); renamed to .felt-swipe-row.

## Earlier (6 Nov 2026): 1.3.0
- Poker-made look: NavRail (components/navRail.tsx) with a rolling chip; Header is a notebook tab (.felt-ntab).
- Tabs now Home, Games, Players, Settings. Players: list, Leaderboard, Stats (Insights embedded). Games: Games and Stats (GameStats in Games.tsx). #/insights/* still opens Players.
- Streamlining: hide eye per player, SwipeDelete on closed games, Sheet `action` prop (sticky Save), global user-select none plus contextmenu block (main.tsx).
- Live: room closes on game close or 12 h idle (IDLE_MS, lastAct saved). Game.claimed holds player-sent final counts (inbox/<pid>/count); CountChips fills counts on open.
- Splash spokes are 8 lines from each chip centre (index.html), delays from the S easing. Landing now loads skin-felt.
- Palette: Settings.palette, lib/palette.ts, html[data-palette="custom"] block in styles.css.
- Not checked on a real phone: the chip roll feel, swipe delete, keyboard and Safari edge swipe.

## Earlier (4 Nov 2026): 1.2.9
- Round 4 (5 Nov): PR https://github.com/SaturdayLim/felt-poker/pull/1 opened; owner asked to push to main after each set of work (CLAUDE.md). Swipe-back B built (src/lib/swipeBack.ts, router backPlain and hasUAVisualTransition skip). iOS Safari's own edge swipe still wins near the very edge: then no morph plays. Player card reordered with Net and Win rate lists; Games accepts a player filter (#/games/<id>).
- IMPORTANT: GitHub Pages deploys from main only (.github/workflows/deploy.yml). main is still 1.2.8; the owner tested 1.2.8 on 4 Nov evening. 1.2.9 needs a merge to main to go live.
- Round 3: stepFor() in Join.tsx; CardEntrySheet `own` prop (host's own row, felt-own-open:<pid> in localStorage holds the code); clashLevel/countedPairs in clash.ts, Settings.checkCards; host sends clash only when a later hand exists or the next live hand has acted (nowActed); Check Your Cards pop-up removed. NameField in players.tsx; press class 'name' in motion.ts; --felt-vvh caps sheet height.
- Waiting: owner picks a swipe-back variant (https://claude.ai/artifact/Mh4TFnyP3BdWemtuNfv9F7). Not built in the app.
- Not reproduced: player card edges offscreen on name tap (390 px Chromium looks right).
- Round 2 (same version): light orange #EE4E1C with ink text (4.6:1, 3.2:1 on ice). Ident box carries `logged` as hand to cards and `why` per clash hand; Join reads the older number list too.
- Viewer play-by-play is StepTable (Join.tsx): one box per action, 30 px step, names column fixed. The host table is unchanged; offer it to the owner if the stepped look is liked.
- Seat drag: grip(id, true) on the whole player card; controls keep their job. Stack sheet has AddChips (cash).
- New palette in tokens.json (skins.felt), rebuilt with `node src/saturday/tools/build-tokens.js`; all 180 contrast checks pass. Dark blue text is #6BA6FF because #0052CC on ink is 2.5:1. Text on orange is ink: 4.3:1 on #E64A19 in light, under AA for small text. Ask the owner.
- Elevation: --felt-elev-1/2/3 only (styles.css). --sat-shadow and --sat-shadow-lg are levels 1 and 2.
- Card back: ink, ice border, blue S at 20%. Live cards elevation 1; empty slots etched (--felt-etch, --felt-etch-hi).
- Presses act at once (motion.ts); recentPress() lets Sheet pull out of the pressed button and go back into it.
- Log hand morph runs in steps: router sets html[data-vt=open|close], CSS times the image pair, old and new.
- Viewer: Room has been closed + Home; Password; open eye and shut eye in the cards list; ident box now carries `logged` (hands with the player's hidden cards).
- Check these cards on hand 1: root cause not found. The list now follows toCheck (clash minus Keep my cards). Waiting on the owner for a repro.
- Checked in Chromium at 393 px, both themes: game page, recorder, card sheet morph, card backs, scanner with camera off, closed room.

## Latest (4 Nov 2026): 1.2.8
- Owner confirmed motion plays after Settings, Motion: Reduce Motion was the cause.
- Double box bug: `.felt-tabs button[aria-selected]` and `.sat-seg > button[aria-checked]` beat the rule that clears the selected button, so a box painted under the moving pill. Fixed with !important.
- Presses rewritten in motion.ts. Quick vs slow is read as a visual difference, not a different action. Confirm with the owner.
- Viewer screens (Join) have names with no player id, so they do not open a card.
- UI review results: docs/UI-REVIEW.md.
- Waiting: owner picks a matte card back (https://claude.ai/artifact/J1hTUTZXtptDnkm9V3B3Xe).

## Latest (4 Nov 2026): 1.2.7
- Motion was off on the owner's iPhone, most likely Reduce Motion: it also explains the 450 ms splash. Not confirmed yet. Settings, Motion shows the phone state and can overrule it (`felt-motion` in localStorage, `data-calm` on html, set before paint).
- Tested in WebKit 26.6 on Windows: 125 animate() calls with no preference, 0 with reduce. That build crashes on document.startViewTransition, so tests delete it. No crash reported on the iPhone.
- Haptics: tick runs in the click, not a timer. Hold pulses still use timers, which iOS may refuse, so the finger coming up gives the sure pulse. Not tried on a real iPhone.
- Waiting: the owner picks a card back from the samples (https://claude.ai/artifact/J1hTUTZXtptDnkm9V3B3Xe). Then build it per `.claude/skills/card-design/SKILL.md`.

## Latest (4 Nov 2026): 1.2.6
- Motion picks applied: docs/MOTION-LIST.md, played by src/lib/motion.ts (no library). installPresses classes every button in one listener. A press can set data-press.
- Clash: clashHands travels inside each player's ident box (locked with their code), so no database rule change. Join shows the pop-up. Report page shows a line. Stats follow what each player entered.

## Earlier (4 Nov 2026): 1.2.5
- Hands never block: `used` in HandRecorder holds only board and run cards. Felt flags a card entered twice at the showdown. Read from the note "entering a hand shouldn't exclude it"; confirm with the owner if a different meaning shows up.
- Splash: app/index.html sends a launch with no route to the root once per session (`felt-splashed` in sessionStorage).
- Haptics: `src/lib/haptics.ts`. navigator.vibrate on Android; the switch-input tick on iOS 18+. Not tried on a real iPhone. A tick fired from a timer may need a user gesture there.
- Motion samples from motion.dev: review page before any motion edit to the app.

## Latest (3 Nov 2026): 1.2.2 and 1.2.3
- Tuesday cash ended 82 short. Cause: Jacod had 0 chips and stayed dealt in on hand 7, so Runty's bet came back and the folded 82 had no pot. Fixed in `finalists`. Repair for that game: Reopen, End game shows the hand, open it and save, then correct Runty's count to 777.
- Report links still need the rules published: a read probe of /reports returned Permission denied on 3 Nov.
- Motion: TabPill, slideSwap, useDockPush, useDragList, Sheet exit, Log hand morph. Feel not checked on a phone.

## Earlier (3 Nov 2026): 1.1.1 to 1.2.0
- Built from docs/PLAN-v1.2.md and the mockup review (section 0a): player code icon states, player pop-up, Cards default switch and colour picker, floating card icon, pot by street, ghost minimum raise, sharing switch and lamp with Undo, report view and report link, player view log with hand frames, play-by-play, table with candles, 6-box code, full-screen camera join, blue and coral skin, Undo toasts, swipe sheets, view transitions.
- The user must publish database.rules.json again in the Firebase console, or report links fail (docs/FIREBASE-SETUP.md).
- Not tested: real Firebase, second phone, camera scan on a device, predictive back on Android.
- Skipped: sheets closing on Back, interruptible sheet animation, leaving the report template out for players (the host needs it offline).

## Done (29 Oct 2026, commit b292e3e on main, pushed)
- 2-7 bounty: per-game rule (New Game and game settings), on for cash and off for tournaments by default, copied from the last game of the same type. Win conditions: Revealed, Winning, Best hand. Busted payers are exempt, short stacks pay what they have (`Bounty.short`).
- Pay bounty tag on a shown 2-7 at the result, with a tip. Pressed when the rule is met; can be pressed by hand.
- Minimum raise moved to per-game rules (`Game.rules`); app Settings keeps the old values only as a fallback for older games.
- Partly recorded is worked out from the log (`partlyRecorded`, `unknownBoxes` in `src/lib/hand.ts`).
- Tap a player name on any street to enter shown cards.
- Keypad: rest of the screen greyed; an outside tap only closes it.
- Close-street button names the outcome; Undo toast after defaults fill boxes.
- Stacks: missed hand (Setup tab), stack count (tap Stack on a player card), typed all-in anchors a range stack, All-in asks for the amount when the stack is a range.
- Chip moves (side game, tip, other): `Game.moves`, dashed rows in the hand list, counted in stacks and in the final chip count.
- Player stats: 3-bet, fold to 3-bet, c-bet, fold to c-bet, BB defend, steal, aggression; Where hands were won chart; Chips won and lost back-to-back chart (`src/lib/style.ts`).
- Tests: 40 pass (`npx vitest run`). Checked in the browser at 375px on port 5174.

## Done (31 Oct 2026): copy and design pass
- Setup and settings screens: explanations moved from captions into info tips, one tip per field. 2-7 bounty split into 4 tips (what it is, win condition, hand, amount).
- All help copy rewritten to ASD-STE100 (rule added to CLAUDE.md).
- Info tips render on <body> (portal, fixed position), so no card covers them. One tip open at a time; a tip follows its button on scroll.
- End game replaces Count chips / Finish; count screen titled End Game, button Close game.
- Design review (ui-ux-pro-max + impeccable lenses), all 15 findings applied: dark-theme contrast on accent buttons, 40-44px tap targets in keypad and stage tabs, stronger next-box cue, Save, next hand as primary, stack shown before cards in row labels, term fixes (Dealt in, Mark hand missed, No cards, Buy-in), players first on New Game, Enter-to-next on the chip count, finding-first chart captions.

## Done (2 Nov 2026, not committed): after the first live test (Potato Day)
- Exports: ledger CSV now has chip moves, stack counts, bounties and missed hands. Players CSV adds chips put in, bounty net, chip-move net, estimate and count minus estimate. Hands CSV adds chips in by player, missed, partly recorded.
- End game count shows each player's estimate and flags a mismatch. Chip move also on the Players tab.
- Closed games: Settle Up has Hands; hands open read-only with Previous and Next hand.
- My cards (Settings, You): private hole cards at any point; Show my cards at showdown; Your hands in stats (bluff rate, bluffs won, net, list).
- Downloads renamed (Download or Share screen, list of 4 options with file type).
- Fix: stack estimate before a hand ignored later cash-outs (review showed 0 stacks).
- Tests: 43 pass.

## Trial reports (2 Nov 2026)
- `scripts/trial-model.ts` builds every report figure from a Felt backup with the app logic; `scripts/trial-data.ts` prints it (`npx vite-node scripts/trial-data.ts trial/<backup>.json`).
- `scripts/trial-report.html` + `.tsx` + `.css`: 3 trial pages (The night, Players, Compare) with app CSS and charts. Open with the felt-test server: http://localhost:5174/scripts/trial-report.html (reads `/trial/potato-backup.json`).
- Data in `trial/` is git-ignored. Waiting on the user's review before any of it goes into the app.
- Round 3 (2 Nov): felt table (pill, rail, cloth), award sentences, par chart with rebuy dots, target as a grey dot, funnel labels "Flop (33)", tips one line each, coaching advice per strength or weakness.
- Shared report: `npm run trial:report -- trial/<backup>.json` writes `trial/<game>-report.html` (one file, fonts inlined) and `trial/<game>-codes.txt`. Game Summary and Compare are open; each player page is AES-GCM encrypted with that player's 6-character code (`scripts/trial-lock.ts`).

## Done (2 Nov 2026, round 4)
- Player codes in the app (`src/lib/codes.ts`, `Player.code`, player settings: Show, New code). Codes made for older players on load and saved at once.
- Private cards: `Hand.private` per player (old `Hand.mine` moves there on load). Review of a closed game: Player cards, pick player, enter code, add cards; saves without reopening.
- Report: uses each player's stored code; rebuy circles on the line with a running count; Your Cards section in the locked page; award list with minimums; lock text.
- Tests: 46 pass.

## Done (2 Nov 2026, round 5)
- Awards renamed and re-ruled (`AWARD_LIST`): Diamond Hands, King Of The Hill, Leprechaun, Apollo, Ice Cold, Comeback, Unrelenting, The Rock, Bounty Hunter, Iron Defender. Ice Cold reading: pots won / (bets + raises) under 10%. Assumption, not confirmed.
- Player report: Avg label sits under its tick; You label above the line; Target on a second row.
- Narrow phone (320px): bottom bar buttons fit; Stats period chips fit; summary values align.
- Test codes in `trial/potato-test-backup.json`: Everett 222222, Bel 333333, Nat 444444, Mike 555555. Import it into a test copy to match the report.

## Done (3 Nov 2026, v1.2.4)
- Viewer boxes match the host (snapshots replay with exact stacks). `actionClosed` counts only all-ins up to that street, which also stops a later all-in dropping streets.
- Slides no longer use view transitions: `SlidePane` and `DockPanel` copy the old content and animate it. Only the Log hand morph uses a view transition.
- Live link is `LiveRow` on the game page. `docs/MOTION-LIST.md` lists the motion examples needed from the owner.
- Not tested on a real iPhone: touch, keyboard lift, motion feel. Touch swipe was tested with simulated touch events only.

## Next
- Export a new backup from the phone once this version is on it: the app then gives every player a code, and the report must be rebuilt from that backup so its codes match the app.
- Build the trial report into the app (Download or Share: Interactive report).
- Bounties and chip moves are not in the image report or the CSV ledger yet.
- Check on the iPhone.

## Key decisions
- Felt records what the table agreed; it never decides who pays.
- Test in the browser on port 5174 (`felt-test` in `.claude/launch.json`). Port 5173 on localhost holds the user's real data.
