import { MUSIC_FADE_STEP, MusicFade, SoundVolume } from '../constants/sound.js';

export function playSound(sound, volume = SoundVolume[sound.id] ?? 1) {
  sound.volume = volume;

  if (!sound.paused && sound.currentTime > 0) {
    sound.currentTime = 0;
  } else sound.play();
}

export function fadeMusic(sound, framesElapsed) {
  const position = Math.min(framesElapsed / MUSIC_FADE_STEP, MusicFade.length - 1);
  const index = Math.floor(position);
  const from = MusicFade[index];
  const to = MusicFade[index + 1] ?? 0;

  sound.volume = SoundVolume[sound.id] * (from + (to - from) * (position - index));
}

export function stopSound(sound) {
  sound.pause();
  sound.currentTime = 0;
}