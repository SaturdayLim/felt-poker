import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'toppair', part: 'Your table', since: '1.31.0', title: 'Top pair in a crowd',
  idea: 'Against three or more players, top pair is good enough to bet, but it is rarely good enough for a huge pot. When a bet gets a raise, or two calls on a wet board, be ready to give it up.',
  points: [
    'When nobody has bet yet, bet your top pair, because lower pairs and draws will pay to stay in.',
    'With a strong side card such as an ace or a king you can bet about half of the pot, or more when draws are possible.',
    'With a weak side card, bet smaller, and check the turn if somebody has called.',
    'One bet from one player is often worth a call, but a bet and a raise usually means that one pair is behind.',
    'A wet board is one where many draws are possible, and there a bet with two callers is a good reason to fold a weak side card.',
  ],
  example: { hole: ['Ah', 'Qd'], board: ['Qs', '8d', '3c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB calls', 'BB calls'], ['SB checks', 'BB checks']] }, text: 'Bet 12, which is half of the pot, because a worse queen or a pair of 8s can call you. If somebody raises, you can let it go and lose only what you have put in so far.' },
  spots: [
    { kind: 'choice', ask: 'Two players check to you. What is best?', hole: ['Ac', 'Kd'], board: ['Kh', '9s', '4d'], hand: { pos: 'HJ', acts: [['UTG folds', 'HJ raises to 6', 'CO calls', 'BTN folds', 'SB calls', 'BB calls'], ['SB checks', 'BB checks']] }, options: [
      { label: 'Check', why: 'A check does not cost you much, but kings with a lower side card and pairs of 9s would have paid you, and now they can see a card for free.' },
      { label: 'Bet 12', right: true, why: 'You have the best side card, so a lot of worse hands can call half of the pot, and the pot stays at a size that one pair can handle.' },
      { label: 'Bet 48', why: 'A bet of twice the pot sends the weaker hands away, and the players who stay tend to have two pair or better.' },
    ] },
    { kind: 'choice', ask: 'A bet and a raise reach you. What do you do?', hole: ['Ad', 'Qc'], board: ['As', 'Jh', '9h'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB calls', 'BB calls'], ['SB bets 16', 'BB raises to 50']] }, steps: ['Both blinds seldom put in many chips without a strong hand.'], options: [
      { label: 'Call 50 and see the turn', why: 'You would pay 50 with one pair while the BTN can still act behind you, and more bets are likely to come on the turn.' },
      { label: 'Fold', right: true, why: 'These two players have both shown strength, so two pair or three of a kind is very likely, and your good side card does not beat either of them.' },
      { label: 'Raise to 150', why: 'The hands that you beat would mostly fold to this, and the hands that beat you would be happy to put all their chips in.' },
    ] },
    { kind: 'choice', ask: 'The BB bets and two players call. What do you do?', hole: ['Ac', '6c'], board: ['Ah', 'Th', '9s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ raises to 6', 'CO calls', 'BTN calls', 'SB folds', 'BB calls'], ['BB bets 16', 'HJ calls', 'CO calls']] }, options: [
      { label: 'Fold', right: true, why: 'With three players putting chips in, one of them often has an ace with a better side card or two pair, and many cards can still pass you even when you are ahead.' },
      { label: 'Call 16', why: 'The price looks small, but your 6 will seldom be the better side card, and you will not know what to do when the next bet comes.' },
      { label: 'Raise to 70', why: 'Better aces and two pair will not fold, so you mostly get called when you are behind.' },
    ] },
    { kind: 'choice', ask: 'The flop is dry and only the BTN bets, a small bet. What do you do?', hole: ['Ad', '5d'], board: ['Ac', '8h', '3s'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB calls'], ['BB checks', 'CO checks', 'BTN bets 6']] }, options: [
      { label: 'Fold', why: 'The CO checked and the BTN bet only a little, so your pair of aces is ahead often enough to go on.' },
      { label: 'Raise to 30', why: 'Weaker hands would fold and better aces would stay, so the raise mostly costs you chips when you are behind.' },
      { label: 'Call 6', right: true, why: 'There is no raise and no other caller, and you pay little to stay in against weaker pairs and bluffs, so the pot stays small as well.' },
    ] },
  ],
  tryIt: 'The next time you have top pair with three or more players in, count the raises and the callers before you put in more chips.',
};

export const MORE: More[] = [
  { head: 'Why more players change it', bars: [{ label: 'One other player', v: 0.08 }, { label: 'Three other players', v: 0.24 }],
    text: 'You hold a king and another king is on the board, so two kings are left that you cannot see.',
    points: ['With random cards, one player holds one of them about 8 times in 100, and three players 24 times.', 'In a real game it is more often, because people like to keep their kings.'],
    key: 'The more players there are, the more your side card matters.' },
  { head: 'A good side card wants a real bet', hole: ['Ks', 'Qc'], board: ['Kc', '8h', '3h'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB calls', 'BB calls'], ['SB checks', 'BB checks']] },
    text: 'Three players called, you have a pair of kings, and two hearts are on the flop.',
    points: ['Bet 16 into the 24. A player with two hearts pays 16 for a pot of 56, so they need about 29 wins in 100.', 'Their flush comes on the next card only about 19 times in 100.'],
    key: 'Make the draws pay too much, but think again if somebody raises.' },
  { head: 'Let it go, or keep calling', steps: ['A bet and then a raise: fold one pair most of the time.', 'A bet and two calls on a wet board: fold a weak side card.', 'One bet from one player: a call is often fine.'],
    text: 'These rules fit players who mostly raise with strong hands, as most people in a friendly game do.',
    points: ['If somebody raises again and again with a draw or any pair, you can call them more often.', 'A dry board helps too, because fewer draws can pass you.'],
    key: 'Count the raises and the callers before you put in more chips.' },
];
