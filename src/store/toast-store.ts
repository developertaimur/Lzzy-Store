import { create } from "zustand";

export type Toast = {
  id: number;
  message: string;
  /** Optional link or button shown in the toast, e.g. "View cart" or "Undo". */
  action?: { label: string; href?: string; onClick?: () => void };
  tone?: "default" | "success" | "error";
};

type ToastState = {
  toasts: Toast[];
  show: (toast: Omit<Toast, "id">, durationMs?: number) => number;
  dismiss: (id: number) => void;
};

let nextId = 1;
const timers = new Map<number, ReturnType<typeof setTimeout>>();

/** Small queue of status messages (max 3 visible), announced through an aria-live region. */
export const useToastStore = create<ToastState>()((set, get) => ({
  toasts: [],
  show: (toast, durationMs) => {
    const id = nextId++;
    set({ toasts: [...get().toasts, { ...toast, id }].slice(-3) });
    const duration = durationMs ?? (toast.action ? 6000 : 3500);
    timers.set(
      id,
      setTimeout(() => get().dismiss(id), duration),
    );
    return id;
  },
  dismiss: (id) => {
    clearTimeout(timers.get(id));
    timers.delete(id);
    set({ toasts: get().toasts.filter((t) => t.id !== id) });
  },
}));

/** Shortcut usable outside React components. */
export const toast = (message: string, options: Omit<Toast, "id" | "message"> = {}, durationMs?: number) =>
  useToastStore.getState().show({ message, ...options }, durationMs);
