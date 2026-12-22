// All music and effects are original and made live by the browser: no audio files.
const mtof = m => 440 * 2 ** ((m - 69) / 12);
const SONGS = {      // 16 steps to a bar; digits are scale notes, x = hit
  huts:    { bpm: 118, root: 57, scale: [0,2,3,5,7,9,10], chords: [0,0,3,3,5,4,0,0], bass: '0.00.0.40.00.0.7', stab: '..x...x...x..x..', lead: ['4...4.5.7...5.4.', '2...2.4.0.......', '4...4.5.7...9.7.', '5.4.2.4.4.......'], kick: 'x...x...x...x...', open: 1 },
  arcade:  { bpm: 126, root: 53, scale: [0,2,3,5,7,8,10], chords: [0,0,5,6,0,0,3,4], bass: '0.0.7.0.0.0.7.0.', stab: 'x..x..x...x..x..', lead: ['7.7.4.7.9.7.4.2.', '0.2.4...2.4.5...', '7.7.4.7.9.b.9.7.', '5.4.2...4.......'], kick: 'x...x...x..xx...', open: 1 },
  station: { bpm: 104, root: 55, scale: [0,2,3,5,7,8,10], chords: [0,0,3,3,6,5,0,4], bass: '0..0..0.4..4..2.', stab: '....x.......x.x.', lead: ['....4.5.4.2.0...', '....2.4.2.0.....', '....7.9.7.5.4...', '5...4...2.......'], kick: 'x..x..x...x.x...', open: 0 },
  roof:    { bpm: 132, root: 50, scale: [0,2,3,5,7,8,11], chords: [0,0,5,5,3,3,4,4], bass: '0.00.00.0.00.070', stab: 'x.....x...x.....', lead: ['7...6.7.9...7...', '5...4.5.7.......', '7...6.7.9.b.c...', 'b...9...8...6...'], kick: 'x...x...x...x.x.', open: 1 },
  boss:    { bpm: 144, root: 52, scale: [0,1,3,5,7,8,11], chords: [0,0,1,1,0,0,5,4], bass: '0000.0000.000707', stab: 'x..x..x.x..x..x.', lead: ['7.8.7.4.7.8.b.8.', '7.4.3.1.0.......', '7.8.7.4.7.8.b.e.', 'c.b.8.7.8.......'], kick: 'x.x.x...x.x.x.xx', open: 1 },
};
class Sound {
  constructor() {
    const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }), g = v => { const n = c.createGain(); n.gain.value = v; n.connect(this.master); return n; };
    this.master = c.createGain(); const comp = c.createDynamicsCompressor(), lim = c.createDynamicsCompressor(), out = c.createGain(); comp.threshold.value = -15; comp.ratio.value = 4; lim.threshold.value = -5; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .001; lim.release.value = .08; out.gain.value = .62;
    this.master.connect(comp); comp.connect(lim); lim.connect(out); out.connect(c.destination); this.fx = g(.95); this.music = c.createGain(); this.music.gain.value = .5; this.lid = c.createBiquadFilter(); this.lid.type = 'lowpass'; this.lid.frequency.value = 16000; this.music.connect(this.lid); this.lid.connect(this.master); this.level = 1;
    const d = c.createDelay(1), fb = c.createGain(), wet = c.createGain(); d.delayTime.value = .3; fb.gain.value = .3; wet.gain.value = .25; d.connect(fb); fb.connect(d); d.connect(wet); wet.connect(this.music); this.echo = d;
    const n = c.sampleRate * .6, b = this.buf = c.createBuffer(1, n, c.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1; this.song = null;
  }
  volume(v) { this.master.gain.value = v / 10; }
  env(t, p, d, to = this.fx, a = .003) { const g = this.ctx.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(p, t + a); g.gain.exponentialRampToValueAtTime(.0008, t + a + d); g.connect(to); return g; }
  osc(type, f, t, d, to, f2) { const o = this.ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); o.connect(to); o.start(t); o.stop(t + d + .05); return o; }
  noise(t, d, p, type, f, to = this.fx, f2) { const s = this.ctx.createBufferSource(), q = this.ctx.createBiquadFilter(); s.buffer = this.buf; q.type = type; q.frequency.setValueAtTime(f, t); if (f2) q.frequency.exponentialRampToValueAtTime(f2, t + d); s.connect(q); q.connect(this.env(t, p, d, to, .001)); s.start(t, Math.random() * .1); s.stop(t + d + .05); }
  // 0 = the block is muted, 1 = all its sound is back
  open(v) { this.level = v; this.lid.frequency.setTargetAtTime(v > .75 ? 16000 : 260 * Math.pow(60, v), this.ctx.currentTime, .5); }
  talk(f) { const t = this.ctx.currentTime, h = f * (.92 + Math.random() * .2); this.osc('square', h, t, .05, this.env(t, .07, .05)); this.osc('triangle', h * 1.5, t, .04, this.env(t, .06, .04)); }
  play(id) { if (this.song === SONGS[id]) return; this.song = id ? SONGS[id] : null; this.n = 0; this.at = this.ctx.currentTime + .1; if (this.song) this.echo.delayTime.value = 45 / this.song.bpm; }
  tick() { const s = this.song; if (!s || this.ctx.state !== 'running') return; const now = this.ctx.currentTime; if (this.at < now - .3) this.at = now + .05; while (this.at < now + .16) { this.step(s, this.n++, this.at); this.at += 15 / s.bpm; } }
  step(s, n, t) {
    const i = n % 16, bar = Math.floor(n / 16), M = this.music, ch = s.chords[bar % 8], deg = d => s.root + s.scale[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7), full = bar >= 4 && this.level > .4, sl = 15 / s.bpm, brk = bar % 16 === 15 && i >= 8;
    if (s.kick[i] === 'x' && !brk) { this.osc('sine', 160, t, .24, this.env(t, 1, .22, M, .002), 42); this.noise(t, .01, .3, 'highpass', 2500, M); }
    if (i === 4 || i === 12 || (brk && i % 2 === 0)) { this.noise(t, .16, .5, 'bandpass', 1900, M); this.noise(t + .01, .11, .28, 'highpass', 5200, M); this.osc('triangle', 215, t, .09, this.env(t, .4, .09, M), 140); }
    if (i % 4 === 2) this.noise(t, s.open ? .12 : .05, .2, 'highpass', 7800, M); else if (full) this.noise(t, .03, i % 2 ? .07 : .12, 'highpass', 9000, M); if (n % 128 === 0 && n) this.noise(t, 1, .25, 'highpass', 5000, M);
    const b = s.bass[i]; if (b !== '.') { const f = mtof(deg(ch + +b) - 24), q = this.ctx.createBiquadFilter(); q.type = 'lowpass'; q.Q.value = 7; q.frequency.setValueAtTime(1300, t); q.frequency.exponentialRampToValueAtTime(220, t + sl * 1.6); q.connect(this.env(t, .5, sl * 1.7, M)); this.osc('sawtooth', f, t, sl * 1.7, q); this.osc('square', f * .5, t, sl * 1.6, this.env(t, .16, sl * 1.5, M)); }
    if (s.stab[i] === 'x' && bar % 8 > 0 && this.level > .25) for (const k of [0, 2, 4, 6]) { const m = mtof(deg(ch + k)); this.osc('triangle', m, t, .2, this.env(t, .13, .2, M)); this.osc('sawtooth', m * 1.004, t, .1, this.env(t, .045, .1, M)); }
    if (full && bar % 16 < 14) { const c = s.lead[bar % 4][i]; if (c !== '.') { const f = mtof(deg(parseInt(c, 16)) + 12), e = this.env(t, .15, .26, M, .006); e.connect(this.echo); this.osc('square', f, t, .28, e); this.osc('sawtooth', f * 1.006, t, .28, e); } }
  }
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
    if (k === 'pick') o('square', 660, .08, .16, 990);
    if (k === 'win') [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => { const u = t + i * .12; this.osc('square', f, u, .2, this.env(u, .2, .2)); this.osc('triangle', f / 2, u, .2, this.env(u, .25, .2)); });
  }
}
