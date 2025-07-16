
"use client";

import { createContext, useState, useEffect, ReactNode, useCallback } from "react";
import { useAuth } from "@/hooks/use-auth";
import { db } from "@/lib/firebase";
import { doc, setDoc, onSnapshot } from "firebase/firestore";

interface FavoriteContextType {
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
}

export const FavoriteContext = createContext<FavoriteContextType | undefined>(undefined);

export const FavoriteProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const { user } = useAuth();

  const getLocalFavorites = () => {
    if (typeof window !== 'undefined') {
      const savedFavorites = localStorage.getItem('favorites');
      return savedFavorites ? JSON.parse(savedFavorites) : [];
    }
    return [];
  };

  const syncFavoritesToFirestore = async (newFavorites: string[]) => {
    if (user) {
      const favRef = doc(db, 'favorites', user.uid);
      await setDoc(favRef, { productIds: newFavorites });
    }
  };

  useEffect(() => {
    if (user) {
      const favRef = doc(db, 'favorites', user.uid);
      const unsubscribe = onSnapshot(favRef, (doc) => {
        if (doc.exists()) {
          setFavorites(doc.data().productIds || []);
        } else {
          const localFavorites = getLocalFavorites();
          if (localFavorites.length > 0) {
            setFavorites(localFavorites);
            syncFavoritesToFirestore(localFavorites);
          } else {
            setFavorites([]);
          }
        }
      });
      return () => unsubscribe();
    } else {
      setFavorites(getLocalFavorites());
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  useEffect(() => {
    if (!user && typeof window !== 'undefined') {
      localStorage.setItem('favorites', JSON.stringify(favorites));
    }
  }, [favorites, user]);

  const toggleFavorite = (productId: string) => {
    setFavorites((prevFavorites) => {
      let newFavorites;
      if (prevFavorites.includes(productId)) {
        newFavorites = prevFavorites.filter((id) => id !== productId);
      } else {
        newFavorites = [...prevFavorites, productId];
      }
      if (user) syncFavoritesToFirestore(newFavorites);
      return newFavorites;
    });
  };

  const isFavorite = (productId: string) => {
    return favorites.includes(productId);
  };

  return (
    <FavoriteContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoriteContext.Provider>
  );
};
