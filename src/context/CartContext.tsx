import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import type { ReactNode } from "react";
import type { Product } from "../types/Product";
import type { CartItem } from "../types/CartItem";

// Define the Context type
interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  increaseQuantity: (id: number) => void;
  decreaseQuantity: (id: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

// Create Context
const CartContext = createContext<CartContextType | undefined>(
  undefined
);

// Define Provider props
interface CartProviderProps {
  children: ReactNode;
}

// Create Provider
export function CartProvider({ children }: CartProviderProps) {

  // Initialize cart from localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem("shopease-cart");

      if (!savedCart) return [];

      const parsed: unknown = JSON.parse(savedCart);

      if (!Array.isArray(parsed)) return [];

      return parsed.filter((item): item is CartItem => {
        if (typeof item !== "object" || item === null) {
          return false;
        }

        const product = item as Partial<CartItem>;

        return (
          typeof product.id === "number" &&
          typeof product.name === "string" &&
          typeof product.price === "number" &&
          Number.isFinite(product.price) &&
          product.price >= 0 &&
          typeof product.category === "string" &&
          typeof product.image === "string" &&
          typeof product.rating === "number" &&
          Number.isFinite(product.rating) &&
          typeof product.quantity === "number" &&
          Number.isSafeInteger(product.quantity) &&
          product.quantity > 0
        );
      });
    } catch {
      return [];
    }
  });

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("shopease-cart", JSON.stringify(cart));
  }, [cart]);

  // Add product
  const addToCart = (product: Product) => {

    setCart((previousCart) => {

      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });
  };

  // Remove product
  const removeFromCart = (id: number) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  // Increase quantity
  const increaseQuantity = (id: number) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id: number) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Total number of items
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total price
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Custom Hook
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}