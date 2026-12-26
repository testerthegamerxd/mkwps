import { useEffect, useState } from 'react';
import { ExternalLink, Play, Volume2, VolumeX } from 'lucide-react';
import {
  KART_GAMES,
  getStoredLastPlayed,
  getStoredSoundEnabled,
  setStoredLastPlayed,
  setStoredSoundEnabled,
  type GameId,
} from './data/games';
import { GameArtwork } from './components/GameArtwork';
import { GamePlayer } from './components/GamePlayer';
import { playBackTone, playLaunchTone, playSelectTone } from './utils/sound';

const CONTROLS_LIST = [
  { keys: '1 / 2', label: 'Launch Wii or Double Dash directly from the menu' },
  { keys: '← / →', label: 'Highlight a game card, then press Enter to play' },
  { keys: 'F', label: 'Toggle fullscreen mode while in the player toolbar' },
  { keys: 'Esc', label: 'Return to the menu from the game player' },
];

export default function App() {
  const [selectedId, setSelectedId] = useState<GameId>(() => getStoredLastPlayed() ?? 'mkw');
  const [activeGameId, setActiveGameId] = useState<GameId | null>(null);
  const [lastPlayedId, setLastPlayedId] = useState<GameId | null>(() => getStoredLastPlayed());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => getStoredSoundEnabled());

  const activeGame = activeGameId
    ? KART_GAMES.find((game) => game.id === activeGameId) ?? null
    : null;

  const quickLaunchGame =
    KART_GAMES.find((game) => game.id === (lastPlayedId ?? selectedId)) ?? KART_GAMES[0];

  const handleLaunch = (id: GameId) => {
    playLaunchTone(soundEnabled);
    setSelectedId(id);
    setLastPlayedId(id);
    setStoredLastPlayed(id);
    setActiveGameId(id);
  };

  const handleBackToMenu = () => {
    playBackTone(soundEnabled);
    setActiveGameId(null);
  };

  const handleSwitchGame = (id: GameId) => {
    playSelectTone(soundEnabled);
    setSelectedId(id);
    setLastPlayedId(id);
    setStoredLastPlayed(id);
    setActiveGameId(id);
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    setStoredSoundEnabled(next);
    if (next) {
      playSelectTone(true);
    }
  };

  useEffect(() => {
    if (activeGameId) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (event.key === '1') {
        event.preventDefault();
        handleLaunch('mkw');
      } else if (event.key === '2') {
        event.preventDefault();
        handleLaunch('mkdd');
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        setSelectedId((prev) => {
          const next = prev === 'mkw' ? 'mkdd' : 'mkw';
          playSelectTone(soundEnabled);
          return next;
        });
      } else if (event.key === 'Enter' && target?.tagName !== 'BUTTON' && target?.tagName !== 'A') {
        event.preventDefault();
        handleLaunch(selectedId);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  if (activeGame) {
    return (
      <GamePlayer
        game={activeGame}
        onBack={handleBackToMenu}
        onSwitchGame={handleSwitchGame}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0f1217] text-[#f3f5f8] asphalt-grid flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#0f1217]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          <a
            href="#games"
            className="font-display text-lg font-extrabold italic tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded-sm"
          >
            Web Portted Mario Karts
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300"
          >
            <a
              href="#games"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white underline-offset-4 hover:underline"
            >
              Games
            </a>
            <a
              href="#controls"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white underline-offset-4 hover:underline"
            >
              Controls
            </a>
            <a
              href="#about"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white underline-offset-4 hover:underline"
            >
              About
            </a>
          </nav>

          <button
            type="button"
            onClick={() => handleLaunch(quickLaunchGame.id)}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-rose-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-rose-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f1217] whitespace-nowrap"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>{lastPlayedId ? `Play ${quickLaunchGame.shortTitle}` : 'Quick Play'}</span>
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* Game Selection Menu */}
        <section id="games" className="mx-auto max-w-6xl px-6 pt-12 pb-16 sm:pt-14">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <h1
                className="font-display font-extrabold tracking-tight text-white"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.25rem)', lineHeight: 1.08, textWrap: 'balance' }}
              >
                Choose your Mario Kart port
              </h1>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                Select either attached HTML file below to launch it in a clean full-screen browser player.
              </p>
            </div>

            <button
              type="button"
              onClick={handleToggleSound}
              className="inline-flex h-10 w-fit shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-[#171b22] px-3.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 whitespace-nowrap"
              aria-pressed={soundEnabled}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              )}
              <span>{soundEnabled ? 'Menu Sound On' : 'Menu Sound Off'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 items-stretch">
            {KART_GAMES.map((game) => {
              const isSelected = selectedId === game.id;
              const isLastPlayed = lastPlayedId === game.id;
              return (
                <article
                  key={game.id}
                  onMouseEnter={() => setSelectedId(game.id)}
                  className={`group flex flex-col overflow-hidden rounded-xl border bg-[#171b22] transition-all duration-200 ease-out ${
                    isSelected
                      ? 'border-white/25 -translate-y-0.5'
                      : 'border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleLaunch(game.id)}
                    className="block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-rose-500"
                    aria-label={`Launch ${game.title}`}
                  >
                    <GameArtwork gameId={game.id} active={isSelected} />
                  </button>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400 tabular-nums">
                      <span>{game.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{game.platform}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-slate-300">{game.fileName}</span>
                      {isLastPlayed && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-rose-400 font-medium">Last played</span>
                        </>
                      )}
                    </div>

                    <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                      {game.title}
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {game.summary}
                    </p>

                    <p className="mt-3 text-xs text-slate-400">{game.highlights}</p>

                    <div className="mt-auto pt-6 flex items-center justify-between gap-4 border-t border-white/[0.07]">
                      <button
                        type="button"
                        onClick={() => handleLaunch(game.id)}
                        className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                          isSelected
                            ? 'bg-rose-600 text-white hover:bg-rose-500'
                            : 'bg-white/10 text-white hover:bg-rose-600'
                        }`}
                      >
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Play Game</span>
                      </button>

                      <div className="flex items-center gap-4">
                        <span className="hidden sm:inline font-mono text-xs text-slate-400">
                          Key {game.keyHint}
                        </span>
                        <a
                          href={game.htmlPath}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-10 items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded-sm"
                        >
                          <span>Open File</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Controls Section */}
        <section id="controls" className="border-t border-white/[0.08] py-14">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white">
              Menu &amp; Player Shortcuts
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Use the mouse or keyboard to jump between ports. Once a game loads, click inside its window to send controls directly to the game.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {CONTROLS_LIST.map((item) => (
                <div
                  key={item.keys}
                  className="border-t border-white/10 pt-4 flex flex-col gap-2"
                >
                  <kbd className="w-fit font-mono text-sm font-semibold text-white bg-[#171b22] border border-white/15 rounded px-2.5 py-1">
                    {item.keys}
                  </kbd>
                  <p className="text-sm leading-relaxed text-slate-300">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="border-t border-white/[0.08] py-14">
          <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="md:col-span-1">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                About These Files
              </h2>
            </div>
            <div className="md:col-span-2 space-y-3 text-sm leading-relaxed text-slate-300 max-w-2xl">
              <p>
                This menu loads your two attached HTML wrappers directly inside a full-screen frame:
                <span className="font-mono text-slate-200"> mkw_5b9d2b81.html</span> for Mario Kart Wii and
                <span className="font-mono text-slate-200"> mkdd_ad05d3de.html</span> for Mario Kart: Double Dash!!.
              </p>
              <p>
                If your browser or network blocks embedded external content inside the frame, use the{' '}
                <span className="text-white font-medium">Open File</span> link on either card or in the player toolbar to open the HTML file directly in its own tab.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08] bg-[#0c0f14]">
        <div className="checker-strip h-1.5 w-full opacity-45" aria-hidden="true" />
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>Web Portted Mario Karts</span>
          <span>2 attached HTML ports · Local browser menu</span>
        </div>
      </footer>
    </div>
  );
}
