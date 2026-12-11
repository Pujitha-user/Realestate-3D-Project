"use client";

import { create } from "zustand";

export type AppStep = "hero" | "floors" | "floor" | "plan" | "tour";
export type LightingTheme = "day" | "sunset" | "night";

type AppState = {
  step: AppStep;
  selectedFloor: number | null;
  selectedApartmentId: string | null;
  lighting: LightingTheme;
  bookingOpen: boolean;
  setStep: (step: AppStep) => void;
  setSelectedFloor: (floor: number | null) => void;
  setSelectedApartmentId: (apartmentId: string | null) => void;
  setLighting: (lighting: LightingTheme) => void;
  setBookingOpen: (open: boolean) => void;
};

export const useAppStore = create<AppState>((set) => ({
  step: "hero",
  selectedFloor: null,
  selectedApartmentId: null,
  lighting: "day",
  bookingOpen: false,
  setStep: (step) => set({ step }),
  setSelectedFloor: (selectedFloor) => set({ selectedFloor }),
  setSelectedApartmentId: (selectedApartmentId) => set({ selectedApartmentId }),
  setLighting: (lighting) => set({ lighting }),
  setBookingOpen: (bookingOpen) => set({ bookingOpen }),
}));
