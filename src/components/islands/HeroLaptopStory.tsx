import React, { useEffect, useRef, useState } from 'react';
import { IconSvg } from '../IconSvg';

const FRAMES = [
  { id: 1, label: 'Files scattered' },
  { id: 2, label: 'Search bar types' },
  { id: 3, label: '3 cards slide in' },
  { id: 4, label: 'Voice mic overlay' },
] as const;

export const HeroLaptopStory: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState<number>(3);
  const [tilt, setTilt] = useState<{ rx: number; ry: number; px: number; py: number }>({
    rx: 0,
    ry: 0,
    px: 0,
    py: 0,
  });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isTabHidden, setIsTabHidden] = useState(false);

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqTouch = window.matchMedia('(pointer: coarse)');
    setReducedMotion(mqMotion.matches);
    setIsTouch(mqTouch.matches);

    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const onTouchChange = (e: MediaQueryListEvent) => setIsTouch(e.matches);
    mqMotion.addEventListener('change', onMotionChange);
    mqTouch.addEventListener('change', onTouchChange);

    const onVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      mqMotion.removeEventListener('change', onMotionChange);
      mqTouch.removeEventListener('change', onTouchChange);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsVisible(entry.isIntersecting));
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !isVisible || isTabHidden) return;

    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
      if (progress < 0.25) setFrame(1);
      else if (progress < 0.45) setFrame(2);
      else if (progress < 0.72) setFrame(3);
      else setFrame(4);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reducedMotion, isVisible, isTabHidden]);

  const disable3D = reducedMotion || isTouch;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disable3D || isTabHidden) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 16).toFixed(2)), // up to 8 deg
      ry: Number((nx * 16).toFixed(2)),  // up to 8 deg
      px: Number((nx * 18).toFixed(1)),
      py: Number((ny * 14).toFixed(1)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
  };

  const laptopTransform = disable3D
    ? 'none'
    : `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="lg:col-span-7 relative py-4 select-none"
    >
      {/* Layer 1 Floating Mini Window: PDF (Top Left) */}
      <div
        style={{
          transform: disable3D ? 'none' : `translate3d(${tilt.px * 0.6}px, ${tilt.py * 0.6}px, 0)`,
        }}
        className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-DEFAULT bg-surface-container/90 backdrop-blur-md border border-surface-container shadow-[0_14px_28px_-8px_rgba(37,99,235,0.28)] absolute -top-2 left-2 z-20 transition-transform duration-150 ease-out"
      >
        <span className="w-7 h-7 rounded-sm bg-blue-tint text-accent-blue flex items-center justify-center">
          <IconSvg name="picture_as_pdf" className="text-body-md" />
        </span>
        <span className="font-label text-label-sm text-on-surface">pricing.pdf</span>
      </div>

      {/* Layer 2 Floating Mini Window: Image (Top Right) */}
      <div
        style={{
          transform: disable3D ? 'none' : `translate3d(${tilt.px * -0.9}px, ${tilt.py * 0.8}px, 0)`,
        }}
        className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-DEFAULT bg-surface-container/90 backdrop-blur-md border border-surface-container shadow-[0_14px_28px_-8px_rgba(109,74,255,0.28)] absolute top-4 right-0 z-20 transition-transform duration-150 ease-out"
      >
        <span className="w-7 h-7 rounded-sm bg-purple-tint text-accent-purple flex items-center justify-center">
          <IconSvg name="image" className="text-body-md" />
        </span>
        <span className="font-label text-label-sm text-on-surface">bill.jpg</span>
      </div>

      {/* Layer 3 Floating Mini Window: 49% match pill + Notes (Bottom Right) */}
      <div
        style={{
          transform: disable3D ? 'none' : `translate3d(${tilt.px * 1.1}px, ${tilt.py * -0.9}px, 0)`,
        }}
        className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-full bg-surface-container/95 border border-surface-container shadow-[0_14px_28px_-8px_rgba(22,163,74,0.28)] absolute bottom-14 right-2 z-20 transition-transform duration-150 ease-out"
      >
        <span className="w-6 h-6 rounded-full bg-green-tint text-green-text flex items-center justify-center">
          <IconSvg name="description" className="text-label-sm" />
        </span>
        <span className="font-label text-label-sm text-on-surface tabular-nums">49% match</span>
      </div>

      {/* Layer 2 Floating Mic Bubble (Bottom Left) */}
      <div
        style={{
          transform: disable3D ? 'none' : `translate3d(${tilt.px * -0.7}px, ${tilt.py * -0.7}px, 0)`,
        }}
        className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-full bg-app-card text-app-on-surface border border-outline/40 shadow-[0_14px_28px_-8px_rgba(109,74,255,0.4)] absolute bottom-16 left-0 z-20 transition-transform duration-150 ease-out"
      >
        <IconSvg name="mic" className="text-app-purple text-body-md" />
        <span className="font-label text-label-sm">Hold Alt</span>
      </div>

      {/* 3D Laptop Chassis */}
      <div
        style={{ transform: laptopTransform }}
        className="mx-auto max-w-xl transition-transform duration-200 ease-out will-change-transform"
      >
        {/* Hinged Lid */}
        <div className="rounded-t-xl p-3 bg-gradient-to-b from-surface-container-highest to-outline shadow-[0_24px_48px_-14px_rgba(15,23,42,0.22)] border border-surface-container">
          {/* Light Windows Desktop Screen inside Laptop */}
          <div className="relative rounded-md bg-gradient-to-br from-surface to-surface-end p-4 flex flex-col gap-3 min-h-[280px] justify-between overflow-hidden">
            <div className="flex items-center justify-between text-label-sm text-on-surface-muted">
              <span>Light desktop + dark app</span>
              <span className="font-mono text-label-sm">Ctrl+Shift+Space</span>
            </div>

            {/* Frame 1: Files scattered */}
            {frame === 1 && (
              <div className="grid grid-cols-3 gap-2 py-4 opacity-95 transition-opacity duration-200">
                <div className="rounded bg-surface-container/90 p-2 border border-outline-subtle text-center text-label-sm text-on-surface truncate">
                  Screenshot (482).png
                </div>
                <div className="rounded bg-surface-container/90 p-2 border border-outline-subtle text-center text-label-sm text-on-surface truncate">
                  pricing_plan.pdf
                </div>
                <div className="rounded bg-surface-container/90 p-2 border border-outline-subtle text-center text-label-sm text-on-surface truncate">
                  rag_notes.md
                </div>
                <div className="rounded bg-surface-container/90 p-2 border border-outline-subtle text-center text-label-sm text-on-surface truncate">
                  bill_march.jpg
                </div>
                <div className="rounded bg-surface-container/90 p-2 border border-outline-subtle text-center text-label-sm text-on-surface truncate">
                  resume.pdf
                </div>
                <div className="rounded bg-surface-container/90 p-2 border border-outline-subtle text-center text-label-sm text-on-surface truncate">
                  expenses.csv
                </div>
              </div>
            )}

            {/* Frame 3 or 4: 3 Dark Result Cards Stacked on Left Edge */}
            {(frame === 3 || frame === 4) && (
              <div className="flex flex-col gap-2 max-w-sm transition-all duration-200">
                <div className="rounded-md bg-app-card p-3 border border-app-purple/50 shadow-md">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-app-on-surface truncate">Screenshot (482).png</span>
                    <span className="px-2 py-0.5 rounded-full bg-app-card-high text-app-on-surface font-label text-label-sm tabular-nums">
                      78% match
                    </span>
                  </div>
                  <div className="w-full h-1 rounded-full bg-app-card-high my-1.5">
                    <div className="h-full w-4/5 rounded-full bg-app-purple"></div>
                  </div>
                  <p className="text-label-sm text-app-muted">Speech to text settings page.</p>
                  <div className="flex items-center justify-between pt-1.5 text-label-sm">
                    <span className="text-app-muted">Pictures</span>
                    <span className="flex gap-1.5">
                      <span className="px-2 py-0.5 rounded-full bg-primary text-on-primary">Open</span>
                      <span className="px-2 py-0.5 rounded-full bg-app-card-high text-app-on-surface">Show</span>
                    </span>
                  </div>
                </div>

                <div className="rounded-md bg-app-card p-3 border border-app-blue/50 shadow-md">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-app-on-surface truncate">pricing_plan.pdf</span>
                    <span className="px-2 py-0.5 rounded-full bg-app-card-high text-app-on-surface font-label text-label-sm tabular-nums">
                      49% match
                    </span>
                  </div>
                  <div className="w-full h-1 rounded-full bg-app-card-high my-1.5">
                    <div className="h-full w-1/2 rounded-full bg-app-blue"></div>
                  </div>
                  <p className="text-label-sm text-app-muted">Monthly plan prices and tiers.</p>
                </div>

                <div className="rounded-md bg-app-card p-3 border border-app-green/50 shadow-md">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-app-on-surface truncate">rag_notes.md</span>
                    <span className="px-2 py-0.5 rounded-full bg-app-card-high text-app-on-surface font-label text-label-sm tabular-nums">
                      44% match
                    </span>
                  </div>
                  <div className="w-full h-1 rounded-full bg-app-card-high my-1.5">
                    <div className="h-full w-2/5 rounded-full bg-app-green"></div>
                  </div>
                  <p className="text-label-sm text-app-muted">Notes on corrective retrieval.</p>
                </div>
              </div>
            )}

            {/* Frame 4: Glowing Microphone Overlay */}
            {frame === 4 && (
              <div className="rounded-md bg-app-surface/95 border border-app-purple/60 p-3 flex items-center gap-3 shadow-[0_0_24px_rgba(124,92,255,0.35)]">
                <span className="w-9 h-9 rounded-full bg-gradient-to-br from-app-purple to-app-blue text-on-primary flex items-center justify-center shrink-0">
                  <IconSvg name="mic" className="text-body-md" />
                </span>
                <div className="min-w-0">
                  <p className="text-label-sm text-app-on-surface font-label">Listening…</p>
                  <p className="text-label-sm text-app-muted opacity-75 truncate">“open my speech to text screenshot”</p>
                </div>
              </div>
            )}

            {/* Dark Search Bar at Bottom Center */}
            <div className="mx-auto w-full max-w-xs rounded-full bg-app-card px-4 py-2 border border-app-blue/50 flex items-center justify-between shadow-lg">
              <span className="text-label-sm text-app-on-surface truncate">
                {frame === 1 ? 'Ctrl+Shift+Space to search…' : 'speech to text page'}
              </span>
              <IconSvg name="mic" className="text-app-purple text-body-md" />
            </div>
          </div>
        </div>

        {/* Aluminum Laptop Base + Soft Floor Shadow */}
        <div className="h-4 mx-auto w-[106%] -ml-[3%] rounded-b-xl bg-gradient-to-b from-surface-container to-outline shadow-[0_18px_36px_-10px_rgba(15,23,42,0.28)]"></div>
      </div>

      {/* Interactive Story Frame Selector */}
      <div className="flex flex-wrap justify-center gap-1.5 mt-4" role="group" aria-label="Laptop story frames">
        {FRAMES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFrame(item.id)}
            aria-pressed={frame === item.id}
            className={`px-3 py-1 rounded-full font-label text-label-sm border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
              frame === item.id
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-surface-container/80 text-on-surface-muted border-outline-subtle hover:text-on-surface'
            }`}
          >
            {item.id}. {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};
