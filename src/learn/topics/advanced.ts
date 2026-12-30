/* Advanced strategy: second-level thought. What do they have, and what do they think you have? */
import type { Lesson } from '../lessons';

export const ADVANCED: Lesson[] = [
  {
    id: 'reraised', part: 'Before the flop', title: 'When they raise back', idea: 'When you raise and somebody raises again, go on only with your best hands.',
    points: [
      'At most home tables a re-raise is seldom a bluff, so expect a stronger hand than you would from a first raise.',
      'With Q-Q, K-K, A-A and A-K you can raise again or call.',
      'Fold A-10 and K-J of two suits. They were good enough for a first raise, but this price is too high for them.',
      'Do not call because you already have 6 chips in. Those belong to the pot now.',
    ],
    example: { hole: ['Kh', 'Jd'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN raises to 18', 'SB folds', 'BB folds']] }, text: 'The BTN often has A-K, A-Q or a big pair here. You should fold, because even a king on the flop can cost you a lot of chips.' },
    spots: [
      { kind: 'hand', ask: 'You raise and the BTN raises again. What do you do?', pos: 'CO', hole: ['As', 'Td'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN raises to 18', 'SB folds', 'BB folds']], options: [
        { do: 'calls', g: 'red', why: 'You pay 12 into a pot that becomes 39, so you need to win 31% of the time. The better aces are ahead of you, and the BTN acts after you on each street.' },
        { do: 'folds', g: 'green', why: 'It was right to raise and it is right to fold now. You lose 6 chips and keep the rest for a better hand.' },
      ] },
      { kind: 'hand', ask: 'The same re-raise, with a big pair. What do you do?', pos: 'CO', hole: ['Qs', 'Qh'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN raises to 18', 'SB folds', 'BB folds']], options: [
        { do: 'raises to 30', g: 'blue', why: 'You are right to raise, but this is the minimum, and few hands fold when it costs only 12 more. About 2.5 times the re-raise is a good size.' },
        { do: 'raises to 45', g: 'green', why: 'Only K-K and A-A are ahead of you, while smaller pairs and A-Q can still pay you. No other choice here is better.' },
        { do: 'calls', g: 'green', why: 'You keep the pot smaller this way, which is fine. Be careful if an ace or a king comes.' },
        { do: 'folds', g: 'blue', why: 'Of all starting hands, only A-A and K-K are ahead of you, so a fold gives up far too much.' },
      ] },
      { kind: 'hand', ask: 'UTG raises and the HJ raises again. What do you do?', pos: 'BTN', hole: ['Ah', 'Jc'], acts: [['UTG raises to 6', 'HJ raises to 18', 'CO folds']], options: [
        { do: 'calls', g: 'red', why: 'Two players have shown strong hands, and UTG can still raise once more. A-J is behind A-K, A-Q and each big pair.' },
        { do: 'folds', g: 'green', why: 'Two raises before you mean that you need a very strong hand. You have no chips in yet, so it costs you nothing to fold.' },
      ] },
    ],
    tryIt: 'Before you raise, decide what you will do if somebody raises back.',
  },
  {
    id: 'steal', part: 'Before the flop', title: 'Steal the blinds', idea: 'When everybody folds to you in a late seat, you can raise and often win the 3 chips in the blinds without seeing a flop.',
    points: [
      'You can steal from the CO, the BTN or the SB, because few players are left who could have a strong hand.',
      'Raise your usual 3 BB. If you use another size to steal, players will notice.',
      'Pick a hand that can still win when somebody calls: one with an ace, a king with a card of the same suit, or two cards close together.',
      'If a player in the blinds calls everything, do not try to steal from them.',
    ],
    example: { hole: ['Ts', '8s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds']] }, text: 'Raise to 6 here. If one of the blinds calls, you still act last, and your cards can make a straight or a flush.' },
    spots: [
      { kind: 'choice', ask: 'You raise to 6 to win the 3 chips in the blinds. How often must both players fold for the raise to pay for itself?', chips: { pot: 3, bet: 6 }, bars: [{ label: 'Both must fold', v: 0.67, tone: 'good' }], options: [
        { label: '1 time in 3', why: 'You risk 6 to win 3, so you need them to fold more than half of the time.' },
        { label: '2 times in 3', right: true, why: '6 / (6 + 3) = 67%. If your hand can also win after a call, you need fewer folds than that, so choose your steals well.' },
        { label: 'Every time', why: 'Some of your raises can fail, because two wins of 3 chips pay for one loss of 6.' },
      ] },
      { kind: 'hand', ask: 'All players before you fold. What do you do?', pos: 'BTN', hole: ['Kh', '9h'], acts: [['UTG folds', 'HJ folds', 'CO folds']], options: [
        { do: 'calls', g: 'blue', why: 'You cannot win the blinds with a limp, and the BB sees the flop for free.' },
        { do: 'raises to 6', g: 'green', why: 'Two players are left and you act last after the flop. If one of them calls, K-9 of one suit can still win.' },
        { do: 'folds', g: 'blue', why: 'You are in the best seat at the table, and K-9 of one suit is too good to throw away there.' },
      ] },
      { kind: 'hand', ask: 'The same seat, and all players fold again. What do you do?', pos: 'BTN', hole: ['9h', '5c'], acts: [['UTG folds', 'HJ folds', 'CO folds']], options: [
        { do: 'raises to 6', g: 'red', why: 'If one of the blinds calls, you are left with two low cards that are far apart. Your seat is good, but your hand cannot help you.' },
        { do: 'folds', g: 'green', why: 'Even the best seat does not save 9-5 of two suits. You will get another chance to steal soon.' },
      ] },
    ],
    tryIt: 'When everybody folds to you on the BTN, see if you have a reason to raise.',
  },
  {
    id: 'limpers', part: 'Before the flop', since: '1.29.0', title: 'Raise the limper', idea: 'When a weak player limps, you can raise so that you play against them alone, while you act last and they wait to see what you do.',
    points: [
      'This is called isolating, and it works best in the CO or on the BTN against a player who limps a lot.',
      'Raise hands that are better than theirs, such as big cards, a good ace or a pair from 8-8 up.',
      'Hold back when players behind you call or raise a lot, because you will seldom get the limper alone.',
      'With several limpers, you can just call late with a small pair or two close cards of one suit, and fold the weak hands.',
    ],
    example: { hole: ['Kd', 'Qd'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ calls', 'CO folds']] }, text: 'Raise to 8, because K-Q of one suit is better than most hands that limp. If only the HJ calls, the pot is 19 and you act last, so you can often take it with a bet when they check.' },
    spots: [
      { kind: 'hand', ask: 'One player limps to you. What do you do?', pos: 'CO', hole: ['Ah', 'Js'], acts: [['UTG folds', 'HJ calls']], options: [
        { do: 'raises to 8', g: 'green', why: 'A-J is ahead of most hands that limp, and a raise helps to push out the players behind you, so you are more likely to get the limper on their own.' },
        { do: 'calls', g: 'green', why: 'A call works, but the raise is better, because a call lets the BTN and both blinds in cheaply and one pair of aces is harder to play against that many players.' },
        { do: 'folds', g: 'blue', why: 'You would be giving up a good hand against a player who has told you that theirs is probably not strong.' },
      ] },
      { kind: 'choice', ask: 'You have K-J on the BTN. Against which limper is a raise best?', options: [
        { label: 'One who limps often and folds when the flop misses', right: true, why: 'They play many weak hands and give up easily, so you can win before the flop or with one bet after it.' },
        { label: 'A quiet player who limps from UTG about once a night', why: 'A rare limp from the first seat can hide a very big hand, and then your K-J is far behind.' },
        { label: 'One who limps, with two players behind who call any raise', why: 'You will seldom be alone with the limper, and K-J does much worse when three or four players see the flop.' },
      ] },
      { kind: 'choice', ask: 'How do you play your small pair?', hole: ['4s', '4c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ calls', 'CO calls']] }, options: [
        { label: 'Fold', why: 'The price is small and you act last, so this is a flop that is worth seeing.' },
        { label: 'Call 2', right: true, why: 'You pay little to see a flop from the best seat, and if a third 4 comes, one of the two limpers may pay you a lot.' },
        { label: 'Raise to 10', why: 'Two players who already limped will often call, and then you are in a big pot with a pair that most flops do not help.' },
      ] },
      { kind: 'hand', ask: 'One player limps to you. What do you do?', pos: 'BTN', hole: ['Jd', '4c'], acts: [['UTG folds', 'HJ calls', 'CO folds']], options: [
        { do: 'folds', g: 'green', why: 'The limper may be weak, but J-4 is weak too, and acting last does not make it good enough to play.' },
        { do: 'calls', g: 'blue', why: 'The call is cheap, but if you hit a jack your side card is so low that you can easily lose a much bigger pot.' },
        { do: 'raises to 8', g: 'red', why: 'Many limpers call a raise, and then you have put 8 chips in with a hand that is likely behind.' },
      ] },
    ],
    tryIt: 'Pick the player who limps most, and when you next have a good hand and act after them, raise instead of calling.',
  },
  {
    id: 'squeeze', part: 'Before the flop', since: '1.29.0', title: 'Squeeze play', idea: 'When one player raises and another only calls, a very big re-raise can often win the chips that are already there.',
    points: [
      'This is called a squeeze. The player who only called seldom has a huge hand, because most players raise again with one.',
      'With one caller make it 4 to 5 times the raise, so 24 to 30 over 6, and add one more raise for each extra caller.',
      'From the SB or the BB go bigger, because you have to act first after the flop.',
      'At home tables many players call too much, so do this mostly with Q-Q, K-K, A-A and A-K.',
      'Be careful when a quiet player raises from an early seat, since they can easily have a very big hand.',
    ],
    example: { hole: ['Ad', 'Kd'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ raises to 6', 'CO calls']] }, text: 'Make it 30 here. If everybody folds you win 15 chips without a flop, and if one calls you still have a very strong hand and you act last on each street.' },
    spots: [
      { kind: 'choice', ask: 'What do you do?', hole: ['Qs', 'Qc'], hand: { pos: 'BTN', acts: [['UTG raises to 6', 'HJ calls', 'CO calls']] }, options: [
        { label: 'Call 6', why: 'Calling lets the blinds in cheaply, and a queen comes on only a few flops, so you often have to guess when an ace or a king shows up.' },
        { label: 'Raise to 12', why: 'UTG only has to add 6 to a pot that already has 33 chips in it, so almost nobody folds and you build a crowd.' },
        { label: 'Raise to 36', right: true, why: 'There are two callers, so you add one more raise. UTG has to add 30 to a pot of 57, which is a poor price for a medium hand, while you are happy if a worse pair calls.' },
      ] },
      { kind: 'choice', ask: 'How much do you raise?', hole: ['Ks', 'Kh'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds']] }, options: [
        { label: 'To 36', right: true, why: 'It is big enough to make weak hands pay a lot or leave, and you want that because you act first on every street after the flop.' },
        { label: 'To 18', why: 'This would be a normal size against one raiser, but here the CO gets a good price, and after their call the BTN gets an even better one.' },
        { label: 'All-in for 200', why: 'Only a few hands can call such a bet, so most of the time you win a few chips with a hand that could have won far more.' },
      ] },
      { kind: 'hand', ask: 'A raise and a call come to you. What now?', pos: 'BTN', hole: ['Ac', '9d'], acts: [['UTG raises to 6', 'HJ folds', 'CO calls']], options: [
        { do: 'folds', g: 'green', why: 'A raise from the first seat is often strong, and many of those hands have an ace with a better card next to it. Folding costs you nothing here.' },
        { do: 'calls', g: 'red', why: 'The chips in the middle look tempting, but you can hit an ace and still lose a big pot to A-K or A-Q.' },
        { do: 'raises to 30', g: 'red', why: 'The caller may well fold, but the UTG player often has a hand that goes on, and then you are far behind in a big pot.' },
      ] },
    ],
    tryIt: 'When you see a raise and a call before the flop, work out how big the squeeze would be, even if your own hand is one to fold.',
  },
  {
    id: 'lightthree', part: 'Before the flop', since: '1.29.0', title: 'Raise back with less', idea: 'Now and then you can raise back with an ace and a small card of one suit, but only against a player who raises a lot and often folds when somebody raises them.',
    points: [
      'With an ace in your hand there are only 3 ways left to have A-A instead of 6, so they are a bit less likely to have a hand that goes on.',
      'Use A-2 to A-5 of one suit, since they can still make a flush or a low straight when somebody calls.',
      'Pick a player who raises a lot from the CO or BTN, not one who calls everything or a quiet player in an early seat.',
      'Make it as big as with A-A, about 18 over a raise of 6, or 24 from the blinds, and fold if they raise again.',
    ],
    example: { hole: ['As', '4s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6']] }, text: 'If this CO raises often and has folded to a raise before, make it 18. You risk 18 to win 9, so on its own that needs everybody to fold 2 times in 3, but you can get by with fewer because your hand sometimes wins after a call.' },
    spots: [
      { kind: 'choice', ask: 'Which hand is the best one to raise back with here?', hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6']] }, steps: ['The CO raises very often and tends to fold when somebody raises back.'], options: [
        { label: 'K-J of two suits', why: 'It looks much stronger, but when they call they often have A-K, K-Q or A-J, so you can hit your pair and still lose a big pot. Folding it is better.' },
        { label: 'A-5 of one suit', right: true, why: 'Your ace makes their biggest hands less likely, and if they call you can still make a flush or a straight.' },
        { label: '9-4 of one suit', why: 'It takes none of their big hands away and it seldom makes a straight, so you have very little left when they call.' },
      ] },
      { kind: 'choice', ask: 'What do you do?', hole: ['Ad', '3d'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6']] }, steps: ['The CO calls nearly every raise back.'], options: [
        { label: 'Raise to 18', why: 'The size is normal, but they will call, and then you play a big pot with a small card next to your ace.' },
        { label: 'Raise to 40', why: 'A bigger raise does not help much against someone who hates folding, and you lose far more chips each time they hold a good hand.' },
        { label: 'Fold', right: true, why: 'This play wins most of its chips when the other player folds, and this one seldom does. Wait for a very strong hand before you raise them back, because they will pay you.' },
      ] },
      { kind: 'choice', ask: 'You raised back and they raise again. What now?', hole: ['Ac', '5c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN raises to 18', 'SB folds', 'BB folds', 'CO raises to 54']] }, options: [
        { label: 'Fold', right: true, why: 'Your plan was to win the pot right away and it did not work. At most home tables a second raise means a very big hand, so let the 18 chips go.' },
        { label: 'Call 36', why: 'You need to win 32% of the time, and against Q-Q, K-K, A-A and A-K your hand wins about 30% even when you get to see all five cards.' },
        { label: 'All-in for 200', why: 'The hands that raise twice will mostly call you, so you risk a whole stack while you are far behind.' },
      ] },
    ],
    tryIt: 'At the next game, watch for one player who raises often and folds when somebody raises back, and do not try this until you have found them.',
  },
  {
    id: 'cbet', part: 'After the flop', title: 'Keep the lead', idea: 'If you raised before the flop, the others expect you to bet again. A small bet often wins the pot right there.',
    points: [
      'This is called a continuation bet, or c-bet.',
      'It works because a hand with two different cards misses about 2 flops out of 3.',
      'It works best against one player on a dry board with a high card. Bet about a third of the pot.',
      'If three players are in, or the board is low and wet, check unless you have a pair or a draw.',
    ],
    example: { hole: ['Ad', 'Qc'], board: ['Kh', '7s', '2d'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, text: 'You missed, but so did the BB most of the time. Bet 4 into 13, because if the BB folds 1 time in 4 the bet already pays for itself.' },
    spots: [
      { kind: 'choice', ask: 'Which flop is best for a c-bet?', steps: ['You raise with A-Q before the flop.', 'The flop misses you.'], options: [
        { label: 'K-7-2, one player called', right: true, why: 'You have only one player to beat on a dry board, and the K fits your raise. The caller missed most of the time too.' },
        { label: '9-8-7, one player called', why: 'Players call a raise with middle cards, and this flop is full of them. It is also very wet.' },
        { label: 'K-7-2, four players called', why: 'The board is good, but when four players call, one of them often has a pair.' },
      ] },
      { kind: 'hand', ask: 'You raised and three players called. They check to you. What do you do?', pos: 'CO', hole: ['Ad', 'Qc'], board: ['9h', '8h', '7c'], acts: [['UTG calls', 'HJ calls', 'CO raises to 10', 'BTN folds', 'SB folds', 'BB calls', 'UTG calls', 'HJ calls'], ['BB checks', 'UTG checks', 'HJ checks']], options: [
        { do: 'bets 20', g: 'red', why: 'All three players have to fold, and on 9-8-7 one of them will have a pair, a draw or a straight.' },
        { do: 'checks', g: 'green', why: 'You missed and the board fits the players who called, so take the free card.' },
      ] },
      { kind: 'hand', ask: 'You raised and the BB called. The BB checks. What do you do?', pos: 'CO', hole: ['Ks', 'Qs'], board: ['Kh', '7s', '2d'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']], options: [
        { do: 'checks', g: 'blue', why: 'You have the hand that your raise promised. If you check, a pair of 7s sees the turn for free.' },
        { do: 'bets 5', g: 'green', why: 'You would bet the same amount with A-Q here, so the BB cannot tell your good hands from your bluffs.' },
      ] },
    ],
    tryIt: 'Raise before the flop, and if only one player calls and the flop is dry, bet a third of the pot.',
  },
  {
    id: 'favour', part: 'After the flop', since: '1.29.0', title: 'Whose flop is it?', idea: 'Some flops suit the player who raised and others suit the player who called from the BB, so ask whose flop it is before you bet.',
    points: [
      'A flop with an ace or a king and no close cards, such as A-K-4 or K-7-2, suits you as the raiser.',
      'On your flop you can bet about a third of the pot with most hands, even when you missed.',
      'A low flop with close cards, such as 7-6-5 or 8-7-4, suits the BB, who on 7-6-5 has two pair or better about twice as often as you.',
      'On their flop, check most hands that missed, and bet half to three quarters of the pot when you have a strong hand.',
    ],
    example: { hole: ['Qs', 'Js'], board: ['Ah', 'Kd', '4c'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, text: 'Bet 4 into the 13. You have no pair yet, although a 10 would give you a straight, and you could easily hold A-K, A-A or K-K here, while the BB would often have raised again with those before the flop. Many of their hands have nothing and will fold.' },
    spots: [
      { kind: 'choice', ask: 'You missed. What do you do?', hole: ['Ac', 'Jd'], board: ['Ks', '8h', '2d'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, options: [
        { label: 'Check', why: 'You may still have the best hand, but you give the BB a free card on a flop where a small bet often wins at once.' },
        { label: 'Bet 4 into the 13', right: true, why: 'This flop is yours, because you, as the raiser, often have a king or a big pair. A small bet makes most hands with no pair fold.' },
        { label: 'Bet 13 into the 13', why: 'Most hands that fold to this would also fold to 4, so you risk many more chips for the same job.' },
      ] },
      { kind: 'choice', ask: 'The same hand on another flop. What do you do?', hole: ['Ac', 'Jd'], board: ['8s', '6h', '5d'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, options: [
        { label: 'Bet 4 into the 13', why: 'This worked on the king flop, but here the BB more often has a pair or a draw, so they call or raise much more.' },
        { label: 'Bet 13 into the 13', why: 'You put in a lot of chips with no pair, against the player who is more likely to have hit this flop.' },
        { label: 'Check', right: true, why: 'You missed, and this flop is full of the small cards that the BB calls with. Checking costs nothing and you see the next card.' },
      ] },
      { kind: 'choice', ask: 'You have A-A on a flop that suits them. What is your plan?', hole: ['Ah', 'As'], board: ['8c', '7c', '6d'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks']] }, options: [
        { label: 'Bet 9 into 13, slow down if raised', right: true, why: 'Your aces are often ahead, so make the draws pay. The flop still suits the BB, which is why a raise should worry you.' },
        { label: 'Bet 9 into 13, go all-in if raised', why: 'A raise on this flop is often two pair or a straight, so your aces are often behind when the chips go in.' },
        { label: 'Bet 2 into 13, so that they stay in', why: 'A tiny bet lets each draw see the next card for very little, and many turn cards can beat you.' },
      ] },
    ],
    tryIt: 'After you raise and get called, say to yourself whose flop it is before you touch your chips.',
  },
  {
    id: 'semibluff', part: 'After the flop', title: 'Bet your big draws', idea: 'When you bet a strong draw, you can win in two ways, because they may fold now and you may hit later if they call.',
    points: [
      'Players call this a semi-bluff. You want about 8 outs or more for it.',
      'A straight draw together with a flush draw has about 15 outs, which makes it one of the best hands to bet.',
      'With only 4 outs, check when it is free and fold to a big bet.',
      'Once the river is out, there is nothing left to hit, so a draw that missed is only a bluff.',
    ],
    example: { hole: ['Jd', 'Td'], board: ['9d', '8s', '3d'], text: 'Nine diamonds give you a flush, and three queens and three 7s of other suits give you a straight. That makes 15 outs, so you hit about 1 time in 3 on the next card.' },
    spots: [
      { kind: 'choice', ask: 'Why is a bet with a flush draw better than a bet with nothing?', options: [
        { label: 'The other players can see that you have a draw', why: 'They cannot see that. When you bet, it looks to them as if you have a made hand.' },
        { label: 'When they call, you can still make the best hand', right: true, why: 'If you bet with nothing and get called, you are almost always beaten. With 9 outs you still hit about 1 time in 5 on each card.' },
        { label: 'A draw beats one pair', why: 'A draw is only four cards, so it loses to a pair until you hit.' },
      ] },
      { kind: 'hand', ask: 'The BB bets 6. What do you do?', pos: 'CO', hole: ['9h', '8h'], board: ['Th', '7c', '2h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB bets 6']], options: [
        { do: 'raises to 18', g: 'green', why: 'The BB may fold right now, and if they call, your 15 outs keep you in good shape.' },
        { do: 'folds', g: 'blue', why: 'You have 15 outs, which is about 30%, and you need only 24% to call. This hand is much too good to fold.' },
        { do: 'calls', g: 'green', why: 'With 15 outs you have about 30%, and you need only 24% for this price. A raise could also win the pot now.' },
      ] },
      { kind: 'hand', ask: 'The CO bets 12 into a pot of 15. What do you do?', pos: 'BTN', hole: ['Jc', 'Td'], board: ['7s', '8h', '2c'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 12']], options: [
        { do: 'calls', g: 'red', why: 'Only a 9 gives you the straight, so you have 4 outs and about 8%. You would need 31%.' },
        { do: 'folds', g: 'green', why: 'Four outs are not enough to call a bet this big. Go on with this draw only when it is free.' },
      ] },
    ],
    tryIt: 'Find one draw with 8 outs or more in your next game, and bet it.',
  },
  {
    id: 'trap', part: 'After the flop', title: 'Check, then raise', idea: 'If you have a very strong hand and the player behind you likes to bet, check first and then raise that bet.',
    points: [
      'This is called a check-raise, and it makes the pot bigger than a normal bet would.',
      'You need a player behind you who bets often, for example the one who raised before the flop.',
      'If you check and nobody bets, the trap has failed, so bet the next street yourself.',
      'When a quiet player does this to you, believe them, because your one pair is often behind.',
    ],
    example: { hole: ['5c', '5d'], board: ['Ac', '5h', '9s'], hand: { pos: 'BB', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 5']] }, text: 'When the CO bets 5, raise to 15. Somebody with a pair of aces will find it hard to fold.' },
    spots: [
      { kind: 'hand', ask: 'You check three 8s and the CO bets. What do you do?', pos: 'BB', hole: ['8s', '8d'], board: ['Kc', '8h', '3d'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6']], options: [
        { do: 'raises to 18', g: 'green', why: 'If the CO has a king, they will pay you, and the pot is already bigger for the turn and the river.' },
        { do: 'calls', g: 'green', why: 'You keep your hand hidden with a call, but if the CO checks the turn, the pot stays small.' },
        { do: 'folds', g: 'blue', why: 'Only K-K is ahead of you here, so there is no reason to fold.' },
      ] },
      { kind: 'hand', ask: 'You trapped on the turn, but no bet came. It is the river, and the BB checks. What do you do?', pos: 'BTN', hole: ['Ah', '6h'], board: ['Kh', '9h', '4c', '2h', 'Jd'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN checks'], ['BB checks']], options: [
        { do: 'checks', g: 'blue', why: 'You have the best flush and you win only the 13 chips in the pot. A pair of kings would have called a bet.' },
        { do: 'bets 8', g: 'green', why: 'You have the best flush and this is your last chance to get paid, so bet an amount that worse hands can call.' },
      ] },
      { kind: 'choice', ask: 'What does the raise show most often?', steps: ['A player who seldom raises checks.', 'You have top pair and bet.', 'The same player raises.'], options: [
        { label: 'Two pair or better', right: true, why: 'Quiet players raise when they have a real hand, so fold your one pair to a big raise from them.' },
        { label: 'A bluff', why: 'Some players do this as a bluff, but somebody who seldom raises is not one of them.' },
        { label: 'A weaker pair', why: 'With a weaker pair, most players call or fold. If they raise, only better hands call them.' },
      ] },
    ],
    tryIt: 'When you have two pair or better and the raiser sits behind you, check and then raise the bet.',
  },
  {
    id: 'second', part: 'After the flop', title: 'Bet again or stop', idea: 'When somebody calls your bet on the flop, decide on the turn if you bet again or check.',
    points: [
      'The pot grows fast when a bet is called, so count it again before you bet the turn.',
      'With top pair or better, bet again. About half of the new pot is a good size.',
      'If you are bluffing, bet again only when the new card fits your story, as an ace or a king often does.',
      'Stop when the card is more likely to help the player who called.',
    ],
    example: { hole: ['Ah', 'Qd'], board: ['Qc', '7h', '3d', '2s'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 5', 'BB calls'], ['BB checks']] }, text: 'The 2 changes very little, and you still have top pair, so bet again.' },
    spots: [
      { kind: 'choice', ask: 'How big is the pot on the turn?', steps: ['The pot is 13 on the flop.', 'You bet 5.', 'One player calls.'], sum: [['The pot', 13], ['Your bet', 5], ['The call', 5]], options: [
        { label: '18', why: 'You counted your own 5 chips, but the call adds 5 more.' },
        { label: '23', right: true, why: '13 + 5 + 5 = 23. Another bet of 5 would be small now, because half of the pot is about 12.' },
        { label: '26', why: 'The pot does not double. It grows by your bet and by the call.' },
      ] },
      { kind: 'hand', ask: 'The BB called your flop bet and checks the turn. What do you do?', pos: 'CO', hole: ['Kd', 'Qs'], board: ['Kc', '8h', '3d', '5s'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 5', 'BB calls'], ['BB checks']], options: [
        { do: 'checks', g: 'blue', why: 'A worse king, a pair of 8s and 7-6 would all call a bet now, so you win less if you check.' },
        { do: 'bets 3', g: 'blue', why: 'The pot is 23, so for 3 chips you are almost giving the BB a free card.' },
        { do: 'bets 12', g: 'green', why: 'This is about half of the pot. Worse hands will call it, and the draws have to pay to see the river.' },
      ] },
      { kind: 'choice', ask: 'Which turn card is best for a second bluff?', steps: ['You raise with Q-J before the flop.', 'You bet on this flop.', 'One player calls.'], hole: ['Qs', 'Jd'], board: ['Kh', '8c', '7d'], options: [
        { label: 'An ace', right: true, why: 'Your raise and your bet both fit A-K or A-Q, and somebody with a pair of 8s will not like this card.' },
        { label: 'An 8', why: 'Many of the players who call here have an 8, and those now have three of a kind.' },
        { label: 'A 6', why: 'This card fits the caller. 10-9 and 5-4 have a straight now, and many other hands have a draw.' },
      ] },
    ],
    tryIt: 'When a player calls your bet on the flop, work out the new pot before the turn comes.',
  },
  {
    id: 'float', part: 'After the flop', since: '1.29.0', title: 'Call now, take it later', idea: 'When a player often bets the flop and then gives up, you can call once while you act after them, and bet when they check the turn.',
    points: [
      'This is called floating. It works best against one player who bets most flops and often checks the turn after a call.',
      'Have some backup, such as two cards higher than the board, or a small chance of a flush or a straight by the river.',
      'Call when the flop bet is small, about a third of the pot, and bet about half of the pot if they check the turn.',
      'If they bet the turn too and your hand is no better, fold. If they call your bet and you still have nothing, you should mostly check the river.',
    ],
    example: { hole: ['Kc', 'Qc'], board: ['8c', '4d', '2s', '6h'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 5', 'BTN calls'], ['CO checks']] }, text: 'The check tells you that the CO may have nothing, so bet 13 into 25. The bet pays for itself if they fold a bit more than 1 time in 3, and a K or a Q can still help you when they call.' },
    spots: [
      { kind: 'choice', ask: 'The CO bets most flops and often gives up on the turn. What do you do?', hole: ['Qs', 'Js'], board: ['9s', '6d', '2c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 5']] }, options: [
        { label: 'Fold, because you have no pair', why: 'This is a safe choice against most players, but this one often gives up, and you have two higher cards and some chance of a flush.' },
        { label: 'Call, and plan to bet if they check', right: true, why: 'A Q or a J on the next card comes only about 13 times in 100, and you need 20 for this price, so the turn bet has to make up the rest, which it often does against this player.' },
        { label: 'Raise to 18 right away', why: 'You risk many more chips to find out the same thing, while a call lets you see first whether they bet again.' },
      ] },
      { kind: 'choice', ask: 'You called the flop with nothing made. Now they check the turn. What do you do?', hole: ['Kd', 'Jd'], board: ['8d', '5c', '3h', '2s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 5', 'BTN calls'], ['CO checks']] }, steps: ['The CO bets most flops and often gives up on the turn.'], options: [
        { label: 'Check, because you still have nothing', why: 'You paid 5 to hear this check, and if you check too, their better hands win the pot at the end.' },
        { label: 'Bet 3', why: 'The pot is 25, so a bet of 3 is so cheap to call that many weak hands which still beat you will stay.' },
        { label: 'Bet about 13', right: true, why: 'This is the reason you called. Many hands that missed will fold to about half of the pot, and you can still hit a K or a J.' },
      ] },
      { kind: 'hand', ask: 'You called the flop, and now the CO bets 15 on the turn. What do you do?', pos: 'BTN', hole: ['Qs', 'Js'], board: ['9s', '6d', '2c', '4h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 5', 'BTN calls'], ['CO bets 15']], options: [
        { do: 'folds', g: 'green', why: 'They did not give up this time, and your hand is no better. You lose the 5 from the flop, which is a small cost for trying.' },
        { do: 'calls', g: 'red', why: 'You pay 15 into a pot that becomes 55, so you need to win 27% of the time, while a Q or a J comes only about 13 times in 100.' },
      ] },
      { kind: 'choice', ask: 'Against which player is this call most likely to work?', options: [
        { label: 'One who bets the flop, then often checks', right: true, why: 'Their flop bet includes many hands that missed, and their check on the turn tells you when to take the pot.' },
        { label: 'One who seldom bets the flop', why: 'When this player does bet, they usually have something, so there is much less to take away from them.' },
        { label: 'One who keeps betting the turn and the river', why: 'You will not get the check that you are waiting for, so wait for a good hand against them.' },
      ] },
    ],
    tryIt: 'Find one player who often bets the flop and then checks, and try this once against them when you act last.',
  },
  {
    id: 'control', part: 'After the flop', title: 'Keep the pot small', idea: 'With a medium hand you want a cheap showdown, so save the big pots for your strong hands.',
    points: [
      'Players call this pot control. A pair below the top card can win a small pot, but it seldom wins a big one.',
      'Check on one street, or call one small bet.',
      'Do not raise with a medium hand, because the worse hands fold and the better ones stay.',
      'If you act last, the turn is a good street to check, since you then see the river for free.',
    ],
    example: { hole: ['Js', 'Ts'], board: ['Ac', 'Jd', '5h'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 5']] }, text: 'Your pair of jacks beats draws and small pairs, but it loses to anybody with an ace. Go on for one or two small bets, but do not play for all your chips.' },
    spots: [
      { kind: 'choice', ask: 'How big is the pot at the end?', steps: ['The pot is 10.', 'On the flop, a player bets the full pot.', 'You call.', 'On the turn, they bet the full pot.', 'You call.', 'On the river, they bet the full pot.', 'You call.'], sum: [['Start', 10], ['Flop', 30], ['Turn', 90], ['River', 270]], options: [
        { label: '40', why: 'The bets grow with the pot, so they are 10, then 30, then 90.' },
        { label: '90', why: 'That is the pot after two streets, with the river bet still to come.' },
        { label: '270', right: true, why: 'The pot becomes 3 times as big on each street: 10, 30, 90, 270. If one street has no bet, it stops at 90.' },
      ] },
      { kind: 'hand', ask: 'The CO makes a small bet. What do you do?', pos: 'BTN', hole: ['9s', '8s'], board: ['Kd', '9c', '4h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO bets 5']], options: [
        { do: 'raises to 15', g: 'blue', why: 'Somebody with a king does not fold, while the hands that you beat do, so you make a big pot with a medium hand.' },
        { do: 'calls', g: 'green', why: 'You pay 5 into a pot that becomes 25, so you need to win only 20% of the time. The CO bets many hands that missed, and the pot stays small.' },
        { do: 'folds', g: 'blue', why: 'The price is low and your pair beats every bluff, so you can call at least once.' },
      ] },
      { kind: 'hand', ask: 'No player bet the flop or the turn. It is the river, and the BB checks. What do you do?', pos: 'CO', hole: ['Ts', 'Th'], board: ['Qd', '7c', '4s', '2h', 'Kc'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO checks'], ['BB checks', 'CO checks'], ['BB checks']], options: [
        { do: 'bets 8', g: 'blue', why: 'A king or a queen will call and beat you, while a pair of 7s or 4s often folds.' },
        { do: 'checks', g: 'green', why: 'You get the cheap showdown that you wanted, and your 10s beat all the pairs below them.' },
      ] },
    ],
    tryIt: 'When you have a medium pair on the flop, decide how many bets you will call.',
  },
  {
    id: 'thin', part: 'After the flop', since: '1.29.0', title: 'Thin value on the river', idea: 'Bet a good hand on the river when most of the hands that would call you are worse, even if a few better ones are possible.',
    points: [
      'A bet like this is called thin value, and it works best when you act last, they have only checked and called, and no scary card has come.',
      'If you bet 15, get called 10 times and win 6 of those, you are 30 chips better off than if you had checked, so you must win over half.',
      'Bet about a third to a half of the pot so that weaker pairs still call, and go bigger only against somebody who calls everything.',
      'If they raise, fold, because most casual players raise the river only with a very strong hand.',
    ],
    example: { hole: ['Ks', 'Jh'], board: ['Kd', '8c', '4s', '6h', '2d'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 5', 'BB calls'], ['BB checks', 'CO bets 10', 'BB calls'], ['BB checks']] }, text: 'Bet about 15, although K-Q and the straights, sets and two pairs beat you. A BB who calls with K-10 and smaller kings, a good 8, 9-9 or 10-10 is behind you more often than ahead, but if they would fold those, check.' },
    spots: [
      { kind: 'choice', ask: 'You act last on the river. What do you do?', hole: ['Qh', 'Js'], board: ['Qc', '9d', '5s', '3h', '2c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 5', 'BB calls'], ['BB checks', 'BTN bets 12', 'BB calls'], ['BB checks']] }, steps: ['The BB often calls with weak pairs.'], options: [
        { label: 'Check and see the cards', why: 'A better queen is possible, but the BB has many more 9s and weaker queens that would have paid you, so you give those chips away.' },
        { label: 'Bet about a third of the pot', right: true, why: 'A 9 or a smaller queen can call a bet of this size, and there are more of those than hands that beat you.' },
        { label: 'Bet twice the pot', why: 'The 9s will fold to a bet this big, so the hands that still call are mostly the ones that beat you.' },
      ] },
      { kind: 'choice', ask: 'Your small bet gets raised. What do you do?', hole: ['Ad', 'Jc'], board: ['Js', '8h', '5c', '3d', '2s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 5', 'BB calls'], ['BB checks', 'BTN bets 10', 'BB calls'], ['BB checks', 'BTN bets 14', 'BB raises to 56']] }, steps: ['The BB is a quiet player.'], options: [
        { label: 'Call, to see it', why: 'You beat a bluff and very little else, and this kind of player seldom bluffs with a raise.' },
        { label: 'Raise again', why: 'The worse hands fold and the better ones stay, so you lose a much bigger pot.' },
        { label: 'Fold', right: true, why: 'Your bet was made to get calls from worse hands, and a quiet player who now raises usually has two pair or better.' },
      ] },
      { kind: 'hand', ask: 'The river is a third heart and the BB checks. What do you do with your pair of 8s?', pos: 'CO', hole: ['Ac', '8c'], board: ['Th', '8h', '3c', '2s', '5h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 5', 'BB calls'], ['BB checks', 'CO checks'], ['BB checks']], options: [
        { do: 'checks', g: 'green', why: 'A 10 or a flush beats you, and few worse hands would pay now, so take the showdown for free.' },
        { do: 'bets 12', g: 'blue', why: 'Most of the hands that call this bet are 10s and flushes, which means that you pay when you are behind and win little when you are ahead.' },
      ] },
    ],
    tryIt: 'When you act last on the river with a good hand, think about which hands would call a small bet, and bet if most of them are worse.',
  },
  {
    id: 'scare', part: 'After the flop', title: 'A scary card comes', idea: 'One new card can change who is ahead, so ask yourself which hands it helps before you act.',
    points: [
      'Watch out for an ace or a king above your pair, a third card of one suit, and a card that pairs the board.',
      'If your pair is no longer higher than the board, treat it as a medium hand and fold it to a big bet.',
      'Two pair or three of a kind is still strong, so keep betting. One card seldom helps everybody.',
      'If a quiet player starts to bet after a card like this, they have often hit it.',
    ],
    example: { hole: ['Qs', 'Qh'], board: ['Jd', '6c', '3s', 'Kc'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 5', 'BB calls'], ['BB checks']] }, text: 'On the flop your queens were higher than all the board cards. After the king they are a medium hand, because A-K and K-10 were behind and are now ahead.' },
    spots: [
      { kind: 'hand', ask: 'Both players checked the flop. An ace comes, and the CO bets the size of the pot. What do you do?', pos: 'BTN', hole: ['Js', 'Jh'], board: ['Td', '6c', '3s', 'Ac'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN calls', 'SB folds', 'BB folds'], ['CO checks', 'BTN checks'], ['CO bets 15']], options: [
        { do: 'calls', g: 'red', why: 'You pay 15 into a pot that becomes 45, so you need to win 33% of the time. The ace fits the raise of the CO, and only 2 jacks can help you.' },
        { do: 'folds', g: 'green', why: 'Your jacks were good until the ace came. When a player bets this much on it, they usually have one.' },
      ] },
      { kind: 'hand', ask: 'The turn is a third heart, and the BB checks. What do you do with three 9s?', pos: 'CO', hole: ['9s', '9d'], board: ['Kh', '9h', '4c', '2h'], acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 8', 'BB calls'], ['BB checks']], options: [
        { do: 'checks', g: 'blue', why: 'A king or a hand with one heart would still pay you, and if you check, they see the river for free.' },
        { do: 'bets 18', g: 'green', why: 'Few hands beat you now, and most of those are flushes. Even against a flush, about 10 cards still give you a full house or better.' },
        { do: 'bets 4', g: 'blue', why: 'The pot is 29, so with this bet you let a player with one heart see the river for almost nothing.' },
      ] },
      { kind: 'choice', ask: 'The turn pairs the 8. Which player likes this card most?', board: ['Qh', '8h', '5c', '8s'], options: [
        { label: 'A player with a queen', why: 'A queen still beats smaller pairs, but it now loses to anybody with an 8.' },
        { label: 'A player with an 8', right: true, why: 'They had a pair of 8s and now have three. If a player who only called starts to bet big, think of this hand.' },
        { label: 'A player with two hearts', why: 'Their flush did not come, and even if it does, it can lose now, because a full house is possible.' },
      ] },
    ],
    tryIt: 'When the turn card comes, name one hand that it helps before you act.',
  },
  {
    id: 'riverraise', part: 'After the flop', since: '1.29.0', title: 'Believe the river raise', idea: 'When a casual player raises on the turn or the river, they usually have more than one pair, so mostly fold yours, even at a fair price.',
    points: [
      'Most casual players just call with medium hands and draws, so late raises are seldom bluffs.',
      'A raise to 3 times a half pot bet means you must win 1 time in 4, and they seldom bluff that often.',
      'A big bet from a quiet player who only called is almost like a raise.',
      'Even two pair is often beaten when a flush or straight is possible and you both have lots of chips.',
      'Call if you have seen this player bluff like this, or they were short of chips and put them all in on the turn.',
    ],
    example: { hole: ['Ah', 'Kd'], board: ['Ks', '9c', '5c', '2d', 'Jc'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6', 'BB calls'], ['BB checks', 'CO bets 15', 'BB calls'], ['BB bets 40']] }, text: 'You should fold, although your kings with an ace were a fine hand on the turn. The third club completes a flush, and a quiet player who has only called until now seldom bets this much unless they have it or two pair. A call costs 40 and has to be right about 3 times in 10, which is more often than this kind of player bluffs.' },
    spots: [
      { kind: 'choice', ask: 'You bet the turn and a quiet player raises. What do you do?', hole: ['Ah', 'Qd'], board: ['Qc', '7s', '4d', '2h'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN bets 15', 'BB raises to 45']] }, options: [
        { label: 'Fold your pair of queens', right: true, why: 'A quiet player who waits for the turn to raise usually has two pair or three of a kind, so you are behind most of the time and you save the rest of your chips.' },
        { label: 'Call and look at the river', why: 'You pay 30 more, so you must win 26% of the time for a pot that becomes 115, but they can bet again on the river and you will be guessing with even more chips on the line.' },
        { label: 'Raise again to 100', why: 'You put 85 more chips behind one pair, right after a quiet player has told you that they like their hand.' },
      ] },
      { kind: 'choice', ask: 'You have two pair and a quiet player raises the river. What do you do?', hole: ['Ks', 'Td'], board: ['Kh', 'Th', '5c', '2s', '8h'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks', 'BTN bets 15', 'BB raises to 50']] }, options: [
        { label: 'Call, since two pair is strong', why: 'Two pair was very likely the best hand before the third heart came, but a quiet player who raises now has usually made the flush.' },
        { label: 'Fold the two pair', right: true, why: 'A call costs 35 to win a pot that becomes 125, so you must be ahead 28% of the time, and a player like this hardly ever raises the river with a hand that you beat.' },
        { label: 'Raise to make them fold', why: 'Somebody with a flush is unlikely to fold it, so you would be adding chips to a pot that you have almost surely lost.' },
      ] },
      { kind: 'choice', ask: 'This player has twice raised the river tonight with a draw that missed. What do you do?', hole: ['Kh', 'Qh'], board: ['Kc', '9s', '5s', '3d', '2h'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 6', 'BB calls'], ['BB checks', 'CO checks'], ['BB checks', 'CO bets 12', 'BB raises to 36']] }, options: [
        { label: 'Fold, as river raises are strong', why: 'That is the right habit against most players, but you have watched this one bluff in the same way, and what you saw counts for more than the habit.' },
        { label: 'Raise again to 100', why: 'A missed draw folds, so you win the same 36 as with a call, and you lose 64 more when they do have a hand this time.' },
        { label: 'Call with your pair of kings', right: true, why: 'The spade flush never came, so this player can have a missed draw again. You pay 24 into a pot that becomes 97, which means you need to win only 1 time in 4.' },
      ] },
    ],
    tryIt: 'Each time somebody raises on the turn or the river and shows their cards, remember what they had, because that tells you who to believe next time.',
  },
  {
    id: 'level', part: 'Second level', title: 'Think one level up', idea: 'Start with what you have, then ask what they have, and after that what they think you have.',
    points: [
      'Most new players stop at the first step and look only at their own cards (level 1).',
      'At level 2 you think in ranges and ask which hands would play like this.',
      'At level 3 you look at your own actions and ask what they have told the table.',
      'Stay one level above the other player. If you go two levels up, you tell a clever story that nobody reads.',
    ],
    spots: [
      { kind: 'choice', ask: 'A player looks only at their own cards. Which plan works?', options: [
        { label: 'Tell a perfect story with a bluff', why: 'This player does not read your story. If they like their cards, they call.' },
        { label: 'Bet good hands, and skip clever bluffs', right: true, why: 'When somebody plays in a simple way, you win most by doing the same, so this has the best EV.' },
      ] },
      { kind: 'choice', ask: 'You raised before the flop and hold 9-9. The flop is A-7-2. What does a thinking player expect you to have?', hole: ['9s', '9d'], board: ['Ac', '7d', '2s'], options: [
        { label: 'A small pair', why: 'You do have one, but your raise does not tell them so.' },
        { label: 'Often an ace', right: true, why: 'Many of the hands that raise have an ace, so a small bet fits what they already believe.' },
        { label: 'Nothing at all', why: 'You raised, so they expect a good hand, and this flop fits it.' },
      ] },
    ],
    tryIt: 'Once in each round of the table, ask yourself what they think you have.',
  },
  {
    id: 'bluff', part: 'Second level', title: 'Bluff with a story', idea: 'A bluff works when all of your bets fit the same strong hand, from the first one to the last.',
    points: [
      'Before you bluff, name the hand that you want them to see, and check that you would have bet it the same way.',
      'Bluff only one player, because two or more rarely all fold.',
      'If everybody checked the last street, nobody has shown strength. A bet of about half the pot (a stab) often wins then.',
      'A bet of half the pot has to work 1 time in 3 to pay for itself.',
    ],
    example: { hole: ['Js', '9s'], board: ['Ac', '8d', '3s', 'Kh'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 5', 'BB calls'], ['BB checks']] }, text: 'You have nothing, but you can bet again here. Your raise, your first bet and a bet on the K all fit A-K or A-Q, so a player with a pair of 8s will often fold.' },
    spots: [
      { kind: 'choice', ask: 'What does the big bet show?', steps: ['You only call before the flop.', 'You check the flop and the turn.', 'The river is an ace.', 'You make a big bet.'], options: [
        { label: 'A strong hand from the start', why: 'You would have bet a strong hand earlier, so the checks do not fit.' },
        { label: 'A hand that hit the ace, or a bluff', right: true, why: 'No other story fits, and good players will doubt you. It works better against one player and in a smaller pot.' },
      ] },
      { kind: 'hand', ask: 'You and the BB both checked the flop. The BB checks the turn. What do you do?', pos: 'BTN', hole: ['Qc', 'Jd'], board: ['8h', '4s', '2c', '8d'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks']], options: [
        { do: 'folds', g: 'blue', why: 'You can check for free, so there is never a reason to fold here.' },
        { do: 'bets 7', g: 'green', why: 'The BB has checked twice and seldom has much, so a bet of half the pot often wins here.' },
        { do: 'checks', g: 'green', why: 'You can take the free card, but the BB has shown weakness twice, and with a bet of 7 you could win the 13 now.' },
      ] },
      { kind: 'hand', ask: 'Three players check to you. What do you do?', pos: 'BTN', hole: ['7d', '6d'], board: ['Kc', 'Qs', '3h'], acts: [['UTG calls', 'HJ calls', 'CO folds', 'BTN calls', 'SB folds', 'BB checks'], ['BB checks', 'UTG checks', 'HJ checks']], options: [
        { do: 'checks', g: 'green', why: 'You have no pair and no draw against three players, so take the free card.' },
        { do: 'bets 6', g: 'red', why: 'All three have to fold, and many hands have a pair on K-Q-3. You also showed no strength before the flop.' },
      ] },
    ],
    tryIt: 'Bluff once in your next game. Do it against one player, and name the hand you are showing before you bet.',
  },
  {
    id: 'bigsmall', part: 'Second level', since: '1.29.0', title: 'Very big or very small', idea: 'On the river, bet very big with your very strong hands and your bluffs alike, and bet small or check when your hand is only fairly good.',
    points: [
      'This is called polarised betting, because a big bet folds most worse hands, so your fairly good one would mostly be called by better ones.',
      'An overbet is a bet above the pot, and it fits when you can have the best hands here while they probably cannot.',
      'Use the same big size for strong hands and bluffs so that it gives nothing away, and bluff only somebody who can fold.',
      'If a quiet player suddenly overbets, treat it as a strong hand and fold your medium ones.',
    ],
    example: { hole: ['8s', '8h'], board: ['Ad', '8c', '3s', '6d', 'Kh'], hand: { pos: 'CO', acts: [['UTG folds', 'HJ folds', 'CO raises to 6', 'BTN folds', 'SB folds', 'BB calls'], ['BB checks', 'CO bets 5', 'BB calls'], ['BB checks', 'CO bets 15', 'BB calls'], ['BB checks']] }, text: 'On the flop and turn you picked your size from the board, but now no draw is left and you have three 8s. They have probably got an ace, which many casual players hate to fold, so bet about 70 into the 53. A bluff with a missed draw would use the same size, but only against somebody who is able to let an ace go.' },
    spots: [
      { kind: 'hand', ask: 'It is the river and the BB checks. What do you do?', pos: 'BTN', hole: ['Kc', 'Ts'], board: ['Kh', '9d', '4s', '3c', '2h'], acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 5', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks']], options: [
        { do: 'bets 8', g: 'green', why: 'This is about a third of the pot, so a weaker king or a 9 can still call you, and those are the hands you want to hear from.' },
        { do: 'bets 46', g: 'blue', why: 'At twice the pot most 9s and weak kings fold, while two pair and better kings are happy to call.' },
        { do: 'checks', g: 'green', why: 'A check is fine if you think they may be hiding a strong hand, although a small bet usually earns a little more from worse ones.' },
      ] },
      { kind: 'choice', ask: 'Which hand is the one to bet twice the pot with?', board: ['Qs', 'Jh', '6c', '4d', '2s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 5', 'BB calls'], ['BB checks', 'BTN bets 12', 'BB calls'], ['BB checks']] }, options: [
        { label: '6-6, which has made three 6s', right: true, why: 'Very few hands beat you, and somebody with A-Q may still pay a very big bet.' },
        { label: 'A-Q, top pair with the best kicker', why: 'It is a good hand, but a huge bet folds most weaker queens and jacks, so bet smaller and let them pay.' },
        { label: '10-10, a pair below the queen', why: 'Hands that beat you will call and most worse ones will fold, so check and see the cards.' },
      ] },
      { kind: 'choice', ask: 'Your draw missed. What do you do?', hole: ['Td', '9d'], board: ['8c', '7s', '2h', 'Kd', '3c'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 8', 'BB calls'], ['BB checks', 'BTN bets 16', 'BB calls'], ['BB checks']] }, steps: ['You have seen the BB fold good pairs to big bets.'], options: [
        { label: 'Bet 10 chips', why: 'Almost any pair will call so little, so the chips are likely lost.' },
        { label: 'Bet 100 chips', right: true, why: 'Your 10 high will not win a showdown, and this player can let a pair go. It has to work about 5 times in 8, so keep it for players like this one.' },
        { label: 'Check and give up', why: 'It costs nothing more, but you pass up a good chance against a player who folds, and 10 high almost never wins.' },
      ] },
    ],
    tryIt: 'Before a very big river bet, ask yourself if you would bet that size both with a very strong hand and with a bluff, and if your hand is in between, bet small or check.',
  },
  {
    id: 'blockers', part: 'Second level', title: 'Cards that block', idea: 'A card in your hand cannot be in theirs. You can use that when you bluff, and when a call is close.',
    points: [
      'If you hold the ace of the flush suit, nobody else can have the best flush, so your bluff is better.',
      'If there is a king on the board and you hold one too, fewer players have top pair.',
      'When you hold an ace, the ways to have A-A drop from 6 to 3.',
      'This makes a good bluff a little better, but it does not save a bad one.',
    ],
    spots: [
      { kind: 'choice', ask: 'Three spades are on the board, and you have nothing. Which card in your hand helps a bluff most?', options: [
        { label: 'The ace of hearts', why: 'It is a high card, but the others can have just as many flushes as before.' },
        { label: 'The ace of spades', right: true, why: 'Nobody else can have the best flush now, so anybody with a lower one has to worry about yours.' },
        { label: 'The 2 of spades', why: 'You take away only a few small flushes with this card.' },
      ] },
      { kind: 'choice', ask: 'You hold A-K. How many ways are left for another player to hold A-A?', sum: [['Without your ace', 6], ['With your ace', 3]], hole: ['Ah', 'Kc'], options: [
        { label: '3', right: true, why: 'Three aces are left, and you can make 3 pairs from them.' },
        { label: '6', why: 'You still have to take away the ace in your own hand.' },
        { label: '1', why: 'For that, two aces would have to be gone.' },
      ] },
    ],
    tryIt: 'Before a big bluff, name one strong hand that is less likely because of your own cards.',
  },
  {
    id: 'unblock', part: 'Second level', since: '1.29.0', title: 'The right cards to bluff', idea: 'When you bluff the river, it helps to hold cards from the hands that would call you, and none from the hands that would fold.',
    points: [
      'If a flush draw missed, bluff without that suit, because each heart you hold leaves them fewer missed heart draws to fold.',
      'So the ace of hearts can hurt your bluff when the board stops at two hearts, although it helps when a third one is there.',
      'It works the other way when you call, since holding a card of their missed draw makes a bluff less likely.',
      'Use this to settle close choices, and do not bluff a player who calls with almost anything.',
    ],
    example: { hole: ['Jc', 'Tc'], board: ['Qh', '8h', '3c', '2d', '7s'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks']] }, text: 'Bet 18, because jack high will rarely win if you check. Your jack and 10 cut the ways they can have Q-J or Q-10 from 12 each to 9, and your clubs leave them up to 28 missed heart draws with no pair. With J-10 of hearts they would have at most 15 to fold.' },
    spots: [
      { kind: 'choice', ask: 'They check the river, and they often fold one weak pair or a missed draw. Which hand is the best one to bluff with?', board: ['Ks', '9s', '4d', '6c', '2h'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks']] }, options: [
        { label: 'A of spades, 7 of spades', why: 'Ace high can still win if you check, and your two spades take away missed draws that would have folded to your bet.' },
        { label: '8 of spades, 7 of spades', why: 'You missed the draw yourself, so it feels natural to bluff, but your spades leave them fewer missed draws that can fold.' },
        { label: 'Q of clubs, J of diamonds', right: true, why: 'You have no spade, so their missed spade draws are all still there, and your queen and jack mean fewer ways for them to have K-Q or K-J.' },
      ] },
      { kind: 'choice', ask: 'They bet the pot, and you have a pair of 8s. With which second card is a call better?', board: ['Jd', '8s', '3c', '2h', '5d'], chips: { pot: 24, bet: 24, call: true }, steps: ['You think that they bet like this with A-J, K-J, a set of 3s or a 10-9 that missed.'], options: [
        { label: 'A 10, as in 10-8', why: 'Your 10 cuts the 10-9 they can have from 16 ways to 12, so only 12 of 39 bets are bluffs, which is under the 1 in 3 that you need.' },
        { label: 'A 7, as in 8-7', right: true, why: 'Your 7 takes nothing from 10-9, so 16 of 43 bets are bluffs and the call pays, even though the 10 is the higher card.' },
        { label: 'Both are the same', why: 'Both hands beat only the bluffs, but the 10 in your hand means that there are fewer bluffs to beat.' },
      ] },
      { kind: 'choice', ask: 'You missed, and you hold just the cards you would want for a bluff. This player has called you down with small pairs all night. What do you do?', hole: ['Qc', 'Jd'], board: ['Kh', '8h', '4s', '3c', '2d'], hand: { pos: 'BTN', acts: [['UTG folds', 'HJ folds', 'CO folds', 'BTN raises to 6', 'SB folds', 'BB calls'], ['BB checks', 'BTN bets 6', 'BB calls'], ['BB checks', 'BTN checks'], ['BB checks']] }, options: [
        { label: 'Check and give up', right: true, why: 'A bluff needs a player who can fold, and you keep your chips for a hand that can win when they call.' },
        { label: 'Bet big with these cards', why: 'Your cards change how often they can have a good hand, but this player calls with weak ones too, so the bluff will usually fail.' },
        { label: 'Bet small and hope', why: 'A small bet is even easier to call, and a player who calls with small pairs will do it gladly.' },
      ] },
    ],
    tryIt: 'Before a river bluff, look for cards of the missed draw in your hand, and if you have them, think about checking.',
  },
  {
    id: 'crowd', part: 'Table and rules', title: 'Play a crowd', idea: 'With four or more players in the hand, it takes a better hand to win. Bluff less, and draw only to hands that beat everybody.',
    points: [
      'Home games often have big pots with many players, and one pair wins less often in those.',
      'Aces with a card of the same suit, pairs, and suited cards that are close together all get better, because they can make very strong hands.',
      'Top pair or an overpair is still worth a bet. Make it a half to three quarters of the pot, so that the draws have to pay.',
      'Do not bluff a crowd, because one of them usually has something.',
    ],
    example: { hole: ['5s', '5d'], hand: { pos: 'BTN', acts: [['UTG calls', 'HJ calls', 'CO calls']] }, text: 'It costs you 2 chips to call. A third 5 comes on about 1 flop in 8, and when it does, three or more players can pay you.' },
    spots: [
      { kind: 'choice', ask: 'Five players will see the flop. Which hand gains most from the crowd?', options: [
        { label: 'K-J of two suits', why: 'You will usually make one pair with it, and against four players that is often not enough.' },
        { label: 'A-5 of one suit', right: true, why: 'You can make the highest flush, and players with a lower one will pay you a lot.' },
        { label: 'A-9 of two suits', why: 'With five players in, somebody else may well have an ace, and your kicker is weak.' },
      ] },
      { kind: 'hand', ask: 'Four players see the flop, and all check to you. What do you do?', pos: 'CO', hole: ['Qs', 'Qd'], board: ['Jh', '7h', '4c'], acts: [['UTG calls', 'HJ calls', 'CO raises to 10', 'BTN folds', 'SB folds', 'BB calls', 'UTG calls', 'HJ calls'], ['BB checks', 'UTG checks', 'HJ checks']], options: [
        { do: 'bets 6', g: 'blue', why: 'The pot is 41, so all three get a cheap card with this bet, and many cards can beat you.' },
        { do: 'bets 24', g: 'green', why: 'A player with a jack and a player with two hearts will both call, and you are ahead of them now.' },
        { do: 'checks', g: 'green', why: 'You can check against three players, but you give them a free card, and you win more if you bet.' },
      ] },
      { kind: 'hand', ask: 'Three players limp. What do you do?', pos: 'BTN', hole: ['7h', '6h'], acts: [['UTG calls', 'HJ calls', 'CO calls']], options: [
        { do: 'folds', g: 'blue', why: 'You pay 2 into a pot that becomes 11, and you act last, so this flop is too cheap to miss.' },
        { do: 'calls', g: 'green', why: 'You see a cheap flop from the best seat with a hand that can beat a crowd. If you miss, let it go.' },
      ] },
    ],
    tryIt: 'On each flop, count the players who are still in. If there are four or more, do not bluff.',
  },
  {
    id: 'fewer', part: 'Table and rules', title: 'Fewer players', idea: 'With fewer players at the table, there are fewer strong hands around, so you can play and raise more of yours.',
    points: [
      'Count the players who act after you, because that matters more than the name of your seat.',
      'With 4 players, UTG has 3 players behind it, just like the CO when there are 6.',
      'You pay the blinds more often. With 4 players they cost you 3 chips in every 4 hands.',
      'When only 2 players are left (heads-up), the BTN pays the SB. It acts first before the flop and last after it.',
    ],
    example: { hole: ['Kh', '9h'], hand: { pos: 'UTG', seats: 4, acts: [[]] }, text: 'You would fold this hand from UTG with 6 players. With 4 you can raise it, because there are two players fewer who could beat you.' },
    spots: [
      { kind: 'hand', ask: 'Only 4 players are at the table, and you are first to act. What do you do?', seats: 4, pos: 'UTG', hole: ['Ad', '9c'], acts: [[]], options: [
        { do: 'folds', g: 'blue', why: 'You would be right to fold this with 6 players, but with 4 it is too good.' },
        { do: 'raises to 6', g: 'green', why: 'Three players are left, just as when you raise from the CO at a full table, and A-9 is ahead of most hands they hold.' },
        { do: 'calls', g: 'blue', why: 'You cannot win the blinds with a limp, and at a small table the first raise often does.' },
      ] },
      { kind: 'hand', ask: '4 players are at the table, and the BTN raises. What do you do?', seats: 4, pos: 'BB', hole: ['Qh', 'Tc'], acts: [['UTG folds', 'BTN raises to 6', 'SB folds']], options: [
        { do: 'calls', g: 'green', why: 'You pay 4 into a pot that becomes 13, so you need to win 31% of the time. The BTN raises many hands here, and yours can make a good pair or a straight.' },
        { do: 'folds', g: 'blue', why: 'At a small table you are in the BB often, and you lose 2 chips each time you fold there. This hand is good enough to defend them.' },
      ] },
      { kind: 'choice', ask: 'Two players are left at the table. Who acts first on the flop?', seats: ['BB'], options: [
        { label: 'The BTN', why: 'The BTN acts first only before the flop. After the flop it acts last, as it does at a full table.' },
        { label: 'The BB', right: true, why: 'The BTN acts last after the flop, which makes it the better seat with two players as well.' },
      ] },
    ],
    tryIt: 'When a player leaves the table, start to play a few more hands than before.',
  },
  {
    id: 'straddle', part: 'Table and rules', title: 'When a player straddles', idea: 'A straddle makes the whole hand twice as expensive, so your chips are worth only half as many bets.',
    points: [
      'To straddle is to raise blind, before you have seen your cards. When the BB is 2, the usual straddle is 4.',
      'It now costs you 4 to call. If you raise first, make it 3 times the straddle, which is 12.',
      'The player who straddles has not looked yet, so they can have any two cards, but they do get to act again later.',
      'Play fewer weak hands, because a mistake costs you twice as much.',
    ],
    example: { hole: ['As', 'Tc'], hand: { pos: 'BTN', acts: [['UTG straddles to 4', 'HJ folds', 'CO folds']] }, text: 'Raise to 12. You are ahead of most random hands, and there are already 7 chips in the pot.' },
    spots: [
      { kind: 'choice', ask: 'UTG straddles to 4. You are next and have no chips in. What does a call cost?', sum: [['The straddle', 4], ['Your call', 4]], options: [
        { label: '2 chips', why: 'The BB is 2, but the straddle is a raise on top of it.' },
        { label: '4 chips', right: true, why: 'You have to match the straddle now, so the flop costs you twice as much as in a normal hand.' },
        { label: '6 chips', why: 'You match the highest bet, and the BB is already part of that.' },
      ] },
      { kind: 'choice', ask: 'UTG straddles to 4 and you have A-K. What is a good first raise?', sum: [['The straddle', 4], ['Your raise', 12]], options: [
        { label: 'Raise to 6', why: 'Your usual 6 is only 2 more than the straddle, so everybody gets a good price to call.' },
        { label: 'Raise to 12', right: true, why: 'You use the same rule as with the BB and make it 3 times the straddle.' },
        { label: 'Call 4', why: 'If you only call, you let the other players in, and the straddler can check for free.' },
      ] },
      { kind: 'choice', ask: 'You have 100 chips. With a BB of 2, that is 50 BB. How many straddles of 4 is it?', options: [
        { label: '50', why: 'You have the same number of chips, but each hand costs more now.' },
        { label: '25', right: true, why: '100 / 4 = 25. You are playing with a shorter stack now, so big pairs and high cards are worth more.' },
        { label: '100', why: 'That is your stack in chips. You still have to divide it by the straddle, 100 / 4.' },
      ] },
    ],
    tryIt: 'When a player straddles, work out the new raise size, which is 3 times the straddle.',
  },
  {
    id: 'bounty', part: 'Table and rules', title: 'The 7-2 bounty', idea: '7-2 is the worst hand in poker, but when the bounty is on, you are paid extra for winning with it.',
    points: [
      'Each of the other players who were dealt in pays you the bounty. With 6 players and 10 chips each, that is 50 chips.',
      'Under the Winning rule you have to win chips from the pot with 7-2, so you play it as a bluff.',
      'Under the Revealed rule you are paid when you show it, even if you lose, so try to reach the showdown for a low price.',
      'When the bounty is on, a sudden raise from somebody else can also be 7-2, so call a little more often.',
      'If your game has no bounty, fold 7-2 from every seat.',
    ],
    example: { hole: ['7h', '2c'], text: 'Check the rule before the first hand, because the host sets for each game when it pays, which suits count and how many chips it is.' },
    spots: [
      { kind: 'hand', ask: 'The bounty is on: 10 chips from each player when 7-2 wins the pot. All players before you fold. What do you do?', pos: 'CO', hole: ['7h', '2c'], bounty: { win: 'won', suited: false, amount: 10 }, acts: [['UTG folds', 'HJ folds']], options: [
        { do: 'raises to 6', g: 'green', why: 'You risk 6 chips to win 3 from the blinds and 50 from the bounty, and you need only three players to fold.' },
        { do: 'folds', g: 'blue', why: 'You lose nothing, but you also give up a chance at 50 chips when only three players are left.' },
      ] },
      { kind: 'hand', ask: 'The same hand in a game with no bounty. What do you do?', pos: 'CO', hole: ['7h', '2c'], acts: [['UTG folds', 'HJ folds']], options: [
        { do: 'raises to 6', g: 'red', why: 'Without the prize, 7-2 is the worst hand you can start with.' },
        { do: 'calls', g: 'blue', why: 'You have two low cards of two suits that are far apart, so most flops give you nothing.' },
        { do: 'folds', g: 'green', why: 'They are too far apart for a straight and of two suits, and a pair of 7s seldom wins.' },
      ] },
    ],
    tryIt: 'Ask the host about the bounty rule before the first hand.',
  },
];
