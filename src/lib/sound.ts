/**
 * Interface sounds, synthesised with the Web Audio API so there are no audio files to ship.
 * Browsers only allow audio after a user gesture, so nothing plays until the first click or key.
 */
let context: AudioContext | null = null
let effectsOn = true
let musicNodes: { stop: () => void } | null = null

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!context) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    context = new Ctor()
  }
  if (context.state === 'suspended') void context.resume()
  return context
}

function tone(freq: number, duration: number, options: { type?: OscillatorType; volume?: number; slideTo?: number; delay?: number } = {}) {
  const ctx = audio()
  if (!ctx) return
  const { type = 'square', volume = 0.025, slideTo, delay = 0 } = options
  const start = ctx.currentTime + delay
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, start)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  osc.connect(gain).connect(ctx.destination)
  osc.start(start)
  osc.stop(start + duration + 0.02)
}

export function setEffectsEnabled(on: boolean) {
  effectsOn = on
}

export const sfx = {
  hover: () => effectsOn && tone(1250, 0.035, { type: 'sine', volume: 0.012 }),
  click: () => effectsOn && tone(520, 0.07, { type: 'square', volume: 0.022, slideTo: 340 }),
  key: () => effectsOn && tone(900 + Math.random() * 300, 0.025, { type: 'triangle', volume: 0.014 }),
  toggle: (on: boolean) => effectsOn && tone(on ? 760 : 420, 0.09, { type: 'square', volume: 0.02, slideTo: on ? 1100 : 280 }),
  open: () => {
    if (!effectsOn) return
    tone(300, 0.16, { type: 'sawtooth', volume: 0.018, slideTo: 760 })
    tone(900, 0.12, { type: 'sine', volume: 0.014, delay: 0.09 })
  },
  close: () => effectsOn && tone(620, 0.14, { type: 'sawtooth', volume: 0.016, slideTo: 240 }),
  confirm: () => {
    if (!effectsOn) return
    tone(660, 0.08, { type: 'square', volume: 0.02 })
    tone(990, 0.12, { type: 'square', volume: 0.02, delay: 0.08 })
  },
}

/** A slow ambient pad: two detuned drones through a low-pass filter, with a soft arpeggio over it. */
export function startMusic() {
  const ctx = audio()
  if (!ctx || musicNodes) return
  const master = ctx.createGain()
  master.gain.setValueAtTime(0.0001, ctx.currentTime)
  master.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 2.5)
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 900
  filter.connect(master).connect(ctx.destination)

  const lfo = ctx.createOscillator()
  const lfoGain = ctx.createGain()
  lfo.frequency.value = 0.07
  lfoGain.gain.value = 350
  lfo.connect(lfoGain).connect(filter.frequency)
  lfo.start()

  const drones = [55, 82.5, 110.4].map((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = i === 1 ? 'triangle' : 'sawtooth'
    osc.frequency.value = freq
    gain.gain.value = i === 0 ? 0.5 : 0.28
    osc.connect(gain).connect(filter)
    osc.start()
    return osc
  })

  const notes = [220, 261.6, 329.6, 392, 329.6, 261.6]
  let step = 0
  const timer = window.setInterval(() => {
    const freq = notes[step % notes.length]
    step += 1
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = freq
    gain.gain.setValueAtTime(0.0001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.4)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.2)
    osc.connect(gain).connect(filter)
    osc.start()
    osc.stop(ctx.currentTime + 3.3)
  }, 2400)

  musicNodes = {
    stop: () => {
      window.clearInterval(timer)
      master.gain.cancelScheduledValues(ctx.currentTime)
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime)
      master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8)
      window.setTimeout(() => {
        drones.forEach((osc) => osc.stop())
        lfo.stop()
        master.disconnect()
      }, 900)
    },
  }
}

export function stopMusic() {
  musicNodes?.stop()
  musicNodes = null
}
