"use client";

import { createContext, useContext, useEffect, useState } from "react";

const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);

  // Load orders from localStorage (UI demo)
  useEffect(() => {
    const storedOrders = localStorage.getItem("orders");
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    }
  }, []);

  // Save orders to localStorage
  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  // Place order (UI dummy)
  const placeOrder = ({ user, cartItems, totalAmount, address, paymentMode }) => {
    const newOrder = {
      id: Date.now(),
      user,
      items: cartItems,
      totalAmount,
      address,
      paymentMode,
      status: "Placed",
      createdAt: new Date().toISOString(),
    };

    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        placeOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

// Custom hook
export const useOrders = () => {
  return useContext(OrderContext);
};
