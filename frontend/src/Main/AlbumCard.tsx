import clsx from 'clsx';
import { Ban, CircleCheck, Check, CopyCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import type { AlbumAggregate } from '../../../shared/internal/albumAggregate';
import { useApp } from '../AppContext';
import { useData } from '../DataContext';
import noAlbumArt from '../images/no-album-art.svg';

const albumStageIcon = (stage: string) => {
  let Icon;
  switch (stage) {
    case 'withMbMatch':
      Icon = <Check className="album-card__stage-icon" />;
      break;
    case 'withoutMbMatch':
      Icon = <CopyCheck className="album-card__stage-icon" />;
      break;
    case 'withRoonTracks':
      Icon = <Ban className="album-card__stage-icon" />;
      break;
    default:
      throw new Error(`Error: Unexpected albumAggregate stage: ${stage}`);
  }

  return Icon;
};

const albumArt = (
  coreUrl: string | null,
  albumAggregate: Extract<
    AlbumAggregate,
    { stage: 'withRoonTracks' | 'withMbMatch' | 'withoutMbMatch' }
  >,
  isSelected: boolean,
) => {
  const imageSrc = albumAggregate.roonAlbum.imageKey
    ? `${coreUrl}/api/image/${albumAggregate.roonAlbum.imageKey}?scale=fit&width=150&height=150`
    : noAlbumArt;

  return (
    <div className="album-card--image-wrapper">
      <div className={clsx({ 'album-card--image-selected': isSelected })}>
        <img
          src={imageSrc}
          alt={albumAggregate.roonAlbum.roonAlbumName}
          className={'album-card__image'}
        />

        {isSelected && (
          <CircleCheck className="album-card--image-selected-check" />
        )}
      </div>
    </div>
  );
};

type AlbumTagsProps = {
  albumId: string;
};

function AlbumTags({ albumId }: AlbumTagsProps) {
  const { albumTags, tags } = useData();

  const albumHasTag = (albumId: string, tagId: string) => {
    if (!albumTags[albumId]) {
      return false;
    }

    return albumTags[albumId].includes(tagId);
  };

  return (
    <div>
      {tags
        .filter((tag) => albumHasTag(albumId, tag.tagId))
        .map((tag) => (
          <span key={tag.tagId}>{tag.name} </span>
        ))}
    </div>
  );
}

type AlbumDataProps = {
  stage: string;
  roonAlbumName: string;
  roonAlbumArtistName: string;
};

function AlbumData({
  stage,
  roonAlbumName,
  roonAlbumArtistName,
}: AlbumDataProps) {
  const Icon = albumStageIcon(stage);

  return (
    <>
      <div className="album-card__album-name">
        {Icon}
        &nbsp;
        <b>{roonAlbumName}</b>
      </div>
      <div className="album-card__artist-name">{roonAlbumArtistName}</div>
    </>
  );
}

type AlbumAggregateWithRoonTracksProps = {
  albumAggregate: Extract<AlbumAggregate, { stage: 'withRoonTracks' }>;
  handlePointerDown: (
    e: React.PointerEvent<HTMLDivElement>,
    albumaggregate: AlbumAggregate,
  ) => void;
  handlePointerUp: () => void;
  handleSelection: (
    albumAggregate: Extract<
      AlbumAggregate,
      { stage: 'withRoonTracks' | 'withMbMatch' | 'withoutMbMatch' }
    >,
  ) => void;
  isSelected: boolean;
  longPressFiredRef: React.RefObject<boolean>;
  selectionMode: boolean;
};

function AlbumAggregateWithRoonTracks({
  albumAggregate,
  handlePointerDown,
  handlePointerUp,
  handleSelection,
  isSelected,
  longPressFiredRef,
  selectionMode,
}: AlbumAggregateWithRoonTracksProps) {
  const { coreUrl } = useApp();
  const navigate = useNavigate();

  const handleClick = () => {
    if (longPressFiredRef.current) {
      longPressFiredRef.current = false;
      return;
    }

    if (selectionMode) {
      handleSelection(albumAggregate);
      return;
    }

    navigate(`/albums/${albumAggregate.id}`);
  };

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div
      className="album-card"
      onPointerDown={(e) => handlePointerDown(e, albumAggregate)}
      onPointerUp={() => handlePointerUp()}
      onClick={handleClick}
    >
      {albumArt(coreUrl, albumAggregate, isSelected)}
      <AlbumData
        stage={albumAggregate.stage}
        roonAlbumName={albumAggregate.roonAlbum.roonAlbumName}
        roonAlbumArtistName={albumAggregate.roonAlbum.roonAlbumArtistName}
      />
      <AlbumTags albumId={albumAggregate.id} />
    </div>
  );
}

type AlbumAggregateWithMbMatchProps = {
  albumAggregate: Extract<AlbumAggregate, { stage: 'withMbMatch' }>;
  handlePointerDown: (
    e: React.PointerEvent<HTMLDivElement>,
    albumaggregate: AlbumAggregate,
  ) => void;
  handlePointerUp: () => void;
  handleSelection: (
    albumAggregate: Extract<
      AlbumAggregate,
      { stage: 'withRoonTracks' | 'withMbMatch' | 'withoutMbMatch' }
    >,
  ) => void;
  isSelected: boolean;
  longPressFiredRef: React.RefObject<boolean>;
  selectionMode: boolean;
};

function AlbumAggregateWithMbMatch({
  albumAggregate,
  handlePointerDown,
  handlePointerUp,
  handleSelection,
  isSelected,
  longPressFiredRef,
  selectionMode,
}: AlbumAggregateWithMbMatchProps) {
  const { coreUrl } = useApp();
  const navigate = useNavigate();

  const handleClick = () => {
    if (longPressFiredRef.current) {
      longPressFiredRef.current = false;
      return;
    }

    if (selectionMode) {
      handleSelection(albumAggregate);
      return;
    }

    navigate(`/albums/${albumAggregate.id}`);
  };

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div
      className="album-card"
      onPointerDown={(e) => handlePointerDown(e, albumAggregate)}
      onPointerUp={() => handlePointerUp()}
      onClick={handleClick}
    >
      {albumArt(coreUrl, albumAggregate, isSelected)}
      <AlbumData
        stage={albumAggregate.stage}
        roonAlbumName={albumAggregate.roonAlbum.roonAlbumName}
        roonAlbumArtistName={albumAggregate.roonAlbum.roonAlbumArtistName}
      />
      <AlbumTags albumId={albumAggregate.id} />
    </div>
  );
}

type AlbumAggregateWithoutMbMatchProps = {
  albumAggregate: Extract<AlbumAggregate, { stage: 'withoutMbMatch' }>;
  handlePointerDown: (
    e: React.PointerEvent<HTMLDivElement>,
    albumaggregate: AlbumAggregate,
  ) => void;
  handlePointerUp: () => void;
  handleSelection: (
    albumAggregate: Extract<
      AlbumAggregate,
      { stage: 'withRoonTracks' | 'withMbMatch' | 'withoutMbMatch' }
    >,
  ) => void;
  isSelected: boolean;
  longPressFiredRef: React.RefObject<boolean>;
  selectionMode: boolean;
};

function AlbumAggregateWithoutMbMatch({
  albumAggregate,
  handlePointerDown,
  handlePointerUp,
  handleSelection,
  isSelected,
  longPressFiredRef,
  selectionMode,
}: AlbumAggregateWithoutMbMatchProps) {
  const { coreUrl } = useApp();
  const navigate = useNavigate();

  const handleClick = () => {
    if (longPressFiredRef.current) {
      longPressFiredRef.current = false;
      return;
    }

    if (selectionMode) {
      handleSelection(albumAggregate);
      return;
    }

    navigate(`/albums/${albumAggregate.id}`);
  };

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div
      className="album-card"
      onPointerDown={(e) => handlePointerDown(e, albumAggregate)}
      onPointerUp={() => handlePointerUp()}
      onClick={handleClick}
    >
      {albumArt(coreUrl, albumAggregate, isSelected)}
      <AlbumData
        stage={albumAggregate.stage}
        roonAlbumName={albumAggregate.roonAlbum.roonAlbumName}
        roonAlbumArtistName={albumAggregate.roonAlbum.roonAlbumArtistName}
      />
      <AlbumTags albumId={albumAggregate.id} />
    </div>
  );
}

type AlbumCardProps = {
  albumAggregate: AlbumAggregate;
  handlePointerDown: (
    e: React.PointerEvent<HTMLDivElement>,
    albumAggregate: AlbumAggregate,
  ) => void;
  handlePointerUp: () => void;
  handleSelection: (
    albumAggregate: Extract<
      AlbumAggregate,
      { stage: 'withRoonTracks' | 'withMbMatch' | 'withoutMbMatch' }
    >,
  ) => void;
  isSelected: boolean;
  longPressFiredRef: React.RefObject<boolean>;
  selectionMode: boolean;
};

function AlbumCard({
  albumAggregate,
  handlePointerDown,
  handlePointerUp,
  handleSelection,
  isSelected,
  longPressFiredRef,
  selectionMode,
}: AlbumCardProps) {
  switch (albumAggregate.stage) {
    case 'empty':
      throw new Error(
        `Error: Unexpected albumAggregate stage: ${albumAggregate.stage}`,
      );

    case 'withRoonAlbum':
      throw new Error(
        `Error: Unexpected albumAggregate stage: ${albumAggregate.stage}`,
      );

    case 'withRoonTracks':
      return (
        <AlbumAggregateWithRoonTracks
          albumAggregate={albumAggregate}
          handlePointerDown={handlePointerDown}
          handlePointerUp={handlePointerUp}
          handleSelection={handleSelection}
          isSelected={isSelected}
          longPressFiredRef={longPressFiredRef}
          selectionMode={selectionMode}
        />
      );

    case 'withMbMatch':
      return (
        <AlbumAggregateWithMbMatch
          albumAggregate={albumAggregate}
          handlePointerDown={handlePointerDown}
          handlePointerUp={handlePointerUp}
          handleSelection={handleSelection}
          isSelected={isSelected}
          longPressFiredRef={longPressFiredRef}
          selectionMode={selectionMode}
        />
      );

    case 'withoutMbMatch':
      return (
        <AlbumAggregateWithoutMbMatch
          albumAggregate={albumAggregate}
          handlePointerDown={handlePointerDown}
          handlePointerUp={handlePointerUp}
          handleSelection={handleSelection}
          isSelected={isSelected}
          longPressFiredRef={longPressFiredRef}
          selectionMode={selectionMode}
        />
      );
  }
}

export default AlbumCard;
