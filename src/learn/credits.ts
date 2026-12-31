/* The people behind the advice (owner, 31 Dec 2026). A lesson is here only when somebody opened the page, saw the name on it and
   found the idea in its text. No name on the page: leave `name` out, and the company stands alone. A lesson with no checked
   source stays out of this list, and then it has no Learn more row. `idea` and `checked` are for our records, never on screen. */
export type Credit = { name?: string; company: string; title: string; url: string; idea: string; checked: string };

export const CREDITS: Record<string, Credit[]> = {
  limpers: [
    { name: 'Carlos Welch', company: 'PokerNews', title: 'Small Stakes Poker Plays, Part 1: Isolating Limp-Callers', url: 'https://www.pokernews.com/strategy/small-stakes-poker-plays-part-1-isolating-limp-callers-31786.htm', idea: 'Raise a weak player who limps, to play the pot against them alone.', checked: '2026-12-31' },
  ],
  unblock: [
    { name: 'Dan B.', company: 'Upswing Poker', title: 'What is Unblocking in Poker & Why Does it Matter?', url: 'https://upswingpoker.com/unblockers/', idea: 'Bluff with cards that leave the hands that fold in the other range.', checked: '2026-12-31' },
  ],
};
