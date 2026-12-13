import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { HOTEL_TOUR_SCENES } from '../data/hotelData';
import { NavSection } from '../types/hotel';

interface HotelTourShowcaseProps {
  onNavigate: (section: NavSection) => void;
}

const SCENE_DURATION_MS = 4500;
const TRANSITION_MS = 900;

export const HotelTourShowcase: React.FC<HotelTourShowcaseProps> = ({ onNavigate }) => {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [streamReady, setStreamReady] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const desktopVideoRef = useRef<HTMLVideoElement | null>(null);
  const mobileVideoRef = useRef<HTMLVideoElement | null>(null);
  const loadedImagesRef = useRef<HTMLImageElement[]>([]);
  const manualJumpRef = useRef<number | null>(null);
  const isPlayingRef = useRef<boolean>(isPlaying);
  const sceneIndexRef = useRef<number>(0);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    const imgs: HTMLImageElement[] = HOTEL_TOUR_SCENES.map((scene) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = scene.image.url;
      return img;
    });
    loadedImagesRef.current = imgs;
  }, []);

  // Generate a live continuous HTML5 MediaStream video from our hospitality scenes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let stream: MediaStream | null = null;
    let startTime = performance.now();
    let elapsedPaused = 0;

    const drawCoverImage = (
      img: HTMLImageElement,
      alpha: number,
      scale: number,
      panXRatio: number,
      panYRatio: number
    ) => {
      if (!img.complete || img.naturalWidth === 0) return;
      ctx.save();
      ctx.globalAlpha = alpha;

      const cw = canvas.width;
      const ch = canvas.height;
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = cw / ch;

      let baseW = cw;
      let baseH = ch;
      if (imgAspect > canvasAspect) {
        baseH = ch;
        baseW = ch * imgAspect;
      } else {
        baseW = cw;
        baseH = cw / imgAspect;
      }

      const drawW = baseW * scale;
      const drawH = baseH * scale;
      const offsetX = (cw - drawW) * 0.5 + panXRatio * (drawW - cw) * 0.35;
      const offsetY = (ch - drawH) * 0.5 + panYRatio * (drawH - ch) * 0.35;

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
      ctx.restore();
    };

    const renderFrame = (now: number) => {
      if (manualJumpRef.current !== null) {
        elapsedPaused = manualJumpRef.current * SCENE_DURATION_MS;
        startTime = now - elapsedPaused;
        manualJumpRef.current = null;
      }

      const playing = isPlayingRef.current;
      const elapsed = playing ? now - startTime : elapsedPaused;
      if (!playing) {
        startTime = now - elapsedPaused;
      } else {
        elapsedPaused = elapsed;
      }

      const totalScenes = HOTEL_TOUR_SCENES.length;
      const totalLoopMs = totalScenes * SCENE_DURATION_MS;
      const loopPos = ((elapsed % totalLoopMs) + totalLoopMs) % totalLoopMs;

      const currentIdx = Math.floor(loopPos / SCENE_DURATION_MS);
      const nextIdx = (currentIdx + 1) % totalScenes;
      const timeInScene = loopPos % SCENE_DURATION_MS;
      const progress = timeInScene / SCENE_DURATION_MS;

      if (sceneIndexRef.current !== currentIdx) {
        sceneIndexRef.current = currentIdx;
        setSceneIndex(currentIdx);
      }

      ctx.fillStyle = '#12100E';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const currentImg = loadedImagesRef.current[currentIdx];
      const nextImg = loadedImagesRef.current[nextIdx];

      const panSign = currentIdx % 2 === 0 ? 1 : -1;
      const curScale = 1.02 + progress * 0.09;
      const curPanX = panSign * (progress - 0.5);

      if (currentImg) {
        drawCoverImage(currentImg, 1, curScale, curPanX, -0.15 * progress);
      }

      if (timeInScene > SCENE_DURATION_MS - TRANSITION_MS && nextImg) {
        const fadeProgress =
          (timeInScene - (SCENE_DURATION_MS - TRANSITION_MS)) / TRANSITION_MS;
        const nextScale = 1.02 + fadeProgress * 0.02;
        drawCoverImage(nextImg, fadeProgress, nextScale, -panSign * 0.5, 0);
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    // Pipe canvas stream directly into real <video> elements
    const captureFn = (
      canvas as HTMLCanvasElement & { captureStream?: (fps?: number) => MediaStream }
    ).captureStream;

    if (typeof captureFn === 'function') {
      try {
        stream = captureFn.call(canvas, 30);
        if (desktopVideoRef.current) {
          desktopVideoRef.current.srcObject = stream;
          desktopVideoRef.current.play().catch(() => {});
        }
        if (mobileVideoRef.current) {
          mobileVideoRef.current.srcObject = stream;
          mobileVideoRef.current.play().catch(() => {});
        }
        setStreamReady(true);
      } catch {
        setStreamReady(false);
      }
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleSelectScene = (idx: number) => {
    manualJumpRef.current = idx;
    sceneIndexRef.current = idx;
    setSceneIndex(idx);
  };

  const activeScene = HOTEL_TOUR_SCENES[sceneIndex];

  return (
    <section
      aria-labelledby="comfortable-stay-heading"
      className="bg-[#FAF8F5] pt-6 sm:pt-8 lg:pt-10 pb-2"
    >
      {/* Offscreen Master Video Synthesis Canvas (rendered without display:none so captureStream stays active) */}
      <canvas
        ref={canvasRef}
        width={1280}
        height={720}
        className="pointer-events-none fixed -left-[9999px] top-0 w-px h-px opacity-0"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* MOBILE VIEW (< lg): Tall full-bleed video with lighter, softer overlay text */}
        <div className="lg:hidden relative min-h-[470px] sm:min-h-[530px] rounded-[2px] overflow-hidden shadow-md bg-[#0E222E]">
          {/* Real HTML5 Video Background */}
          <video
            ref={mobileVideoRef}
            autoPlay
            muted
            loop
            playsInline
            poster={HOTEL_TOUR_SCENES[0].image.url}
            className="absolute inset-0 w-full h-full object-cover"
          />
          {!streamReady && (
            <img
              src={activeScene.image.url}
              alt={activeScene.image.alt}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}

          {/* Soft Top-Left Scrim so Text Reads Cleanly while Video Shines Below */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E222E]/55 via-[#0E222E]/18 to-[#12100E]/20" />

          {/* Left-Aligned Top Overlay Copy (Arranged Neatly Above the Video Focus) */}
          <div className="relative z-10 h-full min-h-[470px] sm:min-h-[530px] px-6 sm:px-8 pt-9 sm:pt-11 pb-8 flex flex-col items-start justify-start text-left text-white">
            <h2
              id="comfortable-stay-heading"
              className="font-serif text-[26px] sm:text-4xl font-normal tracking-wide text-white/90 leading-tight max-w-xs [text-wrap:balance] drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
            >
              Comfortable &amp; Luxurious Stay
            </h2>

            <p className="mt-3 text-[13px] sm:text-sm font-light leading-relaxed text-white/80 max-w-sm drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]">
              Since hotel policies regarding early check-in (generally before 2:00 pm) or late
              checkout (generally after 12:00 pm) vary by location and by hotel, please call the
              hotel directly prior to your arrival to make any necessary arrangements.
            </p>

            <button
              type="button"
              onClick={() => onNavigate('rooms')}
              className="mt-5 px-6 py-3 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#B45309] hover:to-[#92400E] text-white text-[11px] font-semibold tracking-[0.16em] uppercase rounded-[2px] shadow-sm transition-all duration-200 cursor-pointer"
            >
              View Accommodations
            </button>
          </div>
        </div>

        {/* LARGE SCREEN VIEW (lg+): Clean Left Policy Card + Large 8-Column Cinema HTML5 Video */}
        <div className="hidden lg:grid lg:grid-cols-12 items-stretch border border-[#12100E]/12 bg-[#12100E] text-[#FAF8F5] rounded-[2px] overflow-hidden shadow-[0_14px_38px_rgba(18,16,14,0.12)]">
          {/* Left Column (4 cols): Focused Clean Text Aligned Top-Left */}
          <div className="lg:col-span-4 p-8 xl:p-10 flex flex-col items-start justify-start text-left bg-gradient-to-br from-[#12100E] via-[#181310] to-[#1E1612]">
            <h2 className="font-serif text-3xl xl:text-[34px] font-normal text-white/95 leading-[1.18] [text-wrap:balance]">
              Comfortable &amp; Luxurious Stay
            </h2>

            <p className="mt-5 text-sm leading-relaxed font-light text-[#FAF8F5]/80">
              Since hotel policies regarding early check-in (generally before 2:00 pm) or late
              checkout (generally after 12:00 pm) vary by location and by hotel, please call the
              hotel directly prior to your arrival to make any necessary arrangements.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onNavigate('rooms')}
                className="px-7 py-3.5 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#B45309] hover:to-[#92400E] text-white text-xs font-semibold tracking-[0.16em] uppercase rounded-[2px] shadow-sm transition-all duration-200 whitespace-nowrap cursor-pointer"
              >
                View Accommodations
              </button>
            </div>
          </div>

          {/* Right Column (8 cols): Extra-Large Direct HTML5 Video Player */}
          <div className="lg:col-span-8 relative lg:min-h-[510px] xl:min-h-[580px] overflow-hidden bg-[#0E0C0A]">
            <video
              ref={desktopVideoRef}
              autoPlay
              muted
              loop
              playsInline
              poster={HOTEL_TOUR_SCENES[0].image.url}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {!streamReady && (
              <img
                src={activeScene.image.url}
                alt={activeScene.image.alt}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#12100E]/75 to-transparent" />

            {/* Minimal Bottom Timeline + Play/Pause */}
            <div className="absolute inset-x-0 bottom-0 z-20 px-6 pb-5 pt-3 flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-white/85">
                  {activeScene.title}
                </span>

                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Pause hotel tour video' : 'Play hotel tour video'}
                  className="w-9 h-9 rounded-full bg-[#12100E]/65 hover:bg-[#C89D54] text-white hover:text-[#12100E] border border-white/25 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                </button>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {HOTEL_TOUR_SCENES.map((scene, idx) => {
                  const isActive = idx === sceneIndex;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => handleSelectScene(idx)}
                      className="text-left group cursor-pointer focus-visible:outline-none py-1"
                      aria-label={`Play ${scene.shortLabel} scene`}
                    >
                      <div
                        className={`h-[3px] w-full transition-colors ${
                          isActive ? 'bg-[#E2B969]' : 'bg-white/35 group-hover:bg-white/70'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
