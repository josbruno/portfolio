import { useState } from 'react';
import { Gauge, Layers, Music2 } from 'lucide-react';
import CoverArt from './CoverArt.jsx';
import { genres, tracks } from '../data/content.js';

export default function Gallery() {
  const [filter, setFilter] = useState('Todos');
  const visible = filter === 'Todos' ? tracks : tracks.filter((track) => track.genre === filter);

  return (
    <div id="galeria" className="block">
      <div className="block-head">
        <h3>Galeria de referências e instrumentais</h3>
        <p>Estudos e referências de arranjo por gênero. Meus beats autorais ainda são inéditos, por isso cada capa é uma arte vetorial criada para o catálogo.</p>
      </div>
      <div className="filters" role="group" aria-label="Filtrar por gênero">
        {genres.map((genre) => (
          <button
            key={genre}
            type="button"
            className="seg-btn"
            aria-pressed={filter === genre}
            onClick={() => setFilter(genre)}
          >
            {genre}
          </button>
        ))}
      </div>
      <ul className="gallery-grid">
        {visible.map((track) => (
          <li className="track" key={track.id}>
            <div className="thumb">
              <CoverArt genre={track.genre} seed={track.seed} title={track.title} />
              <span className="duration">{track.duration}</span>
            </div>
            <div className="track-body">
              <h4>{track.title}</h4>
              <p className="track-genre">{track.genre}</p>
              <ul className="meta">
                <li><Gauge size={15} aria-hidden="true" />{track.bpm} BPM</li>
                <li><Music2 size={15} aria-hidden="true" />{track.scale}</li>
                <li className="meta-wide"><Layers size={15} aria-hidden="true" />{track.instruments}</li>
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
