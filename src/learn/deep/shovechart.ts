import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'shovechart', part: 'Tournaments', since: '1.36.0', title: 'All-in hands for each stack',
  idea: 'A shorter stack and a later seat both let you go all-in with more hands. Count your chips first, and then count the players who act after you.',
  points: [
    'With 30 chips, which is 15 BB, go all-in from UTG with 8-8 or better and with A-Q or better, if nobody is in yet.',
    'From the BTN with the same 30 chips, the clear all-ins are pairs from 3-3 up, A-8 or better, suited aces and K-Q.',
    'With 10 chips, which is 5 BB, UTG can go all-in with the pairs from 3-3 up, any ace of one suit, A-7 or better and K-Q.',
    'On the BTN with 10 chips, add 2-2, every other ace, any king of one suit, K-9 up, Q-10 up and J-10 of one suit.',
    'Many good players still make a small raise with some hands at 15 BB, so use these lists when you prefer to go all-in.',
  ],
  example: { hole: ['Kd', '9c'], hand: { pos: 'BTN', stacks: { BTN: 10, SB: 200, BB: 200 }, acts: [['UTG folds', 'HJ folds', 'CO folds']] }, text: 'Go all-in for 10, because only two players can call and the 3 chips in the middle add almost a third to your stack. With 30 chips the same K-9 is a fold, since you would risk far more to win the same 3 chips.' },
  spots: [
    { kind: 'choice', ask: 'You have 10 chips and act first. What is best?', hole: ['Ah', '7c'], hand: { pos: 'UTG', stacks: { UTG: 10 }, acts: [[]] }, options: [
      { label: 'All-in for 10', right: true, why: 'With only 5 BB, A-7 is good enough even from the first seat, and the blinds would soon take a large part of your stack if you kept waiting.' },
      { label: 'Call 2', why: 'A call puts in a fifth of your stack and gives the BB a free look at the flop, so you give up the chance that all of them fold.' },
      { label: 'Fold', why: 'A fold gives up a strong chance, because on the next hand you are the BB and must put in 2 of your 10 chips.' },
    ] },
    { kind: 'choice', ask: 'You have 30 chips and act first. What is best?', hole: ['As', '9d'], hand: { pos: 'UTG', stacks: { UTG: 30 }, acts: [[]] }, options: [
      { label: 'All-in for 30', why: 'You would risk 30 to win 3 with five players behind you, and most of the hands that call have your ace beaten.' },
      { label: 'Call 2', why: 'A call cannot win the blinds on its own, and a raise behind you usually takes those 2 chips.' },
      { label: 'Fold', right: true, why: 'With 15 BB and five players still to act, A-9 is a little too weak, although it would be an easy all-in with 10 chips.' },
    ] },
    { kind: 'choice', ask: 'You have 30 chips and all fold to you. What is best?', hole: ['4c', '4d'], hand: { pos: 'BTN', stacks: { BTN: 30, SB: 200, BB: 200 }, acts: [['UTG folds', 'HJ folds', 'CO folds']] }, options: [
      { label: 'Fold', why: 'Only the two blinds are left to act after the BTN and both will often fold, so this gives up a good chance.' },
      { label: 'All-in for 30', right: true, why: 'Only the two blinds can call, so you mostly win the 3 chips, and a pair still has a fair chance when one of them does call.' },
      { label: 'Call 2', why: 'A small pair rarely improves on the flop, and after a call you do not know where you stand against the blinds.' },
    ] },
    { kind: 'choice', ask: 'Your home game now has nine players instead of six. You act first with 10 chips. What changes?', options: [
      { label: 'More hands are good enough', why: 'The blinds come round less often with nine players, which is a reason to be more patient and to wait for better cards.' },
      { label: 'Nothing changes', why: 'Your chips are the same, but the number of players who can have a big hand has grown.' },
      { label: 'Fewer hands are good enough', right: true, why: 'Eight players act after you instead of five, so it is more likely that one of them has a hand to call with.' },
    ] },
  ],
  tryIt: 'At the next tournament, before you look at your cards, work out your stack in BB and count the players behind you.',
};

export const MORE: More[] = [
  { head: 'Three chips and your stack', bars: [{ label: '30 chips (15 BB)', v: 0.1 }, { label: '20 chips (10 BB)', v: 0.15 }, { label: '10 chips (5 BB)', v: 0.3 }],
    text: 'The blinds put 3 chips in the middle, and the bars compare those chips with your stack.',
    points: ['A shorter stack risks less to win the same 3 chips, so an all-in can get by with a weaker hand.', 'Waiting also costs more, because each round of blinds takes a bigger part of what you have left.'],
    key: 'Count your stack in BB first, and then look for your hand.', note: 'This is for a pot that nobody has entered. With 20 chips the lists sit in between.' },
  { head: 'A-8 on the BTN', hole: ['Ac', '8d'], hand: { pos: 'BTN', stacks: { BTN: 30, SB: 200, BB: 200 }, acts: [['UTG folds', 'HJ folds', 'CO folds']] },
    text: 'You have 30 chips and A-8, and all players fold to you on the BTN.',
    points: ['Go all-in, because only two players are left and it is likely that neither has a hand to call with.', 'From UTG you would fold the same cards, since five players could have a better ace or a big pair.'],
    key: 'Add hands as the number of players behind you gets smaller.' },
  { head: 'High cards for a short stack', sets: [['Go all-in', ['Ks', '9h']], ['About even', ['8c', '7c']]],
    text: 'You have 10 chips on the BTN, where K-9 and 8-7 of one suit can look about as good as each other.',
    points: ['A small all-in gets called more often, so you need cards that can win when all five are dealt.', 'K-9 is often ahead of the weaker hands that call, while 8-7 has to hit first and gains about nothing.'],
    key: 'At 5 BB, choose high cards over small ones that are next to each other.', note: 'With an ante there is more to win, so you can add some hands.' },
];
