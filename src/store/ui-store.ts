import { create } from "zustand";

/** Which global panel is open. Only one at a time, so opening one closes the others. */
export type Panel = "menu" | "search" | "cart" | null;

type UiState = {
  panel: Panel;
  open: (panel: Exclude<Panel, null>) => void;
  close: () => void;
};

export const useUiStore = create<UiState>()((set) => ({
  panel: null,
  open: (panel) => set({ panel }),
  close: () => set({ panel: null }),
}));
