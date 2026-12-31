import type { Lesson } from '../lessons';
import type { More } from '../more';

export const LESSON: Lesson = {
  id: 'tenbb', part: 'Stack sizes', since: '1.31.0', title: 'All-in or fold with 20 chips',
  idea: 'With about 20 chips, which is 10 BB, go all-in or fold when nobody has entered the pot. A small raise puts so much of your stack in that you can hardly get away from it.',
  points: [
    'From UTG, go all-in with 5-5 or better, with A-10 or better and with K-Q of one suit. From the CO you can add the smaller pairs, A-9, A-8 and K-Q, any ace with another card of its suit, and K-J, Q-J or J-10 of one suit.',
    'On the BTN, you can go all-in with any pair, any ace, any two cards that are 10 or higher, and many kings of one suit and neighbouring cards of one suit, such as 8-7.',
    'When all players fold to you in the SB, about half of all hands are good enough, because only the BB is left to call.',
    'To call an all-in you need a better hand than to make one, so against an early seat wait for about 8-8, A-Q or better, while in the BB against the BTN a hand such as 5-5, A-8 or K-Q is enough.',
    'In a cash game you can also rebuy between hands, and with 200 chips you are back to normal raises and to play after the flop.',
  ],
  example: { hole: ['Ks', '9s'], hand: { pos: 'BTN', stacks: { BTN: 20, SB: 200, BB: 200 }, acts: [['UTG folds', 'HJ folds', 'CO folds']] }, text: 'Go all-in for 20, because only the two blinds can call and they will often fold, which gives you 3 chips. When one of them does call, you will see all five cards, and your king and your two cards of one suit can still win.' },
  spots: [
    { kind: 'choice', ask: 'You have 20 chips and all players fold to you. What is best?', hole: ['Ad', '7c'], hand: { pos: 'BTN', stacks: { BTN: 20, SB: 200, BB: 200 }, acts: [['UTG folds', 'HJ folds', 'CO folds']] }, options: [
      { label: 'Raise to 6', why: 'When a blind goes all-in after this, you have already put in almost a third of your stack, and you face a hard call with a weak side card.' },
      { label: 'All-in for 20', right: true, why: 'Any ace is good enough against two blinds, and they will often fold hands that have a fair chance against you.' },
      { label: 'Fold', why: 'This feels safe, but the blinds take 3 chips from you each round, and A-7 is already better than most of the hands that you will be dealt.' },
    ] },
    { kind: 'choice', ask: 'You have 20 chips and act first. What is best?', hole: ['Qh', 'Jc'], hand: { pos: 'UTG', stacks: { UTG: 20 }, acts: [[]] }, options: [
      { label: 'All-in for 20', why: 'On the BTN this would be fine, but here five players act after you, and the ones who call mostly have you beaten.' },
      { label: 'Call 2', why: 'A call cannot win the blinds, and after a raise behind you those 2 chips are mostly lost.' },
      { label: 'Fold', right: true, why: 'With five players still to act, one of them has a better hand often enough that you should wait for a later seat or a stronger hand.' },
    ] },
    { kind: 'choice', ask: 'The BTN is all-in for 20 and you are in the BB. What do you do?', hole: ['Ad', '9c'], hand: { pos: 'BB', stacks: { BTN: 20, BB: 200 }, acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN is all-in for 20', 'SB folds']] }, options: [
      { label: 'Call 18', right: true, why: 'The BTN can have many hands here, and A-9 wins about half the time against them, while you only need 44 times in 100.' },
      { label: 'Fold', why: 'This would be right against a player who waits for big hands, but from the BTN most good players go all-in with far more than that.' },
      { label: 'Raise to 60', why: 'The BTN is already all-in and the SB has folded, so the extra chips would have nobody to play against and would come back to you.' },
    ] },
    { kind: 'choice', ask: 'UTG is all-in for 20 and you are in the HJ. What do you do?', hole: ['Ad', 'Tc'], hand: { pos: 'HJ', stacks: { UTG: 20, HJ: 200 }, acts: [['UTG is all-in for 20']] }, options: [
      { label: 'Call 20', why: 'UTG should only do this with pairs and big cards, and most of the aces among them have a better side card than your 10.' },
      { label: 'Fold', right: true, why: 'You need to win 47 times in 100, and against the hands of a sensible UTG player this one wins less than 40, although you could go all-in with it yourself if nobody had entered the pot.' },
      { label: 'Raise to 60', why: 'The bigger bet drives out the players behind you, but UTG is still in with a strong hand, and yours is mostly behind it.' },
    ] },
  ],
  tryIt: 'The next time your stack is near 20 chips, decide before the hand starts whether to rebuy or to play all-in or fold.',
};

export const MORE: More[] = [
  { head: 'Why a small raise hurts you', pay: [29, 14],
    text: 'You have 20 chips and raise to 6, then the BTN goes all-in and the blinds fold.',
    points: ['If you fold now, 6 of your 20 chips are gone, and if you call, your whole stack is in anyway.', 'When you go all-in first, they are the ones with the hard choice, and a fold from them pays you.'],
    key: 'With 10 BB, put all of it in first or keep it.' },
  { head: 'How the blinds pay you', bars: [{ label: 'Both blinds fold', v: 0.79 }, { label: 'K-9 wins after a call', v: 0.36 }],
    text: 'Your K-9 of one suit goes all-in from the BTN, and each blind calls with about 1 hand in 9.',
    points: ['Both fold about 4 times in 5 and you win 3 chips, while you lose about 5 chips on average when called.', 'So the small wins add up to more than the losses, although you are behind when somebody calls.'],
    key: 'You make money from their folds, so this needs blinds who can fold.' },
  { head: 'A raise, a loose caller or a rebuy', steps: ['Nobody in the pot: all-in or fold.', 'A raise before you: all-in with strong hands, or fold.', 'Topped up to 200 chips: play your normal game.'],
    text: 'The hand lists assume that other players fold weak hands when you go all-in.',
    points: ['Against a player who calls with almost anything, drop your weakest hands, because folds become rare.', 'A rebuy is allowed between hands in a cash game, so you never have to stay short if you do not like it.'],
    key: 'The more they call, the better your hand has to be.' },
];
