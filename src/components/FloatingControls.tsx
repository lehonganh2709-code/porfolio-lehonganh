import React, { useEffect, useRef, useState } from 'react';
import { Download, Moon, Music, Pause, Sun } from 'lucide-react';

interface FloatingControlsProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

// Gentle music-box waltz synthesizer using Web Audio API (no external audio files)
const MUSIC_BOX_NOTES = [523.25, 659.25, 783.99, 739.99, 659.25, 587.33, 659.25, 493.88];

export const FloatingControls: React.FC<FloatingControlsProps> = ({
  isDark,
  onToggleTheme,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef<number>(0);

  const stopAmbientMusic = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsPlaying(false);
  };

  const playMusicBoxNote = (ctx: AudioContext) => {
    const now = ctx.currentTime;
    const freq = MUSIC_BOX_NOTES[stepRef.current % MUSIC_BOX_NOTES.length];
    stepRef.current += 1;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    overtone.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.012, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.04, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.7);
    overtone.stop(now + 1.7);
  };

  const toggleMusic = () => {
    if (isPlaying) {
      stopAmbientMusic();
      return;
    }
    try {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioContextCtor();
      audioCtxRef.current = ctx;
      playMusicBoxNote(ctx);
      timerRef.current = window.setInterval(() => {
        if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
          playMusicBoxNote(audioCtxRef.current);
        }
      }, 980);
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    return () => stopAmbientMusic();
  }, []);

  return (
    <div
      className="no-print fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-row sm:flex-col items-end gap-2"
      aria-label="Công cụ nhanh"
    >
      <button
        type="button"
        onClick={() => window.print()}
        title="Lưu hoặc in portfolio thành PDF"
        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium rounded-full bg-[#FFFFFF] dark:bg-[#1C2845] text-[#1D2B44] dark:text-[#F1F4FB] border border-[#CFD9EE] dark:border-[#32456D] shadow-sm hover:bg-[#E4ECFA] dark:hover:bg-[#243459] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="w-3.5 h-3.5 text-[#3A64A8] dark:text-[#8CB7F5]" aria-hidden="true" />
        <span>Tải PDF</span>
      </button>

      <button
        type="button"
        onClick={toggleMusic}
        aria-pressed={isPlaying}
        title={isPlaying ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền hộp nhạc'}
        className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium rounded-full border shadow-sm hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
          isPlaying
            ? 'bg-[#DCE7F9] dark:bg-[#29406E] text-[#1D3566] dark:text-[#EDF4FF] border-[#9BB7E6] dark:border-[#5578BA]'
            : 'bg-[#E4ECFA] dark:bg-[#1C2845] text-[#1D2B44] dark:text-[#F1F4FB] border-[#CFD9EE] dark:border-[#32456D] hover:bg-[#DCE7F9] dark:hover:bg-[#243459]'
        }`}
      >
        {isPlaying ? (
          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
        ) : (
          <Music className="w-3.5 h-3.5" aria-hidden="true" />
        )}
        <span>Nhạc</span>
      </button>

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
        title={isDark ? 'Chế độ sáng' : 'Chế độ tối'}
        className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#DCE7F9] dark:bg-[#29406E] text-[#3A64A8] dark:text-[#F8DF8C] border border-[#B4C4E3] dark:border-[#5578BA] shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer"
      >
        {isDark ? (
          <Sun className="w-4 h-4" aria-hidden="true" />
        ) : (
          <Moon className="w-4 h-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
};
