import React, { createContext, useContext, useState, useEffect } from "react";

interface Reservation {
  id: string;
  photographerName: string;
  photographerImage: string;
  date: string;
  time: string;
  status: "confirmed" | "pending" | "completed";
}

interface AppContextType {
  favorites: string[];
  toggleFavorite: (name: string) => void;
  reservations: Reservation[];
  addReservation: (reservation: Omit<Reservation, "id" | "status">) => void;
  removeReservation: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem("byemanja_favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem("byemanja_reservations");
    return saved ? JSON.parse(saved) : [
      {
        id: "1",
        photographerName: "Elena Vance",
        photographerImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
        date: "May 24, 2026",
        time: "10:00 AM",
        status: "confirmed"
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem("byemanja_favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("byemanja_reservations", JSON.stringify(reservations));
  }, [reservations]);

  const toggleFavorite = (name: string) => {
    setFavorites(prev => 
      prev.includes(name) ? prev.filter(f => f !== name) : [...prev, name]
    );
  };

  const addReservation = (res: Omit<Reservation, "id" | "status">) => {
    const newRes: Reservation = {
      ...res,
      id: Math.random().toString(36).substr(2, 9),
      status: "confirmed"
    };
    setReservations(prev => [newRes, ...prev]);
  };

  const removeReservation = (id: string) => {
    setReservations(prev => prev.filter(r => r.id !== id));
  };

  return (
    <AppContext.Provider value={{ favorites, toggleFavorite, reservations, addReservation, removeReservation }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};
