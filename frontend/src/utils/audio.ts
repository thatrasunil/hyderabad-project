// Web Audio API Synthesizer for Authentic Temple Sounds (Zero external dependencies)
export function playTempleBell() {
  if (typeof window === "undefined") return;

  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const now = ctx.currentTime;
    // Harmonic frequencies typical of sacred Indian brass temple bells (Ghanta)
    const bellPartials = [
      { freq: 587.33, gain: 0.6, decay: 2.4 }, // D5 Fundamental
      { freq: 880.00, gain: 0.45, decay: 2.0 }, // A5
      { freq: 1174.66, gain: 0.35, decay: 1.6 }, // D6
      { freq: 1567.98, gain: 0.25, decay: 1.2 }, // G6
      { freq: 2349.32, gain: 0.15, decay: 0.8 }, // D7 overtone shimmer
    ];

    bellPartials.forEach(({ freq, gain, decay }) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      gainNode.gain.setValueAtTime(0.0001, now);
      gainNode.gain.exponentialRampToValueAtTime(gain, now + 0.015);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + decay);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + decay);
    });
  } catch (e) {
    console.debug("Audio play blocked by browser policy until user interacts:", e);
  }
}
