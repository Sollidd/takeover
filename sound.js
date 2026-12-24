// Original music (made for this game, in the music folder) and effects made live by the browser.
const mtof = m => 440 * 2 ** ((m - 69) / 12);
// How long each loop is, in seconds. Every file has .3 s of run-up so the seam can't be heard.
const LOOPS = {"menu": 75.78948, "load": 51.89188, "home": 43.63637, "row": 45.71429, "beach": 34.28571, "strip": 40.0, "station": 42.66667, "harbour": 51.89188, "inside": 41.14286, "tower": 28.23528, "boss": 27.04224};
class Sound {
  constructor() {
    const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }), g = v => { const n = c.createGain(); n.gain.value = v; n.connect(this.master); return n; };
    this.master = c.createGain(); const comp = c.createDynamicsCompressor(), lim = c.createDynamicsCompressor(), out = c.createGain(); comp.threshold.value = -15; comp.ratio.value = 4; lim.threshold.value = -5; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .001; lim.release.value = .08; out.gain.value = .62;
    this.master.connect(comp); comp.connect(lim); lim.connect(out); out.connect(c.destination); this.fx = g(.95); this.music = c.createGain(); this.music.gain.value = .62; this.lid = c.createBiquadFilter(); this.lid.type = 'lowpass'; this.lid.frequency.value = 16000; this.music.connect(this.lid); this.lid.connect(this.master); this.level = 1;
    const d = c.createDelay(1), fb = c.createGain(), wet = c.createGain(); d.delayTime.value = .3; fb.gain.value = .3; wet.gain.value = .25; d.connect(fb); fb.connect(d); d.connect(wet); wet.connect(this.music); this.echo = d;
    const n = c.sampleRate * .6, b = this.buf = c.createBuffer(1, n, c.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1; this.song = null; this.now = null;
  }
  volume(v, m = 10, f = 10) { this.master.gain.value = v / 10; this.music.gain.value = .062 * m; this.fx.gain.value = .095 * f; }
  env(t, p, d, to = this.fx, a = .003) { const g = this.ctx.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(p, t + a); g.gain.exponentialRampToValueAtTime(.0008, t + a + d); g.connect(to); return g; }
  osc(type, f, t, d, to, f2) { const o = this.ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); o.connect(to); o.start(t); o.stop(t + d + .05); return o; }
  noise(t, d, p, type, f, to = this.fx, f2) { const s = this.ctx.createBufferSource(), q = this.ctx.createBiquadFilter(); s.buffer = this.buf; q.type = type; q.frequency.setValueAtTime(f, t); if (f2) q.frequency.exponentialRampToValueAtTime(f2, t + d); s.connect(q); q.connect(this.env(t, p, d, to, .001)); s.start(t, Math.random() * .1); s.stop(t + d + .05); }
  // 0 = the block is muted, 1 = all its sound is back
  open(v) { this.level = v; this.lid.frequency.setTargetAtTime(v > .75 ? 16000 : 260 * Math.pow(60, v), this.ctx.currentTime, .5); }
  talk(f) { const t = this.ctx.currentTime, h = f * (.92 + Math.random() * .2); this.osc('square', h, t, .05, this.env(t, .07, .05)); this.osc('triangle', h * 1.5, t, .04, this.env(t, .06, .04)); }
  load(id) { this.bufs ||= {}; return this.bufs[id] ||= fetch(`music/${id}.mp3`).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => this.ctx.decodeAudioData(b)).catch(() => { delete this.bufs[id]; return null; }); }
  // swap to another track with a short crossfade; only the last two stay in memory
  async play(id) {
    if (this.song === id) return; this.song = id; const old = this.now, t0 = this.ctx.currentTime; this.now = null;
    if (old) { old.g.gain.cancelScheduledValues(t0); old.g.gain.setTargetAtTime(0, t0, .25); old.s.stop(t0 + 1.4); } if (!id) return;
    const buf = await this.load(id); if (!buf || this.song !== id) return; const c = this.ctx, s = c.createBufferSource(), g = c.createGain(), t = c.currentTime;
    s.buffer = buf; s.loop = true; s.loopStart = .3; s.loopEnd = Math.min(buf.duration, .3 + LOOPS[id]); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(1, t + .7); s.connect(g); g.connect(this.music); s.start(t, .3); this.now = { s, g, id, t0: t };
    this.old = [id, ...(this.old || []).filter(k => k !== id)]; for (const k of this.old.splice(2)) delete this.bufs[k];
  }
  tune() { const t = this.ctx.currentTime, L = [[60, 0], [64, .22], [67, .44], [72, .66], [71, 1.1], [67, 1.32], [64, 1.54], [60, 1.98]]; for (const [m, d] of L) { this.osc('triangle', mtof(m), t + d, .5, this.env(t + d, .3, .5)); this.osc('sine', mtof(m) * 2.006, t + d, .3, this.env(t + d, .1, .3)); } }
  fxPlay(k) {
    const t = this.ctx.currentTime, F = this.fx, o = (ty, a, d, p, b) => this.osc(ty, a, t, d, this.env(t, p, d), b);
    if (k === 'swing') this.noise(t, .09, .2, 'bandpass', 900, F, 2600);
    if (k === 'hit') { this.noise(t, .07, .7, 'lowpass', 2600); o('square', 190, .08, .35, 70); }
    if (k === 'heavy') { this.noise(t, .16, .95, 'lowpass', 1800, F, 300); o('sine', 150, .24, .9, 38); o('square', 120, .1, .3, 50); }
    if (k === 'bat') { this.noise(t, .08, .7, 'bandpass', 2400); o('triangle', 640, .16, .5, 300); o('sine', 140, .18, .7, 50); }
    if (k === 'guard') { this.noise(t, .05, .5, 'bandpass', 1500); o('triangle', 330, .08, .35, 180); }
    if (k === 'parry') { o('triangle', 1320, .5, .4, 1300); o('sine', 1980, .6, .25, 1960); this.noise(t, .05, .5, 'highpass', 4000); }
    if (k === 'fall') { o('sine', 95, .2, .8, 36); this.noise(t, .1, .35, 'lowpass', 500); }
    if (k === 'break') { this.noise(t, .24, .7, 'bandpass', 1400, F, 400); this.noise(t + .05, .16, .4, 'highpass', 3000); }
    if (k === 'jump') o('square', 240, .12, .16, 520);
    if (k === 'eat') [523, 659, 784, 1046].forEach((f, i) => this.osc('square', f, t + i * .06, .1, this.env(t + i * .06, .16, .1)));
    if (k === 'cash') [988, 1318].forEach((f, i) => this.osc('square', f, t + i * .07, .16, this.env(t + i * .07, .16, .16)));
    if (k === 'special') { o('sawtooth', 90, .5, .5, 900); this.noise(t, .5, .5, 'bandpass', 500, F, 5000); o('sine', 70, .6, .9, 34); }
    if (k === 'hurt') { this.noise(t, .1, .7, 'lowpass', 1500); o('sawtooth', 260, .16, .3, 110); }
    if (k === 'ko') { o('sawtooth', 420, .5, .28, 60); this.noise(t, .3, .3, 'bandpass', 800, F, 200); }
    if (k === 'warn') [0, .22, .44].forEach(d => { this.osc('square', 440, t + d, .16, this.env(t + d, .24, .16), 330); });
    if (k === 'go') [784, 784, 1046].forEach((f, i) => this.osc('square', f, t + i * .11, .1, this.env(t + i * .11, .2, .1)));
    if (k === 'honk') for (const [d, l] of [[0, .12], [.17, .26]]) { this.osc('square', 392, t + d, l, this.env(t + d, .13, l)); this.osc('square', 494, t + d, l, this.env(t + d, .11, l)); }
    if (k === 'splash') { this.noise(t, .3, .45, 'bandpass', 1100, F, 500); this.noise(t + .08, .22, .25, 'highpass', 3000); }
    if (k === 'level') [523, 659, 784, 1046, 1318, 1568].forEach((f, i) => { const u = t + i * .07; this.osc('square', f, u, .18, this.env(u, .16, .18)); this.osc('triangle', f / 2, u, .2, this.env(u, .2, .2)); });
    if (k === 'push') { this.noise(t, .22, .16, 'bandpass', 420, F, 900); o('sine', 70, .06, .12, 50); }
    if (k === 'ollie') { this.noise(t, .05, .7, 'highpass', 1600); o('square', 210, .04, .3, 90); o('triangle', 260, .16, .16, 520); }
    if (k === 'clack') { this.noise(t, .05, .8, 'bandpass', 1300); o('square', 170, .06, .35, 80); }
    if (k === 'disc') { this.noise(t, .22, .22, 'bandpass', 2200, F, 5200); o('triangle', 880, .2, .14, 1500); }
    if (k === 'bass') { o('sine', 78, .34, 1, 34); o('square', 58, .18, .35, 40); }
    if (k === 'quack') for (const d of [0, .17]) { o('sawtooth', 620, d ? .16 : .1, .28, 330); this.osc('square', 540, t + d, .13, this.env(t + d, .2, .13), 280); }
    if (k === 'ring') [0, .5].forEach(d => { for (let i = 0; i < 8; i++) this.osc('triangle', i % 2 ? 1180 : 940, t + d + i * .04, .04, this.env(t + d + i * .04, .14, .04)); });
    if (k === 'pick') o('square', 660, .08, .16, 990);
    if (k === 'win') [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => { const u = t + i * .12; this.osc('square', f, u, .2, this.env(u, .2, .2)); this.osc('triangle', f / 2, u, .2, this.env(u, .25, .2)); });
  }
}
