import { useStore } from '../store';
import { toast } from '../components/ui';
import { fileDate } from '../lib/format';
import { shareFiles, textFile } from './share';

/** Saves every game, player and group to one JSON file (Settings, Data and Settle Up). The file also holds the player codes and
    the hidden cards, so it is for the host and never for the group chat. */
export async function saveBackup(): Promise<void> {
  const f = textFile(JSON.stringify(useStore.getState().exportBackup()), `nightcap-backup-${fileDate()}.json`, 'application/json');
  const r = await shareFiles([f], 'Nightcap backup');
  if (r === 'downloaded') toast('Backup exported to Downloads');
  else if (r === 'shared') toast('Backup shared');
}
