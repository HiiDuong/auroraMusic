import { create } from "zustand";

interface PlayerState {
  queue: string[];
  currentSongId?: string;
  isPlaying: boolean;
  setQueue: (songIds: string[]) => void;
  playSong: (songId: string) => void;
  toggle: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  queue: [],
  currentSongId: undefined,
  isPlaying: false,
  setQueue: (songIds) => set({ queue: songIds }),
  playSong: (songId) => set({ currentSongId: songId, isPlaying: true }),
  toggle: () => set((state) => ({ isPlaying: !state.isPlaying }))
}));
