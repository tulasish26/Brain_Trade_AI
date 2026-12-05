import React, { createContext, useContext, useState } from 'react';

type GlobalContextType = {
  symbol: string;
  setSymbol: (sym: string) => void;
  theme: string;
  setTheme: (t: string) => void;
  login: (user: { id: string; email: string }, token: string) => void;
};

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export const GlobalProvider = ({ children }: { children: React.ReactNode }) => {
  const [symbol, setSymbol] = useState('TSLA');
  const [theme, setTheme] = useState('dark');
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const login = (nextUser: { id: string; email: string }, nextToken: string) => {
    setUser(nextUser);
    setToken(nextToken);
  };

  return (
    <GlobalContext.Provider value={{ symbol, setSymbol, theme, setTheme, login }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => {
  const context = useContext(GlobalContext);
  if (!context) throw new Error("useGlobalContext must be used within GlobalProvider");
  return context;
};
