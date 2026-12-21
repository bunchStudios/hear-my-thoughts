"use client"

import { create } from "zustand"

type SearchState = { isOpen: boolean; setOpen: (open: boolean) => void }

export const useSearchStore = create<SearchState>()((set) => ({
  isOpen: false,
  setOpen: (isOpen) => set({ isOpen }),
}))
