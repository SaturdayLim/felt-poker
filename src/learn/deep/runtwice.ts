import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'runtwice', part: 'Stack sizes', since: '1.32.0', title: 'Run it twice',
  idea: 'When you run it twice after an all-in, you win the same number of chips on average, but your results swing less. Agree on it before any more cards come.',
  points: [
    'The missing cards are dealt two times from the same deck, and each board decides half of the pot.',
    'Neither player gains chips on average, so it is fine to say yes and it is also fine to say no.',
    'The player who is behind gets something more often, but winning the whole pot becomes much harder for them.',
    'Ask before the next card is dealt, because a player who has seen it knows whether a second try would help them.',
    'Everybody who is still in the hand has to agree, and your table has to allow it in the first place.',
  ],
  example: { hole: ['As', 'Kd'], board: ['Kh', '6h', '2s', '3c'],
    hand: { pos: 'CO', stacks: { SB: 99 }, acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB calls', 'BB folds'], ['SB checks', 'CO bets 6', 'SB calls'], ['SB checks', 'CO bets 18', 'SB is all-in for 87']] },
    text: 'You call, they show J-10 of hearts, and you both agree to deal two rivers for 100 chips each. You still get about 159 of the 200 chips on average, but you now lose all of it only about 4 times in 100 instead of 20.' },
  spots: [
    { kind: 'choice', ask: 'You are all-in with a flush draw and they ask to run it twice. What changes?', hole: ['9d', '8d'], board: ['Kd', '5d', '2s', '3c'], steps: ['They turn over an ace and a king, and the river is still to come.'], options: [
      { label: 'You win more chips on average', why: 'It feels that way because you get two tries, but each try is only for half of the pot, so the average is the same as before.' },
      { label: 'You get nothing less often', right: true, why: 'With one river you lose everything when you miss, and with two rivers you only lose everything when you miss both times.' },
      { label: 'You win the whole pot more often', why: 'It is the other way round, because now you have to hit on both rivers to take all of it.' },
    ] },
    { kind: 'choice', ask: 'You need a spade and there are two rivers. How often do you win both?', hole: ['Qs', 'Js'], board: ['As', '7s', '4d', '2h'], steps: ['You are all-in against A-K with no spade, and 9 of the 44 unseen cards are spades.'], options: [
      { label: 'About 4 times in 100', right: true, why: 'You hit the first river with 9 cards out of 44, and then only 8 spades are left in 43 cards for the second one.' },
      { label: 'About 20 times in 100', why: 'That is how often you hit one river, and to win both boards you have to do it two times in a row.' },
      { label: 'About 40 times in 100', why: 'Two tries do not add up like this for the whole pot, because winning both means hitting on each of them.' },
    ] },
    { kind: 'choice', ask: 'The river is out and their flush beats you. Can you ask for a second river?', hole: ['Qc', 'Qd'], board: ['Qh', '8h', '3s', '5c', '2h'], steps: ['You were all-in on the turn against A-J of hearts, and nobody talked about running it twice.'], options: [
      { label: 'Yes, because you were ahead when the chips went in', why: 'Being ahead at that moment is how most bad beats start, and it does not give you a second card.' },
      { label: 'Yes, if the other player is a friend', why: 'Your friend would be giving you chips that they have already won, which puts them in an awkward spot.' },
      { label: 'No, the hand is over', right: true, why: 'It has to be agreed before the card comes, because after that one player knows that a second try can only help them.' },
    ] },
    { kind: 'choice', ask: 'You have J-J against A-A with one card to come. What do two rivers do?', hole: ['Jc', 'Jd'], board: ['9s', '6d', '3c', '2h'], steps: ['Only the 2 jacks that are left in the 44 unseen cards can win for you.'], options: [
      { label: 'You win more chips on average', why: 'You get two tries for half of the pot each, so your average share stays at about 5 chips in every 100.' },
      { label: 'You get something more often, but hardly ever all', right: true, why: 'A jack shows up on one of the rivers about 9 times in 100 instead of 5, but winning both takes both jacks, about 1 time in 1000.' },
      { label: 'Nothing changes, because there are still 2 jacks', why: 'The average stays the same, but the results do not, since you now have two chances to take half of the pot.' },
    ] },
  ],
  tryIt: 'Before your next game, ask the host if the table allows running it twice, so that you do not have to find out during a big pot.',
};

export const MORE: More[] = [
  { head: 'The same average, fewer swings', bars: [{ label: 'One river: you get nothing', v: 0.2, tone: 'bad' }, { label: 'Two rivers: you get nothing', v: 0.63, tone: 'bad' }, { label: 'One river: you get it all', v: 0.2, tone: 'good' }, { label: 'Two rivers: you get it all', v: 0.04, tone: 'good' }],
    text: 'You have a flush draw with one card to come, and 9 of the 44 unseen cards help you.',
    points: ['With two rivers you get half about 33 times in 100, which takes the place of many all or nothing results.', 'Half of two tries is worth the same as one try, so your average share stays at about 20 in 100.'],
    key: 'Running it twice makes the swings smaller and leaves the average alone.' },
  { head: 'Two rivers, one deck', sets: [['First river', ['Kh', '6h', '2s', '3c', '9h']], ['Second river', ['Kh', '6h', '2s', '3c', '7d']]],
    text: 'Your A-K plays J-10 of hearts again, and the first river card stays out of the deck.',
    points: ['They make a flush on the first board and miss on the second, so each of you takes 100 of the 200.', 'After one heart is gone, only 8 hearts are left in 43 cards for the second river.'],
    key: 'Count the second card from the cards that are left.' },
  { head: 'The steps to agree on it', steps: ['Ask before the next card is dealt.', 'Everybody who is still in the hand agrees.', 'Deal the first board, then the second.', 'Give half of the pot to the winner of each.'],
    text: 'Say yes when a big swing would spoil your evening, and say no if you do not mind it.',
    points: ['You do not need a reason to say no, and nobody should push you to agree.', 'It cannot be done when all five cards are already out, because nothing is left to deal.'],
    key: 'Agree before the cards come, or play it once.' },
];
