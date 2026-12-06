// Mini Survival — Phase 1: homepage, blank PLAY screen, working Settings,
// HOW TO PLAY overlay. No gameplay yet (that comes in later phases).

type Screen = 'home' | 'blank'

interface Settings {
  volume: number // 0-100
  sound: boolean
  music: boolean
}

const DEFAULT_SETTINGS: Settings = { volume: 70, sound: true, music: true }

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem('ms-settings')
    if (raw) return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<Settings>) }
  } catch {
    // ignore bad saved data
  }
  return { ...DEFAULT_SETTINGS }
}

const settings = loadSettings()
let currentScreen: Screen = 'home'

const $ = (id: string): HTMLElement => {
  const el = document.getElementById(id)
  if (!el) throw new Error(`missing element #${id}`)
  return el
}

function saveSettings(): void {
  try {
    localStorage.setItem('ms-settings', JSON.stringify(settings))
  } catch {
    // storage unavailable — settings still work for this session
  }
}

function showScreen(screen: Screen): void {
  currentScreen = screen
  $('screen-home').classList.toggle('hidden', screen !== 'home')
  $('screen-blank').classList.toggle('hidden', screen !== 'blank')
}

function openOverlay(id: 'settings-panel' | 'howto-panel'): void {
  $(id).classList.remove('hidden')
}
function closeOverlays(): void {
  $('settings-panel').classList.add('hidden')
  $('howto-panel').classList.add('hidden')
}

// --- Settings UI ----------------------------------------------------------
const volumeInput = $('volume') as HTMLInputElement
const volumeValue = $('volume-value')
const soundToggle = $('toggle-sound')
const musicToggle = $('toggle-music')

function renderSettings(): void {
  volumeInput.value = String(settings.volume)
  volumeValue.textContent = String(settings.volume)
  soundToggle.textContent = settings.sound ? 'ON' : 'OFF'
  soundToggle.classList.toggle('off', !settings.sound)
  musicToggle.textContent = settings.music ? 'ON' : 'OFF'
  musicToggle.classList.toggle('off', !settings.music)
}

volumeInput.addEventListener('input', () => {
  settings.volume = Number(volumeInput.value)
  volumeValue.textContent = volumeInput.value
  saveSettings()
})
soundToggle.addEventListener('click', () => {
  settings.sound = !settings.sound
  renderSettings()
  saveSettings()
})
musicToggle.addEventListener('click', () => {
  settings.music = !settings.music
  renderSettings()
  saveSettings()
})

// --- Test sound: a short WebAudio blip at the set volume ------------------
let audioCtx: AudioContext | null = null

function playTestSound(): boolean {
  if (!settings.sound || settings.volume === 0) return false
  try {
    if (!audioCtx) {
      const AC = window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AC) return false
      audioCtx = new AC()
    }
    if (audioCtx.state === 'suspended') void audioCtx.resume()
    const t = audioCtx.currentTime
    const gain = audioCtx.createGain()
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime((settings.volume / 100) * 0.5, t + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35)
    gain.connect(audioCtx.destination)
    const osc = audioCtx.createOscillator()
    osc.type = 'square'
    osc.frequency.setValueAtTime(660, t)
    osc.frequency.setValueAtTime(880, t + 0.12)
    osc.connect(gain)
    osc.start(t)
    osc.stop(t + 0.36)
    return true
  } catch {
    return false
  }
}

let testSoundTimer = 0
$('btn-test-sound').addEventListener('click', () => {
  const played = playTestSound()
  const btn = $('btn-test-sound')
  window.clearTimeout(testSoundTimer)
  btn.textContent = played ? '▶ Playing…' : '🔇 Sound off / volume 0'
  testSoundTimer = window.setTimeout(() => {
    btn.textContent = '▶ Test sound'
  }, 900)
})

// --- Navigation -----------------------------------------------------------
$('btn-play').addEventListener('click', () => showScreen('blank'))
$('btn-menu').addEventListener('click', () => showScreen('home'))
$('btn-gear').addEventListener('click', () => openOverlay('settings-panel'))
$('btn-howto').addEventListener('click', () => openOverlay('howto-panel'))
$('btn-close-settings').addEventListener('click', closeOverlays)
$('btn-close-howto').addEventListener('click', closeOverlays)
$('settings-panel').addEventListener('click', (e) => {
  if (e.target === $('settings-panel')) closeOverlays()
})
$('howto-panel').addEventListener('click', (e) => {
  if (e.target === $('howto-panel')) closeOverlays()
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeOverlays()
})

renderSettings()

// Probe hook (for testing only — lets a probe read the current screen/settings)
;(window as unknown as { __ms: unknown }).__ms = {
  screen: () => currentScreen,
  settings: () => ({ ...settings }),
  testSound: () => playTestSound(),
}
