/* The lessons of plan.ts, in order. */
import type { Lesson } from '../lessons';
import type { More } from '../more';
import * as limped from './limped';
import * as freelook from './freelook';
import * as crowdsize from './crowdsize';
import * as toppair from './toppair';
import * as sandwich from './sandwich';
import * as shorthanded from './shorthanded';
import * as headsup from './headsup';
import * as everycall from './everycall';

export const DEEP_ADVANCED: Lesson[] = [limped, freelook, crowdsize, toppair, sandwich, shorthanded, headsup, everycall].map((x) => x.LESSON);
export const DEEP_PEOPLE: Lesson[] = [];
export const DEEP_MORE: Record<string, More[]> = Object.fromEntries(Object.entries({ limped, freelook, crowdsize, toppair, sandwich, shorthanded, headsup, everycall }).map(([id, x]) => [id, x.MORE]));
