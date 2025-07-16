
"use client";

import { createContext, useState, useEffect, ReactNode, useCallback } from "react";
import { useAuth } from "@/hooks/use-auth";
import { db } from "@/lib/firebase";
import { doc, getDoc, setDoc, onSnapshot } from "firebase/firestore";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: 'Roti' | 'Kue' | 'Pastri';
}

export interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { user } = useAuth();

  const getLocalStorageCart = () => {
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem('cartItems');
      return savedCart ? JSON.parse(savedCart) : [];
    }
    return [];
  };

  const syncCartToFirestore = async (items: CartItem[]) => {
    if (user) {
      const cartRef = doc(db, 'carts', user.uid);
      await setDoc(cartRef, { items });
    }
  };

  useEffect(() => {
    if (user) {
      const cartRef = doc(db, 'carts', user.uid);
      const unsubscribe = onSnapshot(cartRef, (doc) => {
        if (doc.exists()) {
          const data = doc.data();
          setCartItems(data.items || []);
        } else {
          // If no cart in firestore, check local storage and sync it up
          const localCart = getLocalStorageCart();
          if (localCart.length > 0) {
            setCartItems(localCart);
            syncCartToFirestore(localCart);
          } else {
            setCartItems([]);
          }
        }
      });
      return () => unsubscribe();
    } else {
      setCartItems(getLocalStorageCart());
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  useEffect(() => {
    if (!user && typeof window !== 'undefined') {
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }
  }, [cartItems, user]);

  const addToCart = (product: Product) => {
    setCartItems((prevItems) => {
      let newItems;
      const itemInCart = prevItems.find((item) => item.id === product.id);
      if (itemInCart) {
        newItems = prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        newItems = [...prevItems, { ...product, quantity: 1 }];
      }
      if (user) syncCartToFirestore(newItems);
      return newItems;
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems((prevItems) => {
      const newItems = prevItems.filter((item) => item.id !== productId);
      if (user) syncCartToFirestore(newItems);
      return newItems;
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setCartItems((prevItems) => {
      let newItems;
      if (quantity <= 0) {
        newItems = prevItems.filter((item) => item.id !== productId);
      } else {
        newItems = prevItems.map((item) =>
          item.id === productId ? { ...item, quantity } : item
        );
      }
      if (user) syncCartToFirestore(newItems);
      return newItems;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    if (user) syncCartToFirestore([]);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
