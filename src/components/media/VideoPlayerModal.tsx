import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Loader2,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { VideoAsset } from '../../types/ministry';
import { EASE_PREMIUM } from '../ui/MotionPrimitives';
import { SmartImage } from '../ui/SmartImage';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Pure, unobstructed native MP4 video player.
 * While playing, zero icons, buttons, volume controls, settings, or third-party
 * badges appear over the video surface itself. Minimal controls live cleanly
 * in a slim bar BELOW the video frame (outside the video surface).
 */
export function EmbeddedVideoPlayer({
  video,
  autoStart = false,
  fullPortraitMobile = true,
}: {
  video: VideoAsset;
  autoStart?: boolean;
  fullPortraitMobile?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);

  const [started, setStarted] = useState(autoStart);
  const [loading, setLoading] = useState(autoStart);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    setStarted(autoStart);
    setLoading(autoStart);
    setHasError(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, [video.id, autoStart]);

  useEffect(() => {
    if (!started || hasError) return;
    const el = videoRef.current;
    if (!el) return;
    const attempt = el.play();
    if (attempt && typeof attempt.catch === 'function') {
      attempt.catch(() => {
        // Strict mobile browsers may require an extra direct tap for unmuted playback
        setIsPlaying(false);
      });
    }
  }, [started, hasError, reloadKey, video.id]);

  const handleRetry = () => {
    setHasError(false);
    setLoading(true);
    setReloadKey((k) => k + 1);
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el || hasError) return;
    if (el.paused || el.ended) {
      el.play().catch(() => setIsPlaying(false));
    } else {
      el.pause();
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const el = videoRef.current;
    if (!el || !duration) return;
    const next = Number(e.target.value);
    el.currentTime = next;
    setCurrentTime(next);
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    const container = frameRef.current;
    if (container && typeof container.requestFullscreen === 'function') {
      container.requestFullscreen().catch(() => {
        // Fallback for iOS Safari fullscreen video
        const iosEl = el as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
        iosEl?.webkitEnterFullscreen?.();
      });
      return;
    }
    const iosEl = el as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    iosEl?.webkitEnterFullscreen?.();
  };

  const previewSizeClass = fullPortraitMobile
    ? 'h-[72dvh] max-h-[680px] sm:h-auto sm:max-h-none sm:aspect-video'
    : 'aspect-video';

  if (!started) {
    return (
      <button
        type="button"
        onClick={() => {
          setStarted(true);
          setLoading(true);
          setHasError(false);
        }}
        className={`group relative w-full ${previewSizeClass} rounded-xl overflow-hidden bg-[#092256] border border-white/25 block text-left`}
        aria-label={`Play ${video.title}`}
      >
        <SmartImage
          src={video.posterUrl}
          alt={video.title}
          className="w-full h-full"
          imgClassName="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#092256]/80 via-[#0C2E73]/20 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center bg-[#0C2E73]/95 backdrop-blur-md border-2 border-white shadow-[0_12px_36px_rgba(9,34,86,0.5)] transition-transform duration-300 group-hover:scale-110">
            <Play className="w-7 h-7 text-white fill-white ml-1" />
          </span>
        </div>
        <div className="absolute bottom-0 inset-x-0 p-5">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-white/90">
            {video.category}
          </p>
          <p className="text-base sm:text-lg font-semibold text-white mt-1">{video.title}</p>
        </div>
      </button>
    );
  }

  return (
    <div className="w-full rounded-xl overflow-hidden bg-[#092256] border border-white/20 shadow-[0_20px_50px_rgba(9,34,86,0.45)]">
      {/* Unobstructed video surface — zero icons, buttons, or overlays sit on top while playing */}
      <div
        ref={frameRef}
        className="relative w-full flex items-center justify-center bg-black overflow-hidden"
      >
        <video
          key={`${video.id}-${reloadKey}`}
          ref={videoRef}
          src={video.mp4Url}
          poster={video.posterUrl}
          playsInline
          autoPlay
          preload="metadata"
          disablePictureInPicture
          controlsList="nodownload noplaybackrate"
          onClick={togglePlay}
          onLoadStart={() => setLoading(true)}
          onCanPlay={() => setLoading(false)}
          onLoadedData={() => setLoading(false)}
          onLoadedMetadata={(e) => {
            setDuration(e.currentTarget.duration || 0);
            setLoading(false);
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
          onPlay={() => {
            setIsPlaying(true);
            setLoading(false);
          }}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onError={() => {
            setLoading(false);
            setIsPlaying(false);
            setHasError(true);
          }}
          className={`w-full ${
            fullPortraitMobile ? 'max-h-[76dvh] sm:max-h-[72vh]' : 'max-h-[68vh]'
          } h-auto object-contain cursor-pointer select-none bg-black block`}
        />

        {loading && !hasError && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#092256]/90 pointer-events-none">
            <Loader2 className="w-8 h-8 text-white animate-spin" />
            <p className="text-xs font-medium text-white">Loading broadcast…</p>
          </div>
        )}

        {hasError && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center bg-[#0C2E73]">
            <AlertCircle className="w-9 h-9 text-white mb-3" />
            <p className="text-sm font-semibold text-white">Playback temporarily unavailable</p>
            <p className="text-xs text-white/85 mt-1.5 max-w-sm">
              This broadcast could not be loaded right now. Please check your connection and try again.
            </p>
            <button
              type="button"
              onClick={handleRetry}
              className="glass-btn rounded-lg px-4 py-2 text-xs font-medium mt-4"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retry Playback
            </button>
          </div>
        )}
      </div>

      {/* Slim control strip placed strictly BELOW the video frame so nothing obstructs the video */}
      {!hasError && (
        <div className="flex items-center gap-2.5 sm:gap-3 px-3 sm:px-4 py-2.5 bg-[#0C2E73] border-t border-white/15">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white/12 hover:bg-white/22 text-white transition-colors shrink-0"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-white" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
            )}
          </button>

          <span className="text-[11px] font-medium text-white/85 tabular-nums shrink-0">
            {formatTime(currentTime)}
          </span>

          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(currentTime, duration || 0)}
            onChange={handleSeek}
            aria-label="Seek video"
            className="flex-1 h-1 accent-[#F5C518] cursor-pointer min-w-0"
          />

          <span className="text-[11px] font-medium text-white/75 tabular-nums shrink-0">
            {formatTime(duration)}
          </span>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={handleFullscreen}
            aria-label="Full screen video"
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

export function VideoPlayerModal({
  video,
  onClose,
}: {
  video: VideoAsset | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[130] flex items-center justify-center p-2 sm:p-6 bg-[#092256]/95 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: EASE_PREMIUM }}
            className="w-full max-w-4xl max-h-[96dvh] overflow-y-auto glass-panel-dark rounded-2xl p-2.5 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 mb-2.5 sm:mb-3 px-1">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/80">
                  {video.category} · Broadcast {video.index}
                </p>
                <h3 className="text-sm sm:text-lg font-bold text-white truncate">
                  {video.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="glass-btn rounded-lg p-2 min-h-[38px] min-w-[38px] shrink-0"
                aria-label="Close video player"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <EmbeddedVideoPlayer video={video} autoStart fullPortraitMobile />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
