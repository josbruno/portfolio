import { Disc3, Mail } from 'lucide-react';
import { arrangement, profile } from '../data/content.js';

const bars = [1, 2, 3, 4, 5, 6, 7, 8];

function Arrangement() {
  return (
    <div className="arr" aria-hidden="true">
      <div className="arr-transport">
        <span><strong>92</strong> BPM</span>
        <span>Ré menor</span>
        <span>4/4</span>
      </div>
      <div className="arr-body">
        <div className="arr-ruler">
          <span />
          <div>
            {bars.map((bar) => (
              <span key={bar}>{bar}</span>
            ))}
          </div>
        </div>
        {arrangement.map((track) => (
          <div className="arr-row" key={track.name}>
            <span className="arr-name">{track.name}</span>
            <div className="arr-lane">
              {track.clips.map(([start, length]) => (
                <i
                  key={start}
                  className={`clip ${track.tone}`}
                  style={{ left: `${(start / 8) * 100}%`, width: `${(length / 8) * 100}%` }}
                />
              ))}
            </div>
          </div>
        ))}
        <div className="playhead-track">
          <div className="playhead" />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1>{profile.name}</h1>
          <p className="hero-role">{profile.title}</p>
          <p className="hero-bio">{profile.bio}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projetos">
              <Disc3 size={18} aria-hidden="true" />
              Explorar projetos
            </a>
            <a className="btn" href="#contato">
              <Mail size={18} aria-hidden="true" />
              Entrar em contato
            </a>
          </div>
        </div>
        <Arrangement />
      </div>
    </section>
  );
}
