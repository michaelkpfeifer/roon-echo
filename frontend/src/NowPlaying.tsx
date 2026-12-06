import Controls from './NowPlaying/Controls';
import Cover from './NowPlaying/Cover';
import Volume from './NowPlaying/Volume';

function NowPlaying() {
  return (
    <div className="now-playing">
      <div className="now-playing--cover">
        <Cover />
      </div>
      <div className="now-playing--controls">
        <Controls />
      </div>
      <div className="now-playing--zones">
        <span>
          <Volume />
        </span>
      </div>
    </div>
  );
}

export default NowPlaying;
