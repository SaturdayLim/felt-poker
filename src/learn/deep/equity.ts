import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'equity', part: 'Balance', since: '1.31.0', title: 'What your hand really wins',
  idea: 'Your equity is your share of the pot if all the cards came with no more betting. In a real hand you often collect more or less than that, and your seat and your kind of hand give you a good idea which it will be.',
  points: [
    'In a pot of 100, a hand that wins 40 times in 100 has 40 chips of equity, even though tonight it gets all of the pot or none of it.',
    'When you act last you often collect more than your share, because you see what they do before you choose.',
    'A strong draw tends to collect more as well, since they may fold to your bet now and may pay you when you hit.',
    'A weak pair that acts first often collects less, because a big bet can make you give up a hand that would have won.',
    'When a player is all-in and nobody else can bet, you get exactly your share on average, so you only compare that share with the price.',
  ],
  example: { hole: ['Qh', 'Jh'], board: ['Th', '9s', '3h'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks']] }, text: 'Against a pair of 10s this big draw wins about 2 times in 3 if no more chips go in. You act last, so you can bet and maybe win right now, or check and see the next card for free, which is why it often collects even more than that.' },
  spots: [
    { kind: 'choice', ask: 'The pot is 80 and your hand wins 35 times in 100. What is your equity?', options: [
      { label: '28 chips', right: true, why: 'Equity is your share of the pot, and 35 out of every 100 parts of 80 chips is 28 chips.' },
      { label: '35 chips', why: 'The 35 tells you how often you win, so you still have to take that share of the 80 chips in the pot.' },
      { label: '80 chips', why: 'That is what you collect on the nights when you win, but on the other nights you get nothing from it.' },
    ] },
    { kind: 'choice', ask: 'Who is most likely to collect less than their share?', options: [
      { label: 'Three of a kind, acting last', why: 'This hand is very strong and sees what the others do first, so it can often win more chips than its share of the pot right now.' },
      { label: 'A pair of 4s, acting first', right: true, why: 'Higher cards are likely to be around and more bets can come, so this pair often folds before the last card and gives its share away.' },
      { label: 'The best flush draw, acting last', why: 'This one tends to do well, because it can bet, take a free card, or get paid when the flush arrives.' },
    ] },
    { kind: 'choice', ask: 'The BB checks the turn to you. What does acting last let you be sure of?', hole: ['Ah', '8h'], board: ['Kh', '6h', '2c', '9s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks']] }, options: [
      { label: 'Hitting your flush more often', why: 'The cards left in the deck are the same from every seat, so your seat cannot change how often a heart comes.' },
      { label: 'Making them fold without a bet', why: 'A check never makes anybody fold, so you need to bet if you want the pot right now.' },
      { label: 'Seeing the river for free, if you want to', right: true, why: 'Your check ends the round, so you see the last card without paying, while the BB checked without knowing if you would bet.' },
    ] },
    { kind: 'choice', ask: 'The BTN is all-in for 40. What do you do?', hole: ['6h', '6d'], board: ['Qs', '8c', '3h'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN is all-in for 40']], stacks: { BTN: 46 } }, steps: ['Say you know that they have the ace of clubs and the king of diamonds.'], options: [
      { label: 'Fold, because you act first', why: 'Acting first hurts a small pair when more bets can come, but the BTN has no chips left, so no more bets can happen.' },
      { label: 'Call 40', right: true, why: 'Your 6s win about 73 times in 100 and you need about 43, and with no more betting you collect that full share on average.' },
      { label: 'Fold, because an ace or king may come', why: 'One of them comes only about 25 times in 100, so you would be giving up a hand that is well ahead.' },
    ] },
  ],
  tryIt: 'The next time you have a small pair and act first, ask how you will get to the last card before you put chips in.',
};

export const MORE: More[] = [
  { head: 'A share, counted in chips', sum: [['Your share', 35], ['Their share', 65]],
    text: 'The pot is 100, and your flush draw on the flop will become a flush about 35 times in 100.',
    points: ['If only the flush can win for you and nobody bets again, your equity is about 35 chips.', 'Tonight you get 100 or nothing, but over many such hands it averages out near 35.'],
    key: 'Equity is your part of the pot, on average, when the betting is over.' },
  { head: 'Losing a share you had', hole: ['5s', '5d'], board: ['Qc', '8h', '3s', '2d'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN bets 18']] },
    text: 'You call one bet with 5-5, then fold when they bet big on the turn.',
    points: ['Sometimes your 5s were still ahead, but a hand that folds collects nothing from that share.', 'The fold can still be right, and that is why this pair is often worth less than it looks.'],
    key: 'A weak pair that acts first often collects less than its share.' },
  { head: 'Your seat and your hand change it', steps: ['You act last: you often collect more.', 'You have a strong draw: you often collect more.', 'You have a weak pair and act first: you often collect less.', 'Nobody can bet again: you get your share.'],
    text: 'Think of these as habits that hands have, since any one night can go the other way.',
    points: ['A weak draw can hit and still lose, so it may collect less than its share even from the last seat.', 'After an all-in your seat stops mattering, so you only compare your share with the price.'],
    key: 'Act last or hold a strong draw, and you will often collect more.' },
];
