import { useEffect, useState } from 'react';
import { audioManager } from '../utils/audio';

export const AmbientSound = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Start music on first user interaction (click only, not scroll)
  useEffect(() => {
    const handleFirstInteraction = (e: Event) => {
      // Only initialize on clicks/touches that aren't on buttons or interactive elements
      const target = e.target as HTMLElement;
      const button = target.closest('button');
      
      // Allow audio button to initialize, skip all other buttons/interactive elements
      const isAudioButton = button?.getAttribute('data-audio-toggle') === 'true';
      if (!isAudioButton && (button || target.closest('a') || target.closest('.cursor-hover'))) {
        return;
      }

      audioManager.init();
      audioManager.playBackgroundMusic();
      setIsPlaying(true);
      
      // Remove listener after first interaction
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
    };

    document.addEventListener('click', handleFirstInteraction);
    document.addEventListener('touchstart', handleFirstInteraction);

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, []);

  const toggleAudio = () => {
    audioManager.init(); // Ensure initialized
    const muted = audioManager.toggleMute();
    setIsPlaying(!muted);
  };

  return (
    <button
      data-audio-toggle="true"
      onClick={toggleAudio}
      className="fixed bottom-8 right-8 z-50 text-white/50 hover:text-white transition-colors font-mono text-xs uppercase tracking-widest border border-white/20 px-4 py-2 rounded-full backdrop-blur-md hover:bg-white/10 cursor-pointer"
      onMouseEnter={() => audioManager.playHover()}
      onMouseDown={() => audioManager.playClick()}
    >
      {isPlaying ? '🔊 Audio On' : '🔇 Audio Off'}
    </button>
  );
};
