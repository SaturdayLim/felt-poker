import { FeltMark, Icon } from '../components/ui';

/** The first view when Nightcap opens: host a game on this phone, or join one as a player (the camera scanner).
    The two choices skip the app press handler (data-press="none"): they only dim on press, so they do not move. */
export default function Start({ onHost, onPlayer, onSchool }: { onHost: () => void; onPlayer: () => void; onSchool: () => void }) {
  return (
    <div className="felt-page felt-start-view">
      <div className="felt-start-mark"><FeltMark height={64} full /><span className="sat-wordmark">Nightcap</span></div>
      <div className="felt-start-choices">
        <button type="button" className="felt-start-choice sat-glass-2" data-press="none" onClick={onHost}>
          <Icon name="chip" size={32} />
          <b>Host</b>
          <span>Run the game and log hands on this phone.</span>
          <Icon name="chevron" size={20} />
        </button>
        <button type="button" className="felt-start-choice sat-glass-2" data-press="none" onClick={onPlayer}>
          <Icon name="scan" size={32} />
          <b>Player</b>
          <span>Scan the QR code to follow the action and log your hands.</span>
          <Icon name="chevron" size={20} />
        </button>
      </div>
      {/* the static copy in app/index.html has the same line, so the mark does not jump at the hand-over */}
      <button type="button" className="felt-start-learn sat-chip" data-press="none" onClick={onSchool}><Icon name="school" size={20} />New to poker? Go to School</button>
    </div>
  );
}
