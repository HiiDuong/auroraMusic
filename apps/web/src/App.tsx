import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { apiClient } from "./api/client";
import { usePlayerStore } from "./store/usePlayerStore";

type Song = {
  _id: string;
  title: string;
  artistName: string;
  coverUrl?: string;
  moods: string[];
  likes: number;
};

const moodOptions = ["happy", "sad", "chill", "gym", "study"];

function App() {
  const [trendingSongs, setTrendingSongs] = useState<Song[]>([]);
  const [selectedMood, setSelectedMood] = useState("chill");
  const [loading, setLoading] = useState(true);
  const { currentSongId, isPlaying, playSong, toggle } = usePlayerStore();

  useEffect(() => {
    async function loadHomeData() {
      try {
        const { data } = await apiClient.get<Song[]>("/music/trending");
        setTrendingSongs(data);
      } finally {
        setLoading(false);
      }
    }

    loadHomeData();
  }, []);

  const currentSong = useMemo(
    () => trendingSongs.find((song) => song._id === currentSongId) ?? trendingSongs[0],
    [currentSongId, trendingSongs]
  );

  return (
    <div className="aurora-bg min-h-screen text-white">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
        <h1 className="text-2xl font-bold tracking-wide">Aurora Music</h1>
        <button className="glass-btn">Upgrade Creator</button>
      </header>

      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 pb-28 lg:grid-cols-[2fr_1fr]">
        <section className="glass-panel p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Trending Songs</h2>
            <div className="flex flex-wrap gap-2">
              {moodOptions.map((mood) => (
                <button
                  key={mood}
                  onClick={() => setSelectedMood(mood)}
                  className={`chip ${selectedMood === mood ? "chip-active" : ""}`}
                >
                  {mood}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {loading
              ? Array.from({ length: 6 }).map((_, idx) => <div key={idx} className="skeleton h-36 rounded-2xl" />)
              : trendingSongs.map((song, idx) => (
                  <motion.button
                    key={song._id}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="glass-card text-left"
                    onClick={() => playSong(song._id)}
                  >
                    <div className="text-xs text-cyan-300">#{idx + 1}</div>
                    <h3 className="mt-2 text-base font-semibold">{song.title}</h3>
                    <p className="text-sm text-zinc-300">{song.artistName}</p>
                    <p className="mt-3 text-xs text-zinc-400">
                      {song.moods.join(" • ")} · {song.likes} likes
                    </p>
                  </motion.button>
                ))}
          </div>
        </section>

        <section className="glass-panel p-5">
          <h2 className="mb-3 text-lg font-semibold">Now Playing</h2>
          <div className="relative mx-auto mb-4 h-52 w-52 rounded-full border border-cyan-400/40 bg-gradient-to-br from-fuchsia-500/30 to-cyan-500/20">
            <motion.div
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 12, ease: "linear" }}
              className="absolute inset-4 rounded-full border border-fuchsia-300/50"
            />
          </div>
          <h3 className="text-lg font-semibold">{currentSong?.title ?? "Select a song"}</h3>
          <p className="text-sm text-zinc-300">{currentSong?.artistName ?? "Aurora Artist"}</p>
          <button className="mt-4 w-full glass-btn" onClick={toggle}>
            {isPlaying ? "Pause" : "Play"}
          </button>
          <div className="mt-4 text-xs text-zinc-400">Lyrics realtime, waveform, equalizer and crossfade ready for next iteration.</div>
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 border-t border-white/10 bg-black/50 px-6 py-3 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between text-sm text-zinc-300">
          <span>Mini Player · Queue · Background Playback</span>
          <span>Mode: Dark Neon Glass</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
