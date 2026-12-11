import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, ArrowUpRight, X } from 'lucide-react';
import './VideoCard.css';

let ytApiPromise = null;

function loadYouTubeIframeApi() {
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }
  if (!ytApiPromise) {
    ytApiPromise = new Promise((resolve) => {
      const existingScript = document.getElementById('youtube-iframe-api');
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.id = 'youtube-iframe-api';
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      }

      const check = setInterval(() => {
        if (window.YT && window.YT.Player) {
          clearInterval(check);
          resolve(window.YT);
        }
      }, 100);
    });
  }
  return ytApiPromise;
}

export default function VideoCard({ video }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const playerRef = useRef(null);
  const containerId = useRef(`yt-player-${video.id}-${Math.random().toString(36).substring(2, 8)}`);

  useEffect(() => {
    let active = true;

    if (isPlaying) {
      loadYouTubeIframeApi().then((YT) => {
        if (!active) return;
        playerRef.current = new YT.Player(containerId.current, {
          videoId: video.id,
          playerVars: {
            autoplay: 1,
            controls: 0,
            mute: isMuted ? 1 : 0,
            rel: 0,
            playsinline: 1,
            modestbranding: 1
          },
          events: {
            onReady: (event) => {
              if (!active) return;
              event.target.playVideo();
              if (isMuted) {
                event.target.mute();
              } else {
                event.target.unMute();
              }
            },
            onStateChange: (event) => {
              if (!active) return;
              if (event.data === window.YT.PlayerState.PLAYING) {
                setIsPaused(false);
              } else if (event.data === window.YT.PlayerState.PAUSED) {
                setIsPaused(true);
              } else if (event.data === window.YT.PlayerState.ENDED) {
                setIsPlaying(false);
                setIsPaused(false);
              }
            }
          }
        });
      });
    }

    return () => {
      active = false;
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [isPlaying, video.id]);

  const handleStartPlay = (e) => {
    e.preventDefault();
    setIsPlaying(true);
    setIsPaused(false);
  };

  const handleStopPlay = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsPlaying(false);
    setIsPaused(false);
    if (playerRef.current && playerRef.current.destroy) {
      playerRef.current.destroy();
      playerRef.current = null;
    }
  };

  const togglePlayPause = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (playerRef.current) {
      if (isPaused) {
        playerRef.current.playVideo();
        setIsPaused(false);
      } else {
        playerRef.current.pauseVideo();
        setIsPaused(true);
      }
    }
  };

  const toggleMute = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (playerRef.current) {
      if (isMuted) {
        playerRef.current.unMute();
        setIsMuted(false);
      } else {
        playerRef.current.mute();
        setIsMuted(true);
      }
    } else {
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="tm-video-card">
      <div className="tm-video-viewport">
        {isPlaying ? (
          <div className="tm-video-player-container">
            <div id={containerId.current} className="tm-video-iframe-slot" />
            
            {/* Minimal On-Screen Controls */}
            <div className="tm-video-controls-overlay">
              <a
                href={video.url}
                target="_blank"
                rel="noreferrer"
                className="tm-video-ctrl-btn tm-video-yt-link"
                title="Watch on YouTube"
              >
                <span>Watch on YouTube</span>
                <ArrowUpRight size={14} />
              </a>

              <div className="tm-video-ctrl-group">
                <button
                  type="button"
                  className="tm-video-ctrl-btn"
                  onClick={togglePlayPause}
                  aria-label={isPaused ? 'Play video' : 'Pause video'}
                  title={isPaused ? 'Play' : 'Pause'}
                >
                  {isPaused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
                </button>

                <button
                  type="button"
                  className="tm-video-ctrl-btn"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>

                <button
                  type="button"
                  className="tm-video-ctrl-btn tm-video-close-btn"
                  onClick={handleStopPlay}
                  aria-label="Close player"
                  title="Close"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="tm-video-poster" onClick={handleStartPlay}>
            <img
              src={video.thumbnail || `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`}
              alt={video.title}
              onError={(e) => {
                e.target.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
              }}
            />
            <div className="tm-video-poster-shade" />

            <div className="tm-video-badge">{video.category || 'FILM'}</div>

            <button
              type="button"
              className="tm-video-play-button"
              onClick={handleStartPlay}
              aria-label={`Play ${video.title}`}
            >
              <div className="tm-video-play-icon">
                <Play size={24} fill="currentColor" />
              </div>
              <span className="tm-video-play-text">Play Video</span>
            </button>
          </div>
        )}
      </div>

      <div className="tm-video-meta">
        <div>
          <span className="tm-video-category">{video.category}</span>
          <h3 className="tm-video-title">{video.title}</h3>
        </div>
        <a
          href={video.url}
          target="_blank"
          rel="noreferrer"
          className="tm-video-ext-link"
          aria-label={`Open ${video.title} on YouTube`}
          title="Open on YouTube"
        >
          <ArrowUpRight size={20} />
        </a>
      </div>
    </div>
  );
}
