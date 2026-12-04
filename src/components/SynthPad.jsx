import { useEffect, useRef, useState } from 'react';
import { Square } from 'lucide-react';
import { PRESETS, useSynth } from '../hooks/useSynth.js';
import { blackKeys, chords, keyLetters, midiToFreq, whiteKeys } from '../data/synth.js';

const noteByLetter = Object.fromEntries(Object.entries(keyLetters).map(([note, letter]) => [letter, Number(note)]));

export default function SynthPad() {
  const synth = useSynth();
  const panelRef = useRef(null);
  const canvasRef = useRef(null);
  const [preset, setPreset] = useState('pad');
  const [cutoff, setCutoff] = useState(2200);
  const [release, setRelease] = useState(1.1);
  const [volume, setVolume] = useState(0.7);
  const [octave, setOctave] = useState(0);
  const [active, setActive] = useState(() => new Set());

  useEffect(() => {
    const canvas = canvasRef.current;
    const g = canvas.getContext('2d');
    const analyserRef = synth.analyserRef;
    let frame = 0;
    let data = null;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const analyser = analyserRef.current;
      g.clearRect(0, 0, w, h);
      g.lineWidth = 2;
      g.strokeStyle = '#27e3ff';
      g.beginPath();
      if (analyser) {
        if (!data) data = new Uint8Array(analyser.fftSize);
        analyser.getByteTimeDomainData(data);
        for (let i = 0; i < data.length; i += 1) {
          const x = (i / (data.length - 1)) * w;
          const y = (data[i] / 255) * h;
          if (i === 0) g.moveTo(x, y);
          else g.lineTo(x, y);
        }
      } else {
        g.moveTo(0, h / 2);
        g.lineTo(w, h / 2);
      }
      g.stroke();
      frame = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(frame);
  }, []);

  const press = (id, notes) => {
    const shift = octave * 12;
    synth.noteOn(id, notes.map((note) => midiToFreq(note + shift)));
    setActive((prev) => new Set(prev).add(id));
  };

  const liftKey = (id) => {
    synth.noteOff(id);
    setActive((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const stopAll = () => {
    synth.stopAll();
    setActive(new Set());
  };

  const resolveKey = (key) => {
    const lower = key.toLowerCase();
    if (noteByLetter[lower] !== undefined) {
      const note = noteByLetter[lower];
      return { id: `n${note}`, notes: [note] };
    }
    const index = Number(lower) - 1;
    if (Number.isInteger(index) && index >= 0 && index < chords.length) {
      return { id: `c${index}`, notes: chords[index].notes };
    }
    return null;
  };

  const onKeyDown = (event) => {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = resolveKey(event.key);
    if (!target) return;
    event.preventDefault();
    press(target.id, target.notes);
  };

  const onKeyUp = (event) => {
    const target = resolveKey(event.key);
    if (target) liftKey(target.id);
  };

  const onBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) stopAll();
  };

  const changePreset = (key) => {
    setPreset(key);
    synth.setParam('preset', key);
  };

  const pointerProps = (id, notes) => ({
    onPointerDown: (event) => {
      event.currentTarget.setPointerCapture(event.pointerId);
      panelRef.current.focus({ preventScroll: true });
      press(id, notes);
    },
    onPointerUp: () => liftKey(id),
    onPointerCancel: () => liftKey(id),
    onContextMenu: (event) => event.preventDefault()
  });

  return (
    <div
      id="laboratorio"
      className="synth"
      ref={panelRef}
      tabIndex={0}
      role="group"
      aria-label="Sintetizador interativo. Use as teclas A a K para tocar notas e 1 a 8 para tocar acordes."
      onKeyDown={onKeyDown}
      onKeyUp={onKeyUp}
      onBlur={onBlur}
    >
      <div className="synth-controls">
        <div className="control">
          <span className="control-label">Timbre</span>
          <div className="segmented">
            {Object.entries(PRESETS).map(([key, value]) => (
              <button key={key} type="button" className="seg-btn" aria-pressed={preset === key} onClick={() => changePreset(key)}>
                {value.label}
              </button>
            ))}
          </div>
        </div>
        <label className="control">
          <span className="control-label">Filtro: {cutoff} Hz</span>
          <input
            type="range"
            min="300"
            max="8000"
            step="50"
            value={cutoff}
            onChange={(e) => {
              setCutoff(Number(e.target.value));
              synth.setParam('cutoff', Number(e.target.value));
            }}
          />
        </label>
        <label className="control">
          <span className="control-label">Release: {release.toFixed(1)} s</span>
          <input
            type="range"
            min="0.1"
            max="3"
            step="0.1"
            value={release}
            onChange={(e) => {
              setRelease(Number(e.target.value));
              synth.setParam('release', Number(e.target.value));
            }}
          />
        </label>
        <label className="control">
          <span className="control-label">Volume: {Math.round(volume * 100)}%</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => {
              setVolume(Number(e.target.value));
              synth.setParam('volume', Number(e.target.value));
            }}
          />
        </label>
      </div>

      <canvas ref={canvasRef} className="scope" width="800" height="120" aria-hidden="true" />

      <div className="pads">
        {chords.map((chord, index) => {
          const id = `c${index}`;
          return (
            <button
              key={id}
              type="button"
              className={active.has(id) ? 'pad is-on' : 'pad'}
              title={`Atalho: tecla ${index + 1}`}
              {...pointerProps(id, chord.notes)}
            >
              <strong>{chord.name}</strong>
              <span>{chord.role}</span>
            </button>
          );
        })}
      </div>

      <div className="keys" aria-label="Teclado de uma oitava">
        {whiteKeys.map((note) => {
          const id = `n${note}`;
          return (
            <button
              key={id}
              type="button"
              tabIndex={-1}
              aria-label={`Tecla ${keyLetters[note]}`}
              className={active.has(id) ? 'key-white is-on' : 'key-white'}
              {...pointerProps(id, [note])}
            >
              {keyLetters[note]}
            </button>
          );
        })}
        {blackKeys.map(({ note, slot }) => {
          const id = `n${note}`;
          return (
            <button
              key={id}
              type="button"
              tabIndex={-1}
              aria-label={`Tecla ${keyLetters[note]}`}
              className={active.has(id) ? 'key-black is-on' : 'key-black'}
              style={{ left: `calc(${(slot / 8) * 100}% - 2.75%)` }}
              {...pointerProps(id, [note])}
            >
              {keyLetters[note]}
            </button>
          );
        })}
      </div>

      <div className="synth-foot">
        <p>Clique no painel e use as teclas A a K para notas e 1 a 8 para acordes.</p>
        <div className="synth-actions">
          <button type="button" className="btn btn-small" disabled={octave <= -1} onClick={() => setOctave((v) => v - 1)}>Oitava abaixo</button>
          <span className="octave">Oitava {octave > 0 ? `+${octave}` : octave}</span>
          <button type="button" className="btn btn-small" disabled={octave >= 1} onClick={() => setOctave((v) => v + 1)}>Oitava acima</button>
          <button type="button" className="btn btn-small" onClick={stopAll}>
            <Square size={14} aria-hidden="true" />
            Parar tudo
          </button>
        </div>
      </div>
    </div>
  );
}
