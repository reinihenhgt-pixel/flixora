import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Volume1,
  Maximize,
  Minimize,
  Loader2,
} from 'lucide-react';
import type { Episode, Title, VideoSource } from '@/types';

interface PlayerProps {
  title: Title;
  video: VideoSource;
  episode?: Episode;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function Player({ title, video, episode }: PlayerProps) {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideTimer = useRef<number | null>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffering, setBuffering] = useState(true);
  const [error, setError] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);

  const showControls = useCallback(() => {
    setControlsVisible(true);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => {
      if (playing) setControlsVisible(false);
    }, 3000);
  }, [playing]);

  useEffect(() => {
    document.title = `${title.name}${episode ? ` — T${episode.number}` : ''} | FLIXORA`;
    return () => {
      document.title = 'FLIXORA — Streaming do Futuro';
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
    };
  }, [title.name, episode]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    el.addEventListener('fullscreenchange', onChange);
    return () => el.removeEventListener('fullscreenchange', onChange);
  }, []);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => setError(true));
    } else {
      v.pause();
    }
    showControls();
  }, [showControls]);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    showControls();
  }, [showControls]);

  const changeVolume = (value: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.volume = value;
    v.muted = value === 0;
    setVolume(value);
    setMuted(value === 0);
  };

  const seek = (value: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = value;
    setCurrentTime(value);
    showControls();
  };

  const toggleFullscreen = useCallback(async () => {
    const el = containerRef.current;
    const v = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    // iPhone Safari: tela cheia só funciona pelo próprio elemento de vídeo
    if (v && typeof v.webkitEnterFullscreen === 'function' && !document.fullscreenElement) {
      try {
        v.webkitEnterFullscreen();
        return;
      } catch {
        // segue para a Fullscreen API padrão
      }
    }
    if (!el) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await el.requestFullscreen();
      }
    } catch {
      // Alguns navegadores não suportam a Fullscreen API;
      // o usuário ainda pode usar a tela cheia nativa do próprio vídeo.
    }
    showControls();
  }, [showControls]);

  // Atalhos de teclado no desktop
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key.toLowerCase() === 'k') {
        e.preventDefault();
        togglePlay();
      } else if (e.key.toLowerCase() === 'm') {
        toggleMute();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key === 'ArrowRight' && videoRef.current) {
        seek(videoRef.current.currentTime + 10);
      } else if (e.key === 'ArrowLeft' && videoRef.current) {
        seek(videoRef.current.currentTime - 10);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [togglePlay, toggleMute, toggleFullscreen]);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const VolumeIcon = muted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[60] bg-black flex flex-col select-none"
      onMouseMove={showControls}
      onTouchStart={showControls}
    >
      <div
        className={`absolute top-0 inset-x-0 z-20 p-4 flex items-center gap-3 bg-gradient-to-b from-black/90 via-black/50 to-transparent transition-opacity duration-300 ${
          controlsVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button
          onClick={() => navigate(-1)}
          className="btn-neon w-10 h-10 rounded-full flex items-center justify-center shrink-0"
          aria-label="Voltar"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div className="min-w-0">
          <p className="text-white font-semibold truncate">{title.name}</p>
          {episode && (
            <p className="text-sm text-slate-400 truncate">
              Episódio {episode.number} • {episode.title}
            </p>
          )}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center relative" onClick={togglePlay}>
        {error ? (
          <div className="text-center px-6 max-w-md">
            <p className="text-white font-semibold text-lg mb-2">Vídeo indisponível no momento</p>
            <p className="text-slate-400 text-sm leading-relaxed">
              Não foi possível carregar este vídeo de demonstração. A estrutura do FLIXORA já está
              preparada para receber vídeos licenciados futuramente.
            </p>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              key={`${video.src}-${episode?.id ?? 'main'}`}
              className="w-full h-full object-contain"
              playsInline
              webkit-playsinline="true"
              x5-playsinline="true"
              autoPlay
              preload="metadata"
              onError={() => {
                setError(true);
                setBuffering(false);
              }}
              onPlay={() => {
                setPlaying(true);
                showControls();
              }}
              onPause={() => {
                setPlaying(false);
                setControlsVisible(true);
              }}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onDurationChange={(e) => setDuration(e.currentTarget.duration)}
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
              onWaiting={() => setBuffering(true)}
              onPlaying={() => setBuffering(false)}
              onCanPlay={() => setBuffering(false)}
              onEnded={() => {
                setPlaying(false);
                setControlsVisible(true);
              }}
              src={video.src}
            />

            {buffering && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <Loader2 className="w-14 h-14 text-neon-blue animate-spin" />
              </div>
            )}

            {!playing && !buffering && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="btn-neon w-20 h-20 rounded-full flex items-center justify-center shadow-neon-purple">
                  <Play className="w-10 h-10 text-white ml-1" fill="currentColor" />
                </span>
              </div>
            )}
          </>
        )}
      </div>

      {!error && (
        <div
          className={`absolute bottom-0 inset-x-0 z-20 px-4 pb-5 pt-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent transition-opacity duration-300 ${
            controlsVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs md:text-sm text-slate-300 tabular-nums w-11 text-right">
              {formatTime(currentTime)}
            </span>
            <div className="relative flex-1 h-6 flex items-center group">
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={currentTime}
                onChange={(e) => seek(Number(e.target.value))}
                className="player-range absolute inset-x-0 w-full"
                aria-label="Barra de progresso"
                style={{ '--progress': `${progress}%` } as React.CSSProperties}
              />
            </div>
            <span className="text-xs md:text-sm text-slate-300 tabular-nums w-11">
              {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={togglePlay}
              className="btn-neon w-12 h-12 rounded-full flex items-center justify-center shrink-0"
              aria-label={playing ? 'Pausar' : 'Reproduzir'}
            >
              {playing ? (
                <Pause className="w-6 h-6 text-white" fill="currentColor" />
              ) : (
                <Play className="w-6 h-6 text-white ml-0.5" fill="currentColor" />
              )}
            </button>

            <div className="flex items-center gap-2 group/vol">
              <button
                onClick={toggleMute}
                className="w-10 h-10 rounded-full flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                aria-label={muted ? 'Ativar som' : 'Silenciar'}
              >
                <VolumeIcon className="w-6 h-6" />
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => changeVolume(Number(e.target.value))}
                className="player-range w-20 md:w-28 opacity-0 group-hover/vol:opacity-100 focus:opacity-100 transition-opacity"
                aria-label="Volume"
                style={{ '--progress': `${(muted ? 0 : volume) * 100}%` } as React.CSSProperties}
              />
            </div>

            <div className="flex-1" />

            <button
              onClick={toggleFullscreen}
              className="w-10 h-10 rounded-full flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              aria-label={fullscreen ? 'Sair da tela cheia' : 'Tela cheia'}
            >
              {fullscreen ? <Minimize className="w-6 h-6" /> : <Maximize className="w-6 h-6" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
