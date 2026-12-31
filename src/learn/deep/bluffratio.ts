import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'bluffratio', part: 'Balance', since: '1.31.0', title: 'How many bluffs fit',
  idea: 'On the river, the size of your bet sets how many bluffs can go with your good hands. A bet of the pot has room for 1 bluff for every 2 of them, and a bet of half the pot has room for 1 for every 3.',
  points: [
    'A value hand is one that usually still wins when your bet is called, while a bluff can only win when they fold, and after the river no card can change that.',
    'A hand that only beats a bluff has to win 1 time in 3 to call a bet of the pot, and 1 time in 4 to call half of it.',
    'When that is also the share of bluffs in your bets, calling earns them no more than folding, so they cannot gain by guessing.',
    'Count the ways you can have each hand that you would bet, then keep as many missed draws as the size allows and check the others.',
    'Most casual players call too much, so against them you bluff less than this and bet your good hands more often.',
  ],
  example: { hole: ['Qh', 'Jh'], board: ['Kd', 'Ts', '6c', '3h', '2s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB calls', 'BB folds'], ['SB checks', 'BTN bets 8', 'SB calls'], ['SB checks', 'BTN bets 15', 'SB calls'], ['SB checks']] }, text: 'Say that A-K and a missed Q-J are the only hands you bet here. A-K has 12 ways, so a bet of 30, which is half of the pot, has room for 4 ways of Q-J. You can pick the 4 where both cards share a suit, like this one, and check the other 12.' },
  spots: [
    { kind: 'choice', ask: 'You bet the pot on the river and have 24 ways to hold a good hand. How many ways of bluffing fit with them?', chips: { pot: 40, bet: 40 }, options: [
      { label: '24 ways', why: 'With one bluff for each good hand, half of your bets are bluffs, so calling you starts to earn them chips.' },
      { label: '12 ways', right: true, why: 'A bet of the pot takes 1 bluff for every 2 good hands, which makes 12 bluffs in 36 bets, or 1 in 3.' },
      { label: '8 ways', why: 'You took a third of the good hands, but the third is counted from all your bets, so there is still room for 4 more bluffs.' },
    ] },
    { kind: 'choice', ask: 'You have the same 24 good ways, but now you bet half of the pot. How many ways of bluffing fit?', chips: { pot: 40, bet: 20 }, options: [
      { label: '8 ways', right: true, why: 'A smaller bet is cheaper to call, so it takes 1 bluff for every 3 good hands, which makes 8 bluffs in 32 bets, or 1 in 4.' },
      { label: '12 ways', why: 'This is the count for a bet of the pot. At half the pot they get a better price, and calling you starts to earn them chips.' },
      { label: '6 ways', why: 'You took a quarter of the good hands, but the quarter is counted from all your bets, so there is room for 2 more.' },
    ] },
    { kind: 'choice', ask: 'Your flush draw missed and they check to you. What do you do?', hole: ['Js', 'Ts'], board: ['Kh', '8s', '4s', '2d', '6c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6', 'BB calls'], ['BB checks', 'CO bets 12', 'BB calls'], ['BB checks']] }, steps: ['The BB calls river bets with any pair and almost never folds one.'], options: [
      { label: 'Bet half of the pot, as the count allows', why: 'The count is for a player who can fold, and this one calls with any pair, so the bluff mostly loses the chips you put in.' },
      { label: 'Bet the whole pot so that they fold', why: 'A bigger bet does not move a player who will not let a pair go, so it only loses more when they call.' },
      { label: 'Check and give up the pot', right: true, why: 'A bluff needs folds and you will get very few here, so keep your chips and save the bets for your good hands.' },
    ] },
    { kind: 'choice', ask: 'A thinking player has noticed that half of your pot size bets on the river are missed draws. What should they do?', options: [
      { label: 'Fold more, because you bet so big', why: 'The size looks scary, but half of your bets are bluffs, so each fold hands you a pot that they should have fought for.' },
      { label: 'Call with more hands that beat a bluff', right: true, why: 'They need to win only 1 time in 3 and now they win half of the time, so every one of those calls earns them chips.' },
      { label: 'Nothing, because no call can gain', why: 'That is true when 1 bet in 3 is a bluff, but you bluff much more than that, so calling has become the better play.' },
    ] },
  ],
  tryIt: 'Before your next river bet with a missed draw, name the good hands you would bet the same way, and if you find very few, check.',
};

export const MORE: More[] = [
  { head: 'Why 2 good hands carry 1 bluff', pay: [120, 60, 'They'],
    text: 'You bet 60 into 60, and they hold a hand that beats your bluffs and loses to your good hands.',
    points: ['With 1 bluff and 2 good hands, calling all three wins them 120 once and loses them 60 twice.', 'That comes to nothing, the same as folding, so it does not matter which of the two they choose.'],
    key: 'If they call well, bet the pot with 1 bluff for every 2 good hands.' },
  { head: 'Counting the ways on a river', hole: ['6h', '5h'], board: ['7c', '4d', 'Ks', '2h', '9s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB calls', 'BB folds'], ['SB checks', 'BTN bets 8', 'SB calls'], ['SB checks', 'BTN bets 15', 'SB calls'], ['SB checks']] },
    text: 'Say you bet the pot of 60 here only with K-9, a set of 7s or a missed 6-5.',
    points: ['K-9 has 9 ways and the set of 7s has 3, so your 12 good ways make room for 6 bluffs.', 'There are 16 ways to hold 6-5, so you bet 6 of them and check the other 10.'],
    key: 'Count your good hands first, then add only the bluffs that fit.' },
  { head: 'Reasons to bluff less', steps: ['They call with any pair: check your missed draws.', 'Two or more players are in: bluff far less.', 'They fold far too often: you can bluff more.'],
    text: 'The count is a guard against a player who calls well, and most people at a home game call too much.',
    points: ['A bluff only earns when they fold, so a player who seldom folds turns most of your bluffs into lost chips.', 'The same player pays your good hands, so bet more of those, also the ones that are only fairly good.'],
    key: 'Against a player who calls too much, bluff less than the count says.' },
];
