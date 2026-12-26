import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ExternalLink, Maximize2, Minimize2, RotateCw } from 'lucide-react';
import { KART_GAMES, type GameId, type KartGame } from '../data/games';

interface GamePlayerProps {
  game: KartGame;
  onBack: () => void;
  onSwitchGame: (id: GameId) => void;
}

export function GamePlayer({ game, onBack, onSwitchGame }: GamePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [game.id, reloadNonce]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.fullscreenElement) {
        onBack();
      } else if ((event.key === 'f' || event.key === 'F') && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  const handleReload = () => {
    setIsLoading(true);
    setReloadNonce((n) => n + 1);
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col bg-[#0a0c10] text-slate-100"
      role="region"
      aria-label={`${game.title} player`}
    >
      <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#12161d] px-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-white/12 bg-white/5 px-2.5 text-xs font-medium text-slate-100 transition-colors hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Menu</span>
          </button>

          <span className="truncate font-display text-sm font-bold tracking-tight text-white">
            {game.title}
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1 rounded-md bg-black/35 p-0.5 border border-white/10 shrink-0">
          {KART_GAMES.map((item) => {
            const active = item.id === game.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (!active) onSwitchGame(item.id);
                }}
                aria-pressed={active}
                className={`cursor-pointer rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                  active
                    ? 'bg-rose-600 text-white'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.shortTitle}
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={handleReload}
            className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 whitespace-nowrap"
            title="Reload game"
          >
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Reload</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 whitespace-nowrap"
            title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden md:inline">{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
          </button>

          <a
            href={game.htmlPath}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 whitespace-nowrap"
            title="Open HTML file directly"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">Open File</span>
          </a>
        </div>
      </div>

      <div className="relative flex-1 bg-black">
        <iframe
          key={`${game.id}-${reloadNonce}`}
          src={game.htmlPath}
          title={game.title}
          className="h-full w-full border-0 bg-black"
          allowFullScreen
          allow="fullscreen; autoplay; gamepad; keyboard-map; accelerometer; gyroscope"
          onLoad={() => setIsLoading(false)}
        />

        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#0b0e14]/95 transition-opacity duration-200">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-rose-500" />
            <div className="text-center">
              <p className="font-display text-base font-bold text-white">
                Loading {game.title}
              </p>
              <p className="mt-1 font-mono text-xs text-slate-400">{game.fileName}</p>
            </div>
            <div className="mt-1 flex items-center gap-3">
              <button
                type="button"
                onClick={onBack}
                className="cursor-pointer rounded-md border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/12 whitespace-nowrap"
              >
                Cancel
              </button>
              <a
                href={game.htmlPath}
                target="_blank"
                rel="noreferrer"
                className="rounded-md bg-rose-600 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-rose-500 whitespace-nowrap"
              >
                Open Directly
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
