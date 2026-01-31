
import React, { createContext, useContext, useState, useEffect } from 'react';
import { MockDb } from '../services/mockDb';

interface User {
  id: string;
  name: string;
  email: string;
}

interface Trade {
  id: string;
  date: string;
  symbol: string;
  side: string;
  entryPrice: number;
  exitPrice: number;
  pnl: number;
  setup: string;
}

interface JournalEntry {
  id: string;
  content: string;
  type: string;
  timestamp: string;
}

interface StoreContextType {
  user: User | null;
  trades: Trade[];
  journal: JournalEntry[];
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
  addJournal: (content: string, type?: string) => Promise<void>;
  refreshData: () => Promise<void>;
}

const StoreContext = createContext<StoreContextType | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [trades, setTrades] = useState<Trade[]>([]);
  const [journal, setJournal] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initial Load
  useEffect(() => {
    const init = async () => {
      const currentUser = MockDb.getUser();
      if (currentUser) {
        setUser(currentUser);
        await loadData();
      }
      setIsLoading(false);
    };
    init();
  }, []);

  const loadData = async () => {
    const [t, j] = await Promise.all([
      MockDb.getTrades(),
      MockDb.getJournal()
    ]);
    setTrades(t);
    setJournal(j);
  };

  const login = async (email: string, pass: string) => {
    const u = await MockDb.login(email, pass);
    setUser(u);
    await loadData();
  };

  const logout = async () => {
    await MockDb.logout();
    setUser(null);
    setTrades([]);
    setJournal([]);
  };

  const addJournal = async (content: string, type?: string) => {
    const entry = await MockDb.addJournalEntry(content, type);
    setJournal(prev => [entry, ...prev]);
  };

  return (
    <StoreContext.Provider value={{
      user,
      trades,
      journal,
      isLoading,
      login,
      logout,
      addJournal,
      refreshData: loadData
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
