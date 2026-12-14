import { create } from "zustand";

interface AudioState {
  activePlayerId: string | null;
  setActivePlayer: (id: string | null) => void;
}

export const useAudioStore = create<AudioState>((set) => ({
  activePlayerId: null,
  setActivePlayer: (id) => set({ activePlayerId: id }),
}));
