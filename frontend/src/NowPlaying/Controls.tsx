import { Pause, Play } from 'lucide-react';

import { useApp } from '../AppContext';
import { usePlayback } from '../PlaybackContext';
import { socket } from '../socket';
import {
  findSelectedZone,
  formatAsHoursMinutesSecondsWithOptionalHours,
} from '../utils';

function Controls() {
  const { config } = useApp();
  const { zones } = usePlayback();

  const selectedZone = findSelectedZone(zones, config.selectedZoneId);

  if (selectedZone === null) {
    return null;
  }

  if (selectedZone.nowPlaying === null) {
    return null;
  }

  const controls = (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
      key={selectedZone.zoneId}
    >
      <span style={{ flex: 3 }}>{selectedZone.displayName}</span>
      <span style={{ flex: 1 }}>
        {formatAsHoursMinutesSecondsWithOptionalHours(
          selectedZone.nowPlaying.seekPosition,
        )}
      </span>
      <span style={{ flex: 1 }}>
        <button
          type="button"
          onClick={() => {
            socket.emit('pause', { zoneId: selectedZone.zoneId });
          }}
          disabled={selectedZone.state === 'paused'}
        >
          <Pause />
        </button>
      </span>
      <span style={{ flex: 1 }}>
        <button
          type="button"
          onClick={() => {
            socket.emit('play', { zoneId: selectedZone.zoneId });
          }}
          disabled={selectedZone.state === 'playing'}
        >
          <Play />
        </button>
      </span>
    </div>
  );

  return <div>{controls}</div>;
}

export default Controls;
