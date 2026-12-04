import { useCallback, useEffect, useRef } from 'react';

export const PRESETS = {
  pad: {
    label: 'Pad analógico',
    layers: [
      { type: 'sawtooth', mult: 1, detune: -9 },
      { type: 'sawtooth', mult: 1, detune: 9 },
      { type: 'triangle', mult: 0.5, detune: 0 }
    ],
    attack: 0.35, decay: 0, sustain: 1, sweep: 1, peak: 0.5
  },
  pluck: {
    label: 'Pluck elétrico',
    layers: [
      { type: 'square', mult: 1, detune: -5 },
      { type: 'triangle', mult: 2, detune: 5 }
    ],
    attack: 0.005, decay: 0.9, sustain: 0.05, sweep: 4, peak: 0.5
  },
  lead: {
    label: 'Lead sombrio',
    layers: [
      { type: 'sawtooth', mult: 1, detune: -14 },
      { type: 'square', mult: 1, detune: 14 },
      { type: 'sine', mult: 0.5, detune: 0 }
    ],
    attack: 0.04, decay: 0.5, sustain: 0.6, sweep: 2.5, peak: 0.5
  },
  sub: {
    label: 'Sub baixo',
    layers: [
      { type: 'sine', mult: 0.5, detune: 0 },
      { type: 'sawtooth', mult: 0.5, detune: 4 }
    ],
    attack: 0.01, decay: 0.3, sustain: 0.8, sweep: 1.5, peak: 0.6
  }
};

export function useSynth() {
  const ctxRef = useRef(null);
  const masterRef = useRef(null);
  const analyserRef = useRef(null);
  const voices = useRef(new Map());
  const params = useRef({ preset: 'pad', cutoff: 2200, release: 1.1, volume: 0.7 });

  const ensure = useCallback(() => {
    if (!ctxRef.current) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Ctx();
      const master = ctx.createGain();
      const compressor = ctx.createDynamicsCompressor();
      const analyser = ctx.createAnalyser();
      master.gain.value = params.current.volume;
      analyser.fftSize = 1024;
      master.connect(compressor);
      compressor.connect(analyser);
      analyser.connect(ctx.destination);
      ctxRef.current = ctx;
      masterRef.current = master;
      analyserRef.current = analyser;
    }
    if (ctxRef.current.state === 'suspended') ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  const noteOff = useCallback((id) => {
    const voice = voices.current.get(id);
    if (!voice) return;
    voices.current.delete(id);
    const now = ctxRef.current.currentTime;
    const release = Math.max(params.current.release, 0.05);
    voice.env.gain.cancelScheduledValues(now);
    voice.env.gain.setValueAtTime(Math.max(voice.env.gain.value, 0.0001), now);
    voice.env.gain.exponentialRampToValueAtTime(0.0001, now + release);
    voice.oscs.forEach((osc) => osc.stop(now + release + 0.05));
    voice.oscs[0].onended = () => {
      voice.filter.disconnect();
      voice.env.disconnect();
    };
  }, []);

  const noteOn = useCallback((id, freqs) => {
    const ctx = ensure();
    if (voices.current.has(id)) noteOff(id);
    const preset = PRESETS[params.current.preset];
    const now = ctx.currentTime;
    const count = Math.max(freqs.length * preset.layers.length, 1);
    const peak = preset.peak / Math.sqrt(count);
    const base = params.current.cutoff;
    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const oscs = [];

    filter.type = 'lowpass';
    filter.Q.value = 2;
    filter.frequency.setValueAtTime(Math.min(base * preset.sweep, 18000), now);
    if (preset.sweep > 1) filter.frequency.exponentialRampToValueAtTime(base, now + 0.5);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(peak, now + preset.attack);
    if (preset.decay > 0) {
      env.gain.exponentialRampToValueAtTime(
        Math.max(peak * preset.sustain, 0.0001),
        now + preset.attack + preset.decay
      );
    }

    freqs.forEach((freq) => {
      preset.layers.forEach((layer) => {
        const osc = ctx.createOscillator();
        osc.type = layer.type;
        osc.frequency.value = freq * layer.mult;
        osc.detune.value = layer.detune;
        osc.connect(filter);
        osc.start(now);
        oscs.push(osc);
      });
    });

    filter.connect(env);
    env.connect(masterRef.current);
    voices.current.set(id, { env, filter, oscs });
  }, [ensure, noteOff]);

  const stopAll = useCallback(() => {
    Array.from(voices.current.keys()).forEach(noteOff);
  }, [noteOff]);

  const setParam = useCallback((name, value) => {
    params.current[name] = value;
    const ctx = ctxRef.current;
    if (!ctx) return;
    const now = ctx.currentTime;
    if (name === 'volume') masterRef.current.gain.setTargetAtTime(value, now, 0.02);
    if (name === 'cutoff') {
      voices.current.forEach((voice) => voice.filter.frequency.setTargetAtTime(value, now, 0.03));
    }
  }, []);

  useEffect(() => () => {
    voices.current.clear();
    if (ctxRef.current) {
      ctxRef.current.close();
      ctxRef.current = null;
      masterRef.current = null;
      analyserRef.current = null;
    }
  }, []);

  return { noteOn, noteOff, stopAll, setParam, analyserRef };
}
