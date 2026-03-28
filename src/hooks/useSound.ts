import { useCallback, useRef, useState, useEffect } from 'react';

const SOUNDS = {
  startup: 'https://cdn.pixabay.com/audio/2022/03/15/audio_7833324a5f.mp3',
  tick: 'https://cdn.pixabay.com/audio/2022/03/10/audio_c352c858c2.mp3',
  hover: 'https://assets.mixkit.co/active_storage/sfx/2570/2570-preview.mp3',
  click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  success: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
};

type SoundName = keyof typeof SOUNDS;

export function useSound() {
  const [isMuted, setIsMuted] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('sound-muted') === 'true';
    }
    return true;
  });

  const audioRefs = useRef<Partial<Record<SoundName, HTMLAudioElement>>>({});

  useEffect(() => {
    localStorage.setItem('sound-muted', String(isMuted));
  }, [isMuted]);

  const playSound = useCallback((name: SoundName, volume = 0.5) => {
    if (isMuted) return;

    if (!audioRefs.current[name]) {
      audioRefs.current[name] = new Audio(SOUNDS[name]);
    }

    const audio = audioRefs.current[name]!;
    audio.volume = volume;
    audio.currentTime = 0;
    audio.play().catch(() => {
      // Autoplay blocked or other error
    });
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    setIsMuted(prev => !prev);
  }, []);

  return { playSound, isMuted, toggleMute };
}
