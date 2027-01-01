/* The second course of School (owner, 30 Dec 2026): 45 lessons about how the right play changes with the players, the pot,
   the seat, the board and the stacks. One file per lesson in this folder. This list sets the order and the headings. */
export const DEEP: { topic: 'advanced' | 'people'; part: string; ids: string[]; /** The version that added it, when it is not 1.32.0. */ since?: string }[] = [
  { topic: 'advanced', part: 'Your table', ids: ['limped', 'freelook', 'crowdsize', 'toppair', 'sandwich', 'shorthanded', 'headsup', 'everycall'] },
  { topic: 'advanced', part: 'Your hand and the board', ids: ['sets', 'overpairs', 'weakpairs', 'flushdraws', 'straightdraws', 'pairedboards', 'onesuit', 'fourup'] },
  { topic: 'advanced', part: 'Each kind of pot', ids: ['raiserlast', 'raiserfirst', 'bbplan', 'threebetraiser', 'threebetcaller', 'blindwar'] },
  { topic: 'advanced', part: 'Turn and river', ids: ['secondbet', 'delayed', 'probe', 'lead', 'riveroptions'] },
  { topic: 'advanced', part: 'Stack sizes', ids: ['deep', 'setprice', 'secondbest', 'fourbet', 'tenbb', 'uneven', 'runtwice'] },
  { topic: 'advanced', part: 'Balance', ids: ['equity', 'rangeadv', 'bluffratio', 'mixed', 'exploit', 'solver'] },
  { topic: 'advanced', part: 'Tournaments', since: '1.36.0', ids: ['levels', 'antes', 'shovechart', 'callshove', 'icm', 'bubble', 'finaltable', 'winheadsup'] },
  { topic: 'people', part: 'Know your players', ids: ['stationplan', 'nitplan', 'maniacplan', 'image', 'regulars'] },
];
export const deepIds = (topic: string) => DEEP.filter((d) => d.topic === topic).flatMap((d) => d.ids);
