
"use client";

import { useContext } from "react";
import { FavoriteContext } from "@/context/favorite-provider";

export const useFavorites = () => {
  const context = useContext(FavoriteContext);
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoriteProvider");
  }
  return context;
};
