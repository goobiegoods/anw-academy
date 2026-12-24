/**
 * The garden's sound, off until a visitor switches it on. Everything is made
 * in the browser with the Web Audio API (no sound files to download): wind in
 * the hedges, birds by day, crickets at night, bees in the meadow, drips in
 * the glasshouse, a cup now and then on the Café terrace, gravel underfoot as
 * you walk and a small bell when you open a plant. It follows the hour of the
 * day (<html data-tod>), the room you stand in and the season.
 */
export type GardenSound = {
  start(): Promise<boolean>;
  stop(): void;
  isOn(): boolean;
  step(): void;
  chime(): void;
  setPlace(room: string, season: string): void;
  setAway(away: boolean): void;
  dispose(): void;
};

type Ctx = AudioContext;

export function createSound(): GardenSound {
  let ctx: Ctx | null = null;
  let master: GainNode | null = null;
  let wind: GainNode | null = null;
  let bees: { osc: OscillatorNode; gain: GainNode; trem: OscillatorNode } | null = null;
  let noise: AudioBuffer | null = null;
  let timer = 0;
  let on = false;
  let room = "gate";
  let season = "summer";
  let away = false;
  let lastStep = 0;

  const tod = () => document.documentElement.dataset.tod || "day";
  const rnd = (a: number, b: number) => a + Math.random() * (b - a);

  function out(pan = 0): AudioNode {
    const c = ctx!;
    if (typeof c.createStereoPanner !== "function") return master!;
    const p = c.createStereoPanner();
    p.pan.value = Math.max(-1, Math.min(1, pan));
    p.connect(master!);
    return p;
  }

  function envelope(g: GainNode, at: number, peak: number, attack: number, decay: number) {
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(peak, at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
  }

  function chirp() {
    const c = ctx!, t0 = c.currentTime + 0.02, dest = out(rnd(-0.8, 0.8));
    const f0 = rnd(2400, 4200), notes = Math.floor(rnd(2, 6));
    for (let i = 0; i < notes; i++) {
      const o = c.createOscillator(), g = c.createGain(), t = t0 + i * rnd(0.08, 0.14);
      o.type = "sine";
      o.frequency.setValueAtTime(f0 * rnd(0.9, 1.05), t);
      o.frequency.exponentialRampToValueAtTime(f0 * rnd(1.15, 1.45), t + 0.04);
      o.frequency.exponentialRampToValueAtTime(f0 * rnd(0.8, 0.95), t + 0.08);
      envelope(g, t, 0.05, 0.01, 0.08);
      o.connect(g).connect(dest);
      o.start(t); o.stop(t + 0.12);
    }
  }

  function crickets() {
    const c = ctx!, t0 = c.currentTime + 0.02, dest = out(rnd(-0.9, 0.9));
    const f = rnd(4200, 4800);
    for (let i = 0; i < 3; i++) {
      const o = c.createOscillator(), g = c.createGain(), t = t0 + i * 0.045;
      o.frequency.value = f;
      envelope(g, t, 0.014, 0.004, 0.025);
      o.connect(g).connect(dest);
      o.start(t); o.stop(t + 0.04);
    }
  }

  function burst(freq: number, q: number, peak: number, dur: number, pan = 0) {
    const c = ctx!, t = c.currentTime + 0.005;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = noise;
    f.type = "bandpass"; f.frequency.value = freq; f.Q.value = q;
    envelope(g, t, peak, 0.005, dur);
    s.connect(f).connect(g).connect(out(pan));
    s.start(t, rnd(0, 1.5)); s.stop(t + dur + 0.05);
  }

  function bell(freqs: number[], peak: number, decay: number, pan = 0) {
    const c = ctx!, t = c.currentTime + 0.01, dest = out(pan);
    freqs.forEach((f, i) => {
      const o = c.createOscillator(), g = c.createGain();
      o.frequency.value = f;
      envelope(g, t, peak / (i + 1), 0.005, decay);
      o.connect(g).connect(dest);
      o.start(t); o.stop(t + decay + 0.1);
    });
  }

  function setBees(want: boolean) {
    const c = ctx!;
    if (want && !bees) {
      const osc = c.createOscillator(), lp = c.createBiquadFilter(), gain = c.createGain(), trem = c.createOscillator(), tg = c.createGain();
      osc.type = "sawtooth"; osc.frequency.value = 196;
      lp.type = "lowpass"; lp.frequency.value = 700;
      gain.gain.value = 0;
      trem.frequency.value = 23; tg.gain.value = 0.004;
      trem.connect(tg).connect(gain.gain);
      osc.connect(lp).connect(gain).connect(out(0.3));
      osc.start(); trem.start();
      gain.gain.setTargetAtTime(0.008, c.currentTime, 0.8);
      bees = { osc, gain, trem };
    } else if (!want && bees) {
      const b = bees;
      bees = null;
      b.gain.gain.setTargetAtTime(0, c.currentTime, 0.4);
      window.setTimeout(() => { try { b.osc.stop(); b.trem.stop(); } catch { /* already stopped */ } }, 1600);
    }
  }

  /* Four times a second: decide what the garden sounds like right now. */
  function tick() {
    if (!ctx || !on) return;
    const t = tod(), winter = season === "winter", day = t === "day" || t === "dawn";
    if (wind) wind.gain.setTargetAtTime(away ? 0 : winter ? 0.05 : 0.022, ctx.currentTime, 1.5);
    setBees(!away && room === "meadow" && day && (season === "spring" || season === "summer"));
    if (away) return;
    const birdRate = (t === "dawn" ? 0.16 : t === "day" ? 0.09 : t === "dusk" ? 0.03 : 0) * (winter ? 0.25 : 1);
    if (Math.random() < birdRate) chirp();
    const cricketRate = (t === "night" ? 0.55 : t === "dusk" ? 0.25 : 0) * (winter ? 0 : season === "summer" ? 1.2 : 0.8);
    if (Math.random() < cricketRate) crickets();
    if (room === "glasshouse" && Math.random() < 0.06) bell([rnd(1500, 2100)], 0.03, 0.12, rnd(-0.5, 0.5));
    if (room === "cafe" && Math.random() < 0.025) bell([2600, 3900, 5200], 0.018, 0.35, rnd(-0.6, 0.6));
  }

  return {
    async start() {
      try {
        if (!ctx) {
          const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
          if (!AC) return false;
          ctx = new AC();
          master = ctx.createGain();
          master.gain.value = 0;
          master.connect(ctx.destination);
          noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
          const d = noise.getChannelData(0);
          for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
          const src = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), lfo = ctx.createOscillator(), lg = ctx.createGain();
          src.buffer = noise; src.loop = true;
          bp.type = "bandpass"; bp.frequency.value = 480; bp.Q.value = 0.5;
          wind = ctx.createGain(); wind.gain.value = 0;
          lfo.frequency.value = 0.07; lg.gain.value = 0.012;
          lfo.connect(lg).connect(wind.gain);
          src.connect(bp).connect(wind).connect(master);
          src.start(); lfo.start();
        }
        await ctx.resume();
        master!.gain.setTargetAtTime(0.9, ctx.currentTime, 0.6);
        on = true;
        window.clearInterval(timer);
        timer = window.setInterval(tick, 250);
        tick();
        return true;
      } catch {
        return false;
      }
    },
    stop() {
      on = false;
      window.clearInterval(timer);
      if (ctx && master) {
        master.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
        const c = ctx;
        window.setTimeout(() => { if (!on) c.suspend().catch(() => {}); }, 900);
      }
    },
    isOn: () => on,
    step() {
      if (!on || !ctx || away) return;
      const now = performance.now();
      if (now - lastStep < 280) return;
      lastStep = now;
      burst(rnd(1400, 2600), 0.9, 0.05, 0.07, rnd(-0.15, 0.15));
    },
    chime() {
      if (!on || !ctx) return;
      bell([880, 1318.5], 0.035, 1.3);
    },
    setPlace(r: string, s: string) { room = r; season = s; },
    setAway(a: boolean) { away = a; if (on) tick(); },
    dispose() {
      on = false;
      window.clearInterval(timer);
      ctx?.close().catch(() => {});
      ctx = null;
    },
  };
}
