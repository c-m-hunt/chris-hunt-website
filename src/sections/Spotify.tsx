import { EmptyState } from '../components/EmptyState'
import { SectionHeader, Subhead } from '../components/SectionHeader'
import { Thumb } from '../components/Thumb'
import { spotify } from '../data/spotify'
import type { SpotifyTrack } from '../types/spotify'

function TrackText({ track }: { track: SpotifyTrack }) {
  return (
    <div className="row-text">
      <a href={track.url} target="_blank" rel="noreferrer">
        {track.name}
      </a>
      <span className="small">
        {track.artists.map((a, i) => (
          <span key={a.url}>
            {i > 0 ? ', ' : ''}
            <a href={a.url} target="_blank" rel="noreferrer">
              {a.name}
            </a>
          </span>
        ))}
        {track.album.releaseDate ? ` · ${track.album.releaseDate.slice(0, 4)}` : null}
      </span>
    </div>
  )
}

export function SpotifySection() {
  const { nowPlaying, topArtists, topTracks, generatedAt } = spotify
  const playing = nowPlaying?.track ?? null
  const isEmpty = !playing && topArtists.length === 0 && topTracks.length === 0

  return (
    <section className="section">
      <SectionHeader
        title="Music"
        subtitle={`${nowPlaying?.isPlaying ? 'Currently spinning' : 'Last spun'} · top of the rotation`}
        generatedAt={generatedAt}
      />
      {isEmpty ? <EmptyState message="Spotify data not yet available." /> : null}

      {playing ? (
        <div className="now-playing">
          <Thumb src={playing.album.imageUrl} />
          <div>
            <span className="small">{nowPlaying?.isPlaying ? 'Now playing' : 'Last spun'}</span>
            <TrackText track={playing} />
          </div>
        </div>
      ) : null}

      <div className="two-up">
        {topArtists.length > 0 ? (
          <div className="block">
            <Subhead title="Top artists" />
            <ol className="rows media-rows artists">
              {topArtists.map((a, i) => (
                <li key={a.id}>
                  <span className="rank">{i + 1}</span>
                  <Thumb src={a.imageUrl} />
                  <a href={a.url} target="_blank" rel="noreferrer">
                    {a.name}
                  </a>
                  <span className="small">{a.genres[0]}</span>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
        {topTracks.length > 0 ? (
          <div className="block">
            <Subhead title="Top tracks" />
            <ol className="rows media-rows">
              {topTracks.map((t, i) => (
                <li key={t.id}>
                  <span className="rank">{i + 1}</span>
                  <Thumb src={t.album.imageUrl} />
                  <TrackText track={t} />
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </div>
    </section>
  )
}
