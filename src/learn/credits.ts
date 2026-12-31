/* The people behind the advice (owner, 31 Dec 2026). A lesson is here only when somebody opened the page, saw the name on it and
   found the idea in its text. No name on the page: leave `name` out, and the company stands alone. A lesson with no checked
   source stays out of this list, and then it has no Learn more row. `idea` and `checked` are for our records, never on screen. */
export type Credit = { name?: string; company: string; title: string; url: string; idea: string; checked: string };

export const CREDITS: Record<string, Credit[]> = {
  kicker: [
    { name: 'Jonathan Little', company: 'PokerNews', title: 'Controlling the Pot With Top Pair, Bad Kicker', url: 'https://www.pokernews.com/strategy/controlling-the-pot-with-top-pair-bad-kicker-31916.htm', idea: 'Keep the pot small with top pair and a bad kicker.', checked: '2026-12-31' },
    { name: 'Jonathan Little', company: 'Card Player', title: 'Poker Strategy: Minimizing Losses With Decently Strong Hands', url: 'https://cardplayer.com/poker-news/26715-poker-strategy-minimizing-losses-with-decently-strong-hands', idea: 'Do not put too much money in with top pair and a weak kicker.', checked: '2026-12-31' },
  ],
  betsize: [
    { name: 'Ed Miller', company: 'Card Player', title: 'Poker Strategy — Four Plays That Bad No-Limit Hold’em Players Make', url: 'https://www.cardplayer.com/poker-news/11519-poker-strategy-four-plays-that-bad-no-limit-hold-em-players-make', idea: 'Bets and raises that are too small are a common mistake.', checked: '2026-12-31' },
    { name: 'George Mathias', company: 'Card Player', title: 'Choosing the Right Bet Size: Four Guidelines', url: 'https://www.cardplayer.com/cardplayer-poker-magazines/66371-cppt-makes-first-at-live-casino-hotel-30-26/articles/23255-choosing-the-right-bet-size-four-guidelines', idea: 'Small bets on dry boards, large bets on wet ones.', checked: '2026-12-31' },
  ],
  plan: [
    { name: 'Ed Miller', company: 'Card Player', title: 'Playing The Flop With A Plan', url: 'https://cardplayer.com/cardplayer-poker-magazines/66206-matt-matros-25-14/articles/20713-playing-the-flop-with-a-plan', idea: 'Plan the turn when you bet the flop.', checked: '2026-12-31' },
    { name: 'Jonathan Little', company: 'Card Player', title: 'Always Look Both Ways', url: 'https://cardplayer.com/cardplayer-poker-magazines/66467-joao-vieira-34-16/articles/24298-always-look-both-ways', idea: 'Think about how each decision affects the next one.', checked: '2026-12-31' },
  ],
  dirty: [
    { name: 'Jonathan Little', company: 'Card Player', title: 'Poker Strategy With Jonathan Little: A Beginner’s Lesson In Counting Outs', url: 'https://cardplayer.com/poker-news/25229-poker-strategy-with-jonathan-little-a-beginner-s-lesson-in-counting-outs', idea: 'Some outs still lose, so count them for less.', checked: '2026-12-31' },
    { name: 'Bob Ciaffone', company: 'Card Player', title: 'Contaminated', url: 'https://cardplayer.com/cardplayer-poker-magazines/11-normandie-casino-14-16/articles/282-contaminated', idea: 'The low end of a straight has outs that can lose.', checked: '2026-12-31' },
    { name: 'Matthew Hilger', company: 'Card Player', title: 'Outs Versus \'Douts\'', url: 'https://www.cardplayer.com/?p=1031692', idea: 'Discount the outs that may not win.', checked: '2026-12-31' },
  ],
  spr: [
    { name: 'Greg Walker', company: 'The Poker Bank', title: 'Stack To Pot Ratio', url: 'https://www.thepokerbank.com/strategy/concepts/spr/', idea: 'A small stack against the pot makes the decisions simple.', checked: '2026-12-31' },
    { company: 'BlackRain79', title: 'How to Use Stack to Pot Ratio (It Might Shock You)', url: 'https://www.blackrain79.com/2020/03/how-poker-pros-use-stack-to-pot-ratio.html?m=0', idea: 'With a small stack against the pot, top pair can go all-in.', checked: '2026-12-31' },
  ],
  defend: [
    { name: 'Jonathan Little', company: 'Card Player', title: 'Poker Strategy With Jonathan Little: Do Not Fold Too Often!', url: 'https://cardplayer.com/poker-news/24729-poker-strategy-with-jonathan-little-do-not-fold-too-often', idea: 'The minimum defense frequency: do not fold too often.', checked: '2026-12-31' },
  ],
  bluffcount: [
    { name: 'Ryan Fee', company: 'Upswing Poker', title: 'Hand Combinations - The Secret Weapon Pros Use to Win More Money', url: 'https://upswingpoker.com/how-the-pros-take-advantage-of-hand-combinations/', idea: 'Count combinations to balance value and bluffs.', checked: '2026-12-31' },
    { name: 'Dan B.', company: 'Upswing Poker', title: 'How to Win More Chips with Your Bluff-to-Value Ratios', url: 'https://upswingpoker.com/what-is-bluff-to-value-ratio/', idea: 'The ratio of bluffs to value bets.', checked: '2026-12-31' },
    { name: 'Ed Miller', company: 'Card Player', title: 'Finding Folds', url: 'https://www.cardplayer.com/cardplayer-poker-magazines/66191-chris-moorman-25-4/articles/20486-finding-folds', idea: 'Fold more to players who do not bluff enough.', checked: '2026-12-31' },
  ],
  limpers: [
    { name: 'Carlos Welch', company: 'PokerNews', title: 'Small Stakes Poker Plays, Part 1: Isolating Limp-Callers', url: 'https://www.pokernews.com/strategy/small-stakes-poker-plays-part-1-isolating-limp-callers-31786.htm', idea: 'Raise a weak player who limps, to play against them alone.', checked: '2026-12-31' },
    { company: 'Card Player', title: 'Upswing Poker Lab: How To Adjust Your Strategy Against Limpers', url: 'https://cardplayer.com/poker-news/23704-upswing-poker-lab-how-to-adjust-your-strategy-against-limpers', idea: 'What a raise over a limper is for, and when to widen it.', checked: '2026-12-31' },
  ],
  squeeze: [
    { name: 'Nathan Williams', company: 'PokerNews', title: 'Why You Need to Make the Squeeze Play More Often at Lower Stakes', url: 'https://www.pokernews.com/strategy/squeeze-play-lower-stakes-online-poker-32737.htm', idea: 'Raise again after a raise and a call.', checked: '2026-12-31' },
    { company: 'Upswing Poker', title: 'The Ultimate Guide to Preflop Multiway Pots (And Squeezing)', url: 'https://upswingpoker.com/multiway-pot-preflop-squeezing-leaks/', idea: 'Squeeze more when the callers are weak.', checked: '2026-12-31' },
  ],
  lightthree: [
    { name: 'Dan B.', company: 'Upswing Poker', title: 'How to Play Ace-Five Suited in Cash Games (Preflop Advice & 6 Postflop Tips)', url: 'https://upswingpoker.com/ace-five-suited/', idea: 'A-5 of one suit is a good hand to raise back with as a bluff.', checked: '2026-12-31' },
  ],
  favour: [
    { name: 'Faraz Jaka', company: 'Card Player', title: 'Faraz Jaka On Knowing When To C-Bet Against The Big Blind', url: 'https://www.cardplayer.com/?p=1039570', idea: 'Which boards suit the raiser and which suit the BB (interview by Craig Tapscott).', checked: '2026-12-31' },
    { name: 'Jonathan Little', company: 'Card Player', title: 'Stop Continuation Betting Every Single Time!', url: 'https://cardplayer.com/cardplayer-poker-magazines/66531-venetian-deepstack-37-1/articles/24988-stop-continuation-betting-every-single-time', idea: 'Bet often when your range has the advantage, less when it does not.', checked: '2026-12-31' },
  ],
  float: [
    { name: 'Rep Porter', company: 'Card Player', title: 'Poker Strategy With Rep Porter: Floating', url: 'https://www.cardplayer.com/?p=1092357', idea: 'Call in position on the flop to take the pot later.', checked: '2026-12-31' },
  ],
  thin: [
    { name: 'Craig Tapscott', company: 'Card Player', title: 'Poker Strategy: The Offense And Defense Of Thin Value', url: 'https://cardplayer.com/cardplayer-poker-magazines/66485-nick-petrangelo-35-7/articles/24485-poker-strategy-the-offense-and-defense-of-thin-value', idea: 'Bet thinner for value against players who call too much (interviews).', checked: '2026-12-31' },
  ],
  riverraise: [
    { name: 'Ed Miller', company: 'Card Player', title: 'Poker Strategy With Ed Miller: Multi-Level Thinking', url: 'https://www.cardplayer.com/poker-news/18108-poker-strategy-with-ed-miller-multi-level-thinking', idea: 'In small games, take a big raise at face value.', checked: '2026-12-31' },
  ],
  bigsmall: [
    { name: 'Jonathan Little', company: 'PokerNews', title: 'Jonathan Little on How To Use Huge Value Bets to Your Advantage', url: 'https://www.pokernews.com/strategy/how-to-use-huge-value-bets-to-your-advantage-41839.htm', idea: 'A very big bet can be called by worse hands.', checked: '2026-12-31' },
  ],
  unblock: [
    { name: 'Dan B.', company: 'Upswing Poker', title: 'What is Unblocking in Poker & Why Does it Matter?', url: 'https://upswingpoker.com/unblockers/', idea: 'Bluff with cards that leave the hands that fold in the other range.', checked: '2026-12-31' },
    { name: 'Ryan Fee', company: 'Card Player', title: 'Poker Strategy With Ryan Fee: Using Blockers When Bluffing', url: 'https://cardplayer.com/poker-news/21436-poker-strategy-with-ryan-fee-using-blockers-when-bluffing', idea: 'Use blockers to choose bluffs.', checked: '2026-12-31' },
  ],
  seat: [
    { name: 'Mike Caro', company: 'Poker1.com', title: 'Choosing a winning seat scientifically', url: 'https://www.poker1.com/archives/4700/choosing-a-winning-seat-scientifically', idea: 'Sit so that loose and aggressive players act before you.', checked: '2026-12-31' },
    { name: 'Evan Jarvis', company: 'Card Player', title: 'How to Win More Money Playing Live Poker: Four Game-Changing Strategies', url: 'https://www.cardplayer.com/cardplayer-poker-magazines/66433-antonio-esfandiari-33-8/articles/23962-how-to-win-more-money-playing-live-poker-four-game-changing-strategies', idea: 'Loose players on the right, tight players on the left.', checked: '2026-12-31' },
  ],
  sizetells: [
    { name: 'Ed Miller', company: 'Card Player', title: 'Three Bet-Sizing Tells', url: 'https://www.cardplayer.com/cardplayer-poker-magazines/66333-jonathan-little-29-15/articles/22830-three-bet-sizing-tells', idea: 'A small bet on a wet flop is seldom a strong hand.', checked: '2026-12-31' },
  ],
  talk: [
    { name: 'Zachary Elwood', company: 'PokerNews', title: 'Poker Tells: A General Theory About Attention-Grabbing Behaviors, Part 1', url: 'https://www.pokernews.com/strategy/poker-tells-general-theory-attention-grabbing-behaviors-1-21128.htm', idea: 'What talking early or late in a hand tends to mean.', checked: '2026-12-31' },
    { name: 'Zachary Elwood', company: 'PokerNews', title: 'Reading Poker Tells Video: Immediate Calls', url: 'https://www.pokernews.com/strategy/reading-poker-tells-video-immediate-calls-24532.htm', idea: 'An immediate call makes a strong hand less likely.', checked: '2026-12-31' },
  ],
  review: [
    { name: 'Jonathan Little', company: 'Card Player', title: 'How to Improve by Reviewing Your Play', url: 'https://cardplayer.com/cardplayer-poker-magazines/66278-talking-stick-resort-27-13/articles/21962-how-to-improve-by-reviewing-your-play', idea: 'Write down your hands and study them.', checked: '2026-12-31' },
    { name: 'Ed Miller', company: 'Card Player', title: 'Poker Strategy With Ed Miller: How To Analyze Hands', url: 'https://www.cardplayer.com/poker-news/17823-poker-strategy-with-ed-miller-how-to-analyze-hands', idea: 'Write down hands and analyze them.', checked: '2026-12-31' },
  ],
  limped: [
    { name: 'Avery Wilson', company: 'PokerNews', title: 'Three Ways to Respond Versus a Table Full of Limpers', url: 'https://www.pokernews.com/strategy/three-ways-to-respond-versus-a-table-full-of-limpers-26839.htm', idea: 'Raise larger with the best hands when several players limp.', checked: '2026-12-31' },
  ],
  crowdsize: [
    { name: 'Upswing Poker', company: 'PokerNews', title: '4 Tips to Stop Spewing Chips in Multi-way Pots', url: 'https://www.pokernews.com/strategy/4-tips-to-stop-spewing-chips-in-multiway-pots-31131.htm', idea: 'Smaller bets and fewer bluffs against several players.', checked: '2026-12-31' },
    { name: 'Tombos21', company: 'GTO Wizard', title: '10 Tips for Multiway Pots in Poker', url: 'https://blog.gtowizard.com/10-tips-multiway-pots-in-poker/', idea: 'Use smaller bets in pots with several players.', checked: '2026-12-31' },
  ],
  toppair: [
    { name: 'LearnWPT', company: 'PokerNews', title: 'Multi-Way Decision: Facing a Raise After Flopping Top Pair, Top Kicker', url: 'https://www.pokernews.com/strategy/multi-way-decision-facing-raise-top-pair-kicker-learnwpt-31124.htm', idea: 'Top pair loses much of its value after a raise in a crowd.', checked: '2026-12-31' },
    { name: 'Gareth Chantler', company: 'PokerNews', title: 'Playing Top Pair, Bad Kicker in a Multi-Way Pot', url: 'https://www.pokernews.com/strategy/playing-top-pair-bad-kicker-in-a-multi-way-pot-35519.htm', idea: 'Top pair with a bad kicker in a pot with several players.', checked: '2026-12-31' },
  ],
  sandwich: [
    { name: 'Roy Cooke', company: 'Card Player', title: 'Real Poker: Position: It Can Be A Relative Thing', url: 'https://cardplayer.com/cardplayer-poker-magazines/66407-card-player-poker-tour-bestbet-jacksonville-32-8/articles/23648-real-poker-position-it-can-be-a-relative-thing', idea: 'Players still to act behind you make a call risky.', checked: '2026-12-31' },
  ],
  headsup: [
    { name: 'Scott Jones', company: 'DeucesCracked', title: 'Heads-Up Poker Strategy 2026:How to Win One-on-One Bat', url: 'https://www.deucescracked.com/blog/heads-up-poker-strategy-2026-guide', idea: 'Raise most buttons and defend the BB with many hands.', checked: '2026-12-31' },
    { company: 'PokerNews', title: 'Heads-up No Limit Hold\'em: Pre-Flop Poker Strategy', url: 'https://www.pokernews.com/strategy/heads-up-no-limit-hold-em-preflop-strategy-42299.htm', idea: 'Play tighter in the BB than on the button.', checked: '2026-12-31' },
  ],
  everycall: [
    { name: 'Alex Fitzgerald', company: 'Card Player', title: 'Poker Strategy: Five Ways To Crush Loose-Passive Tables', url: 'https://www.cardplayer.com/poker-news/1644693-poker-strategy-five-ways-to-crush-loose-passive-tables', idea: 'Raise bigger against players who call too much.', checked: '2026-12-31' },
  ],
  overpairs: [
    { name: 'Jonathan Little', company: 'Card Player', title: 'Poker Strategy With Jonathan Little: Getting Value With An Overpair In A Multi-Way Pot', url: 'https://www.cardplayer.com/poker-news/27159-poker-strategy-with-jonathan-little-getting-value-with-an-overpair-in-a-multi-way-pot', idea: 'Bet a vulnerable overpair in a pot with several players.', checked: '2026-12-31' },
  ],
  weakpairs: [
    { company: 'PokerListings', title: 'Poker Trouble Spot: How to Play Second Pair on the Flop', url: 'https://www.pokerlistings.com/poker-strategies/cash-game-nl-holdem/poker-trouble-spots-second-pair-part-1', idea: 'When to bet, call and fold second pair.', checked: '2026-12-31' },
  ],
  flushdraws: [
    { company: 'Poker Skill', title: 'Flush Draws: Bet, Call, or Raise? Street-by-Street Guide', url: 'https://www.pokerskill.com/blog/how-to-play-flush-draws/', idea: 'Raise the best flush draw, and take care with the lowest one.', checked: '2026-12-31' },
  ],
  straightdraws: [
    { company: 'BlackRain79', title: 'How to Play Straight Draws (It Might Surprise You)', url: 'https://www.blackrain79.com/2022/10/straight-draws.html?m=1', idea: 'An open-ended draw completes twice as often as a gutshot.', checked: '2026-12-31' },
  ],
  pairedboards: [
    { name: 'Neil Gibson', company: 'PokerNews', title: 'When a Pair Falls on the Flop: Fire Away or Control the Pot?', url: 'https://www.pokernews.com/strategy/when-a-pair-falls-on-the-flop-fire-away-or-control-the-pot-22023.htm', idea: 'Bet or control the pot when the flop has a pair.', checked: '2026-12-31' },
  ],
  onesuit: [
    { name: 'Flóri Feterik', company: 'Somuchpoker', title: 'Monotone Poker Board Strategy: Master Flush Boards', url: 'https://somuchpoker.com/poker-term/master-monotone-poker-board-strategy-flush-boards', idea: 'Use smaller bets when the flop is all one suit.', checked: '2026-12-31' },
  ],
  fourup: [
    { name: 'Mike Caro', company: 'Poker1.com', title: 'Hold ’em, four suited board cards', url: 'https://poker1.com/archives/2246', idea: 'Take care without a flush when four of one suit are on the board.', checked: '2026-12-31' },
    { name: 'Mo Nuwwarah', company: 'PokerNews', title: 'Hand Review: A Flopped Set Gets Dicey on a Four-Straight Board', url: 'https://www.pokernews.com/strategy/hand-review-flopped-set-gets-dicey-on-four-straight-boar-25669.htm', idea: 'A set on a board with four cards to a straight.', checked: '2026-12-31' },
  ],
  raiserlast: [
    { name: 'Gareth James', company: 'PokerNews', title: 'Gareth James Brings You 5 Tips to Crush Flop C-Betting', url: 'https://www.pokernews.com/strategy/5-tips-crush-flop-c-betting-38721.htm', idea: 'Bet small and often on the boards that suit you, and check some others.', checked: '2026-12-31' },
  ],
  raiserfirst: [
    { name: 'Nate Meyvis', company: 'PokerNews', title: 'Thinking Poker: Checking Flops from Out of Position', url: 'https://www.pokernews.com/strategy/thinking-poker-checking-flops-from-out-of-position-20878.htm', idea: 'It is often right to check the flop when you act first.', checked: '2026-12-31' },
  ],
  bbplan: [
    { name: 'Jonathan Little', company: 'PokerNews', title: 'Responding to Weakness: When the Preflop Raiser Checks Behind on the Flop', url: 'https://www.pokernews.com/strategy/responding-weakness-when-preflop-raiser-checks-behind-flop-24305.htm', idea: 'What it means when the raiser checks behind on the flop.', checked: '2026-12-31' },
  ],
  threebetraiser: [
    { company: 'DeucesCracked', title: '3-Bet Pots in Poker: Flop Strategy In and Out of Position', url: 'https://www.deucescracked.com/blog/poker-3-bet-pots-flop-strategy-in-position-vs-out-of-position-2026', idea: 'The player who raised again can bet smaller and more often.', checked: '2026-12-31' },
  ],
  threebetcaller: [
    { name: 'Jonathan Little', company: 'PokerNews', title: 'How to Play Top Pair in a Three-Bet Pot', url: 'https://www.pokernews.com/strategy/how-to-play-top-pair-in-a-three-bet-pot-34614.htm', idea: 'Call or raise with top pair after a second raise.', checked: '2026-12-31' },
    { company: 'DeucesCracked', title: '3-Bet Pots in Poker: Flop Strategy In and Out of Position', url: 'https://www.deucescracked.com/blog/poker-3-bet-pots-flop-strategy-in-position-vs-out-of-position-2026', idea: 'The caller defends with a tighter, stronger range.', checked: '2026-12-31' },
  ],
  blindwar: [
    { name: 'David Bass', company: 'PokerNews', title: 'From the Blinds: Replace \'Defending\' With \'Attacking\' for Higher Win Rates', url: 'https://www.pokernews.com/strategy/blinds-replace-defending-attacking-higher-win-rates-35251.htm', idea: 'Attack from the blinds instead of only calling.', checked: '2026-12-31' },
  ],
  secondbet: [
    { name: 'Ashley Adams', company: 'PokerNews', title: 'Bluffing 101: Deciding Whether to Fire a Second Barrel on the Turn', url: 'https://www.pokernews.com/strategy/bluffing-101-deciding-whether-to-fire-a-second-barrel-on-the-32919.htm', idea: 'When to bet the turn again as a bluff.', checked: '2026-12-31' },
    { company: 'BlackRain79', title: 'When to Double Barrel the Turn Cheat Sheet - Bet Again on These Cards', url: 'https://www.blackrain79.com/2017/02/when-to-double-barrel-the-turn.html?m=0', idea: 'Bet the turn again most against weak, tight players.', checked: '2026-12-31' },
  ],
  delayed: [
    { name: 'Scott Jones', company: 'DeucesCracked', title: 'The Delayed C-Bet: When to Check the Flop and Bet', url: 'https://www.deucescracked.com/blog/poker-delayed-cbet-strategy-turn-guide', idea: 'Check the flop, then bet the turn after a second check.', checked: '2026-12-31' },
    { company: 'BlackRain79', title: 'Delayed CBet Strategy - The Definitive Guide [2027]', url: 'https://www.blackrain79.com/2017/12/delayed-cbet-strategy.html', idea: 'How the delayed bet works in small games.', checked: '2026-12-31' },
  ],
  probe: [
    { name: 'Joe Brown', company: 'DeucesCracked', title: 'Poker Probe Bet Strategy: Attack Capped Turn Ranges', url: 'https://www.deucescracked.com/blog/poker-probe-bet-strategy-capped-turn-ranges-2026', idea: 'Bet the turn when the raiser did not bet the flop.', checked: '2026-12-31' },
  ],
  lead: [
    { name: 'Steve Selbrede', company: 'PokerNews', title: 'Donk Betting in Small-Stakes Live No-Limit Hold\'em', url: 'https://www.pokernews.com/strategy/donk-betting-in-small-stakes-live-no-limit-hold-em-28638.htm', idea: 'Bet into the raiser when they are unlikely to bet.', checked: '2026-12-31' },
    { name: 'Carlos Welch', company: 'PokerNews', title: 'Teachable Moments From Twitch: Leading Into the Preflop Raiser', url: 'https://www.pokernews.com/strategy/teachable-moments-from-twitch-leading-into-the-preflop-raise-32440.htm', idea: 'Why betting into the raiser was seen as weak.', checked: '2026-12-31' },
  ],
  riveroptions: [
    { name: 'Avery Wilson', company: 'PokerNews', title: 'They Can\'t Call You With Worse: Avoid the "No Value Bet" on the River', url: 'https://www.pokernews.com/strategy/cant-call-with-worse-avoid-no-value-bet-riverc-24889.htm', idea: 'Do not bet a medium hand that worse hands cannot call.', checked: '2026-12-31' },
    { name: 'Robert Woolley', company: 'PokerNews', title: 'When Betting Less Can Benefit More: The Blocking Bet', url: 'https://www.pokernews.com/strategy/when-betting-less-can-benefit-more-the-blocking-bet-20865.htm', idea: 'When a small blocking bet is useful.', checked: '2026-12-31' },
  ],
  deep: [
    { company: 'PokerListings', title: 'How to Play Deep Stack No-Limit Hold\'em Properly Poker', url: 'https://www.pokerlistings.com/strategy/cash-game-nl/playing-with-deep-stacks', idea: 'Deep stacks and suited connectors go together.', checked: '2026-12-31' },
  ],
  setprice: [
    { name: 'Nathan Williams', company: 'PokerNews', title: 'Set Mining 101: Do You Have the Right Odds to Hit Your Set?', url: 'https://www.pokernews.com/strategy/set-mining-101-do-you-have-the-right-odds-to-hit-your-set-35667.htm', idea: 'Have at least 15 times the call behind to play for a set.', checked: '2026-12-31' },
  ],
  secondbest: [
    { name: 'Greg Walker', company: 'The Poker Bank', title: 'Reverse Implied Odds', url: 'https://www.thepokerbank.com/strategy/mathematics/reverse-implied-odds/', idea: 'What reverse implied odds are.', checked: '2026-12-31' },
    { name: 'Carlos Welch', company: 'PokerNews', title: 'Take Full Advantage of Reverse Implied Odds', url: 'https://www.pokernews.com/strategy/take-full-advantage-reverse-implied-odds-27509.htm', idea: 'The cost of having the second-best hand.', checked: '2026-12-31' },
  ],
  fourbet: [
    { company: 'PokerStrategy.com', title: 'AK and QQ Preflop at the Low Limits (4) - Examples', url: 'https://www.pokerstrategy.com/strategy/weekly-no-limit/ak-qq-preflop-low-limits-examples/', idea: 'With A-K against a tight range, do not play for all your chips.', checked: '2026-12-31' },
  ],
  tenbb: [
    { company: 'Poker Skill', title: 'Push Fold Chart: 10bb, 15bb & 20bb Shove Ranges (PDF)', url: 'https://www.pokerskill.com/charts/push-fold/', idea: 'Which hands go all-in with 10 BB, by seat.', checked: '2026-12-31' },
  ],
  uneven: [
    { name: 'Daniel Negreanu', company: 'Card Player', title: 'My Biggest Pet Peeve: The Dry Side Pot Bluff – Part II', url: 'https://www.cardplayer.com/cardplayer-poker-magazines/54-bellagio-16-6/articles/13135-my-biggest-pet-peeve-the-dry-side-pot-bluff-part-ii', idea: 'Do not bluff into an empty side pot.', checked: '2026-12-31' },
    { name: 'Matt Matros', company: 'Card Player', title: 'Betting Into a Side Pot (and Why That\'s OK)', url: 'https://cardplayer.com/cardplayer-poker-magazines/65649-linda-johnson-19-24/articles/16379-betting-into-a-side-pot-and-why-that-39-s-ok', idea: 'When betting into a side pot is right.', checked: '2026-12-31' },
  ],
  runtwice: [
    { name: 'Carlos Welch', company: 'PokerNews', title: 'Five Effects of Running It Multiple Times in Cash Games', url: 'https://www.pokernews.com/strategy/five-effects-of-running-it-multiple-times-in-cash-games-19703.htm', idea: 'Running it more than once changes the luck, not the average.', checked: '2026-12-31' },
  ],
  levels: [
    { name: 'Nick Wright', company: 'PokerNews', title: '10 Multi-Table Tournament Tips: The Importance of Stack Sizes', url: 'https://www.pokernews.com/strategy/10-multi-table-tournament-tips-the-importance-of-stack-sizes-25869.htm', idea: 'With 40 BB or more all options are open. With 15 to 20 BB, raising and then folding is not ideal.', checked: '2026-12-31' },
    { company: 'PokerStrategy.com', title: 'How to play with different stack sizes in an MTT', url: 'https://www.pokerstrategy.com/strategy/mtt/mtt-different-stack-sizes/', idea: 'Push or fold at 1 to 14 BB, and at 14 to 20 BB enter mostly by re-raising.', checked: '2026-12-31' },
  ],
  antes: [
    { name: 'Jonathan Little', company: 'PokerCoaching', title: 'Poker Antes: What Most Players Get Wrong (Fix It Now)', url: 'https://pokercoaching.com/blog/poker-ante/', idea: 'Antes make stealing pay at a lower success rate, so open wider from late seats.', checked: '2026-12-31' },
    { name: 'Mike Brady', company: 'Upswing Poker', title: 'Big Blind Defense Strategy 101: Tournaments vs Cash Games', url: 'https://upswingpoker.com/big-blind-defend-strategy-mtt-vs-cash/', idea: 'The ante adds to the pot, so with small raises the big blind can defend with more hands.', checked: '2026-12-31' },
  ],
  shovechart: [
    { company: 'Poker Skill', title: 'Push/fold charts by stack depth (5bb to 20bb)', url: 'https://www.pokerskill.com/charts/push-fold/', idea: 'The shorter the stack and the later the seat, the more hands go all-in.', checked: '2026-12-31' },
    { name: 'Kamil Brzozowski', company: 'Poker Academy', title: 'Short stack poker strategy: how to play 10, 15 and 20bb in tournaments', url: 'https://poker.academy/blog/post/how-to-survive-with-a-short-stack-20bb-or-less', idea: 'All-ins get more common with a shorter stack and a later seat. At 15 BB many hands still raise small instead.', checked: '2026-12-31' },
  ],
  callshove: [
    { name: 'Barry Carter', company: 'GTO Wizard', title: 'Playing Under 10bb – Part 1: cEV', url: 'https://blog.gtowizard.com/playing-under-10bb-part-1-cev/', idea: 'A caller usually needs a tighter set of hands than the player going all-in, except in the BB.', checked: '2026-12-31' },
    { company: 'PokerNews', title: 'What is the Gap Concept and why is it relevant?', url: 'https://www.pokernews.com/strategy/gap-concept-42261.htm', idea: 'You need a better hand to call than to raise or go all-in yourself.', checked: '2026-12-31' },
  ],
  icm: [
    { name: 'Will Shillibier', company: 'PokerNews', title: 'How ICM Boosts Your Tournament Equity and Minimizes Risk', url: 'https://www.pokernews.com/strategy/icm-boosts-tournament-equity-minimizes-risk-46536.htm', idea: 'Doubling your stack does not double your expected winnings, and chips lost cost more than chips won.', checked: '2026-12-31' },
    { name: 'Matthew Hilger', company: 'Card Player', title: 'Tournament Equity', url: 'https://cardplayer.com/cardplayer-poker-magazines/65899-brian-rast-24-16/articles/19654-tournament-equity', idea: 'Doubling up on the first hand is worth less than double.', checked: '2026-12-31' },
  ],
  bubble: [
    { name: 'Krzysztof Gajek', company: 'PokerStrategy.com', title: 'Bubble Strategy (2): Single Table SNGs', url: 'https://www.pokerstrategy.com/strategy/sng/2350/1/', idea: 'The big stack presses the middle stack hardest, and the middle stack avoids clashes with the big stack.', checked: '2026-12-31' },
    { company: 'PokerNews', title: '10 Multi-Table Tournament Tips: Strategy on the Bubble', url: 'https://www.pokernews.com/strategy/10-multi-table-tournament-tips-strategy-on-the-bubble-26046.htm', idea: 'Below about 5 or 6 BB, the short stack has to commit with less than the best starting hands.', checked: '2026-12-31' },
  ],
  finaltable: [
    { name: 'Calum Grant', company: 'PokerNews', title: '888poker\'s Guide to Crushing Your Next Poker Tournament Final Table', url: 'https://www.pokernews.com/strategy/888poker-guide-to-crushing-your-next-poker-tournament-50586.htm', idea: 'Avoid clashes with big stacks and let short stacks go out to climb the pay jumps.', checked: '2026-12-31' },
    { name: 'Calum Grant', company: 'PokerNews', title: '888poker: Final Table Strategy', url: 'https://www.pokernews.com/strategy/888poker-final-table-strategy-39965.htm', idea: 'Big pay jumps make players fold more while a very short stack is still in.', checked: '2026-12-31' },
  ],
  winheadsup: [
    { company: 'PokerStrategy.com', title: 'Push or Fold in Heads-up', url: 'https://www.pokerstrategy.com/strategy/sit-and-go/push-or-fold-heads-up/', idea: 'With two players left a chip is worth the same as money, and with a very short stack go all-in or fold.', checked: '2026-12-31' },
    { name: 'Kamil Brzozowski', company: 'Poker Academy', title: 'Heads-up poker strategy in tournaments: solver ranges from 10bb to 100bb', url: 'https://poker.academy/blog/post/how-to-play-heads-up-poker-in-tournaments', idea: 'Heads-up, every chip is worth the same money, and the button rarely folds.', checked: '2026-12-31' },
  ],
  stationplan: [
    { name: 'Ashley Adams', company: 'PokerNews', title: 'Five Ways to Beat Calling Stations in Your Home Game', url: 'https://www.pokernews.com/strategy/five-ways-to-beat-calling-stations-in-your-home-game-26167.htm', idea: 'Bet the river for value against a player who calls too much.', checked: '2026-12-31' },
    { company: 'DeucesCracked', title: 'Calling Station Strategy: How to Value Bet Thin in Poker', url: 'https://www.deucescracked.com/blog/poker-calling-station-strategy-value-bet-thin-2026', idea: 'Bluff less and value bet far more.', checked: '2026-12-31' },
  ],
  nitplan: [
    { name: 'Filip Pedzich', company: 'Poker Academy', title: 'How to exploit nits: steal their blinds, fold to their raises, stop value-betting thin', url: 'https://poker.academy/blog/post/exploiting-nits-poker-strategy-you-need-to-know', idea: 'Steal their blinds and fold to their raises.', checked: '2026-12-31' },
  ],
  maniacplan: [
    { name: 'Nathan Williams', company: 'PokerNews', title: 'How to Play Against Loose-Aggressive Players in Low Stakes Cash Games', url: 'https://www.pokernews.com/strategy/how-to-play-against-loose-aggressive-players-low-stakes-cash-23115.htm', idea: 'Keep a very aggressive player off your direct left.', checked: '2026-12-31' },
  ],
  image: [
    { name: 'David Bass', company: 'PokerNews', title: 'Leverage Your Image at the Poker Table', url: 'https://www.pokernews.com/strategy/leverage-your-image-at-the-poker-table-35748.htm', idea: 'Use what the table thinks of you.', checked: '2026-12-31' },
    { company: 'PokerListings', title: 'How to Exploit Your Table Image in Poker', url: 'https://www.pokerlistings.com/strategy/exploiting-your-table-image', idea: 'What you do shapes how others play against you.', checked: '2026-12-31' },
  ],
  freelook: [
    { name: 'Dan B.', company: 'Upswing Poker', title: 'Limped Pots: How to Adjust Your Strategy to Win More Money', url: 'https://upswingpoker.com/limped-pots-postflop-strategy/', idea: 'Do not call a big bet with a weak pair in a limped pot.', checked: '2026-12-31' },
  ],
  sets: [
    { company: 'PokerNews', title: '10 Hold\'em Tips: Slow Playing Do\'s and Dont\'s', url: 'https://www.pokernews.com/strategy/10-hold-em-tips-06-25395.htm', idea: 'Bet a set on the flop, and wait only on a safe board against one player.', checked: '2026-12-31' },
  ],
  shorthanded: [
    { name: 'Jonathan Little', company: 'Card Player', title: 'Short-Handed Strategy As Poker Rooms Reopen', url: 'https://www.cardplayer.com/?p=1038907', idea: 'Play as if the players who are missing had folded.', checked: '2026-12-31' },
    { name: 'Craig Tapscott', company: 'Card Player', title: 'Poker Pros Weigh In On Short-Handed Tournament Adjustments', url: 'https://www.cardplayer.com/cardplayer-poker-magazines/66479-koray-aldemir-35-1/articles/24414-poker-pros-weigh-in-on-short-handed-tournament-adjustments', idea: 'Play the hands of your seat, whatever the size of the table (interviews).', checked: '2026-12-31' },
  ],
  regulars: [
    { name: 'Robert Woolley', company: 'PokerNews', title: 'Strategy for Home Poker Games -- It’s Not What You Think', url: 'https://www.pokernews.com/strategy/strategy-for-home-poker-games-it-s-not-what-you-think-21182.htm', idea: 'At a home game you meet the same players for years.', checked: '2026-12-31' },
    { name: 'Josh Jones', company: 'Upswing Poker', title: 'How to Take Notes on Your Opponents Like a Pro', url: 'https://upswingpoker.com/how-to-take-poker-notes/', idea: 'Note the hand a player showed, not a label.', checked: '2026-12-31' },
  ],
  equity: [
    { name: 'Giovanni Angioni', company: 'PokerNews', title: 'Ultimate Beginner\'s Guide to Poker Equity (Free Calculators Included!)', url: 'https://www.pokernews.com/strategy/talking-poker-equity-21291.htm', idea: 'Equity is your share of the pot now.', checked: '2026-12-31' },
  ],
  rangeadv: [
    { name: 'Barry Carter', company: 'PokerStrategy.com', title: 'Range Advantage vs Nutted Advantage', url: 'https://www.pokerstrategy.com/news/content/116542/', idea: 'More good hands is not the same as more of the best hands.', checked: '2026-12-31' },
  ],
  bluffratio: [
    { name: 'Steve Zolotow', company: 'Card Player', title: 'Thoughts on Game Theory: Part Nine Blockers', url: 'https://www.cardplayer.com/?p=1038756', idea: 'Bluff less against players who call too much.', checked: '2026-12-31' },
  ],
  mixed: [
    { name: 'Barry Carter', company: 'PokerStrategy.com', title: 'Poker Basics - Mixed Strategies', url: 'https://www.pokerstrategy.com/news/content/Poker-Basics-Mixed-Strategies_119638/', idea: 'Mix when two plays are equally good.', checked: '2026-12-31' },
  ],
  exploit: [
    { name: 'James Carter', company: 'DeucesCracked', title: 'Exploitative Poker Strategy Guide', url: 'https://www.deucescracked.com/poker/strategy/exploitative-adjustments', idea: 'Change your play for each type of player.', checked: '2026-12-31' },
  ],
  solver: [
    { name: 'Steve Zolotow', company: 'Card Player', title: 'Myths And Misconceptions About Game Theory And Poker Solvers: Part One', url: 'https://cardplayer.com/cardplayer-poker-magazines/66510-aliaksandr-shylko-36-6/articles/24775-myths-and-misconceptions-about-game-theory-and-poker-solvers-part-one', idea: 'What a solver can and cannot tell you.', checked: '2026-12-31' },
    { name: 'James ‘SplitSuit’ Sweeney', company: 'Card Player', title: 'James ‘SplitSuit’ Sweeney On GTO Poker: Why One Bet Size Doesn’t Fit All', url: 'https://cardplayer.com/cardplayer-poker-magazines/66500-bestbet-jacksonville-35-22/articles/24656-james-splitsuit-sweeney-on-gto-poker-why-one-bet-size-doesn-t-fit-all', idea: 'Solvers use more than one bet size, and the reasons are what you take to the table (interview by Craig Tapscott).', checked: '2026-12-31' },
  ],
  reraised: [
    { name: 'Ed Miller', company: 'Card Player', title: 'Poker Strategy With Ed Miller: How To Handle Getting Three-Bet', url: 'https://www.cardplayer.com/poker-news/18542-poker-strategy-with-ed-miller-how-to-handle-getting-three-bet', idea: 'Do not call a full raise from a tight player with A-Q or 9-9.', checked: '2026-12-31' },
    { name: 'Ryan Fee', company: 'Upswing Poker', title: 'Revealed: How to React to Preflop 3-Bets In & Out of Position', url: 'https://upswingpoker.com/vs-3-bet-pre-flop-position-strategy-revealed/', idea: 'What to look at when somebody raises you back.', checked: '2026-12-31' },
  ],
  steal: [
    { company: 'PokerNews', title: '10 More Hold\'em Tips: Stealing and Restealing', url: 'https://www.pokernews.com/strategy/10-more-hold-em-tips-stealing-and-restealing-25606.htm', idea: 'A late raise has few players to get through.', checked: '2026-12-31' },
  ],
  cbet: [
    { company: 'Upswing Poker', title: 'What is a Continuation Bet (C-Bet) & Why Does It Matter?', url: 'https://upswingpoker.com/what-is-continuation-bet-poker/', idea: 'What a continuation bet is and why it works.', checked: '2026-12-31' },
    { name: 'Avery Wilson', company: 'PokerNews', title: 'Five Reasons Not to Continuation Bet in No-Limit Hold\'em', url: 'https://www.pokernews.com/strategy/five-reasons-not-to-continuation-bet-in-no-limit-hold-em-25481.htm', idea: 'When not to bet again on the flop.', checked: '2026-12-31' },
  ],
  semibluff: [
    { name: 'Ashley Adams', company: 'PokerNews', title: 'The Importance of Aggression: Semi-Bluffing', url: 'https://www.pokernews.com/strategy/the-importance-of-aggression-semi-bluffing-34927.htm', idea: 'A bluff with a draw as the back-up plan.', checked: '2026-12-31' },
  ],
  trap: [
    { name: 'Avery Wilson', company: 'PokerNews', title: 'Three Reasons to Check-Raise in No-Limit Hold\'em', url: 'https://www.pokernews.com/strategy/three-reasons-to-check-raise-in-no-limit-hold-em-25140.htm', idea: 'Check, then raise to build a bigger pot.', checked: '2026-12-31' },
  ],
  second: [
    { name: 'Ashley Adams', company: 'PokerNews', title: 'Bluffing 101: Deciding Whether to Fire a Second Barrel on the Turn', url: 'https://www.pokernews.com/strategy/bluffing-101-deciding-whether-to-fire-a-second-barrel-on-the-32919.htm', idea: 'When to bet the turn again.', checked: '2026-12-31' },
  ],
  control: [
    { name: 'Dan B.', company: 'Upswing Poker', title: '10 Cash Game Poker Tips for Dominating the Table', url: 'https://upswingpoker.com/cash-game-poker-tips/', idea: 'Keep the pot small with medium hands.', checked: '2026-12-31' },
  ],
  scare: [
    { name: 'Mike Brady', company: 'Upswing Poker', title: 'How to Play Big Pocket Pairs in Cash Games', url: 'https://upswingpoker.com/big-pocket-pairs/', idea: 'When an ace or a king comes on the turn, your overpair loses value, so keep the pot small.', checked: '2026-12-31' },
  ],
  level: [
    { name: 'Matthew Pitt', company: 'PokerNews', title: 'Multiple-Level Thinking in Poker: At What Level Are You?', url: 'https://www.pokernews.com/strategy/multiple-level-thinking-in-poker-19458.htm', idea: 'The levels: my hand, their hand, what they think I have.', checked: '2026-12-31' },
    { name: 'Ashley Adams', company: 'PokerNews', title: 'Third Level Thinking: Your Image in the Mind of Your Opponent', url: 'https://www.pokernews.com/strategy/third-level-thinking-your-image-in-the-mind-of-your-opponent-26373.htm', idea: 'Think about what your opponent thinks you have.', checked: '2026-12-31' },
  ],
  bluff: [
    { name: 'Ashley Adams', company: 'PokerNews', title: 'Three Key Ingredients of Successful Bluffing', url: 'https://www.pokernews.com/strategy/three-key-ingredients-of-successful-bluffing-29477.htm', idea: 'A bluff needs a believable story.', checked: '2026-12-31' },
    { name: 'Matt Lessinger', company: 'Card Player', title: 'Bluffing Means Telling a Story', url: 'https://www.cardplayer.com/cardplayer-poker-magazines/66214-haig-kelegian-25-20/articles/20854-bluffing-means-telling-a-story', idea: 'Bluffing means telling a story.', checked: '2026-12-31' },
  ],
  blockers: [
    { name: 'Mike Brady', company: 'Upswing Poker', title: 'Boost Your Winnings by Using Blockers in These 3 Common Spots', url: 'https://upswingpoker.com/blockers-poker-card-removal-situations/', idea: 'A card you see cannot be in the other hand.', checked: '2026-12-31' },
  ],
  crowd: [
    { name: 'Tombos21', company: 'GTO Wizard', title: '10 Tips for Multiway Pots in Poker', url: 'https://blog.gtowizard.com/10-tips-multiway-pots-in-poker/', idea: 'Play tighter and aim for the best hands against several players.', checked: '2026-12-31' },
  ],
  fewer: [
    { name: 'Jonathan Little', company: 'Card Player', title: 'Short-Handed Strategy As Poker Rooms Reopen', url: 'https://www.cardplayer.com/?p=1038907', idea: 'The first seat of four plays like the fourth seat from the end at a full table.', checked: '2026-12-31' },
  ],
  straddle: [
    { name: 'Carlos Welch', company: 'PokerNews', title: 'How Straddling Changes the Game: Four Strategic Considerations', url: 'https://www.pokernews.com/strategy/how-straddling-changes-the-game-four-strategic-consideration-19521.htm', idea: 'A straddle makes your stack shorter in big blinds.', checked: '2026-12-31' },
    { company: 'Upswing Poker', title: 'The Professional Approach to Straddled and Three-Blind Pots', url: 'https://upswingpoker.com/straddle-pot-strategy-three-blind-cash-game/', idea: 'Straddles and stack depth.', checked: '2026-12-31' },
  ],
  bounty: [
    { company: 'Upswing Poker', title: '7-2 Game', url: 'https://upswingpoker.com/glossary/7-2-game/', idea: 'How the bonus for 7-2 works.', checked: '2026-12-31' },
  ],
  mind: [
    { name: 'Steve Zolotow', company: 'Card Player', title: 'Theory of Mind', url: 'https://www.cardplayer.com/cardplayer-poker-magazines/66294-cppt-foxwoods-28-2/articles/22229-theory-of-mind', idea: 'See the hand through the mind of the other player.', checked: '2026-12-31' },
  ],
  players: [
    { name: 'Dan B.', company: 'Upswing Poker', title: 'How to Exploit 3 Different Types of Poker Players', url: 'https://upswingpoker.com/exploit-poker-players/', idea: 'Bluff the player who folds, call down the player who bets too much.', checked: '2026-12-31' },
  ],
  tells: [
    { name: 'Bryan Devonshire', company: 'Card Player', title: 'The Poker Player’s Manifesto: Tells', url: 'https://www.cardplayer.com/cardplayer-poker-magazines/66301-anthony-zinno-28-9/articles/22370-the-poker-player-s-manifesto-tells', idea: 'Learn what is normal for each player first.', checked: '2026-12-31' },
    { name: 'Zach Elwood', company: 'Upswing Poker', title: '7 Poker Tells You Should Look Out For', url: 'https://upswingpoker.com/poker-tells-live-common-list/', idea: 'Study how a player normally behaves.', checked: '2026-12-31' },
  ],
  head: [
    { name: 'Jared Tendler', company: 'PokerNews', title: 'Strategy with Kristy: Jared Tendler on the Mental Game of Poker Part 2', url: 'https://www.pokernews.com/strategy/strategy-with-kristy-jared-tendler-on-mental-game-of-poker-11700.htm', idea: 'Base your confidence on the things you control.', checked: '2026-12-31' },
  ],
  tilt: [
    { name: 'Jared Tendler', company: 'Card Player', title: 'Jared Tendler Discusses The Mental Aspect Of Poker', url: 'https://www.cardplayer.com/poker-news/16107-jared-tendler-discusses-the-mental-aspect-of-poker', idea: 'Notice the anger and bring your thinking back.', checked: '2026-12-31' },
    { name: 'Jared Tendler', company: 'PokerNews', title: 'Mental Coach Jared Tendler: "If You Can\'t Think, You Can\'t Control Tilt"', url: 'https://www.pokernews.com/news/2014/05/jared-tendler-interview-on-tilt-in-poker-18351.htm', idea: 'Without thinking you cannot control tilt.', checked: '2026-12-31' },
  ],
  limits: [
    { name: 'Steve Zolotow', company: 'Card Player', title: 'Planning for 2015 WSOP', url: 'https://www.cardplayer.com/cardplayer-poker-magazines/66302-delaware-park-poker-room-28-10/articles/22390-planning-for-2015-wsop', idea: 'Decide the most you can lose in advance.', checked: '2026-12-31' },
  ],
};
