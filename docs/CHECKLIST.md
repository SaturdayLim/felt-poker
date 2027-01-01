# Felt: open checklist

For any agent starting work on Felt. Each line is a known gap: not built, not checked, or waiting for the owner.
Tick a line (or delete it) only when the change is built and seen working. Add new gaps here as you find them.
Sources: the Fable advisor review (11 Nov 2026, IDs A1 to A25), agent reports for 1.7.0 and 1.7.1.

## Waiting for the owner

- [ ] Any main tab > tab bar: the rail dots (1.8.0). The owner video showed stale stroke pixels at the old low points of the line while the chip rolled (iOS repaints a changed path in its fill box, not its stroke). Fixed by stretching the pocket box over the whole rail (navRail.tsx `fill`). Not seen on an iPhone yet.

## Answered by the owner (13 Nov 2026)

- "Units" as a Settings label (A8): fine as it is.
- Results page candle rows (A19): not needed.
- Game captions (A25): built in 1.7.4.
- Banner theme switch 60 px, content switches 52 px: accepted (CLAUDE.md).
- Card back chips: 50%.

## Not built

Nothing open.

## Settled (31 Dec 2026)

Lines that are by design, or that another rule already answers. Do not open them again without the owner.

- Tabs inside a game (Players and Hands, recorder stages, player view) keep words. Icons are for the views of the main tabs (owner, 31 Dec 2026).
- Switches: there are two kinds, not three. `Toggle` is `LiquidToggle` without marks. The live link keeps its own switch, because the owner wants it to glow green or red (CLAUDE.md).
- Hand editors: `HandRecorder` logs a hand street by street. `HandEditorClassic` opens the old hands that have no action log.
- Action tables: `ActionTable` has pass columns and takes input. `StepTable` shows the viewer one step for each action, in time order. Both layouts are owner rules.
- `SourceTip` has no user now. CLAUDE.md keeps it for a source that says something specific.
- Export: the orange card button stays in hand review, because players add their own cards there.
- During a tab drag the open page keeps its header, so tabs in that header can cover the top of the neighbour page until the change completes. Reduced motion and Animation speed Off show no neighbour page.

## Not checked: needs a real iPhone

- [ ] Haptics, keyboard and sheets, camera scan, Safari back swipe, clipboard copy of the link and of images, the tab bar height at launch.
- [ ] The load screen glide into the Start view, and the tab bar after the load screen and Host.
- [ ] The rail dots (Waiting for the owner, above).
- [ ] Export: the rows are shut on open, and the share sheet takes more than 10 hand images.
- [ ] Sheet swipes with a field focused. The card back in Safari.
- [ ] 1.35.0: a slow drag between two tabs, with the neighbour page beside the finger.
- [ ] 1.38.0: Bomb Pot sheet with the phone keyboard open (Hands tab and End Game).
- [ ] 1.37.0: the screen stays on in the recorder and on the Table, also from the Home Screen app.
- [ ] A game to Home: the WebKit test browser on Windows crashes there (PROGRESS.md, 1.31.0).

## Not checked: needs other devices

- [ ] Table on a TV over a cast. Seen in Chrome at 1920 x 1080 on 31 Dec 2026: the table fills the screen, and the bar under it is small.
- [ ] Two real phones on one live room (the mock driver shares one browser origin).
- [ ] A real old game log with a short all-in call. The case has a test (`src/report/shortAllIn.test.ts`), but no owner data was read.

## Checked in Chrome

- 31 Dec 2026, 390 px: Table frame by frame (chips slide out and in, cards turn, the pot flies to the winner, the button glides). Fades of the search list on blur, the game name field and the report tabs, with Reduced motion too. Others group: Mark all paid, Undo, and the saved result after a reload. The tip on the greyed button of Work out from all-ins (the old "Build pots" line). Card backs at 31 and 70 px in Player cards.
- 23 Dec 2026, 390 px: drag to reorder seats, shuffle seats, My final chip count, Flag a wrong update, locked room with a password, Room closed Undo, backup, Erase and restore (same data back). Greyed-button tips: recorder keypad, blocked cards (host and player), player chip count, Export, rebuy, Join password, quick editor Save.

## Test setup

- One dev server per agent: `felt-agent-1` to `felt-agent-6` in .claude/launch.json (ports 5181 to 5186, vite --mode mock). Never felt-dev (5173, owner data).
- Test data: `trial/potato-test-backup.json`, loaded with `__store.setState({ players, games, groups })`. Never commit trial/.
- Always pass your own `tabId` to browser tools: several agents have driven another agent's tab by mistake.
