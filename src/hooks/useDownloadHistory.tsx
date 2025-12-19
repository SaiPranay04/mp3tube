import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface DownloadItem {
  id: string;
  url: string;
  title: string;
  quality: string;
  timestamp: Date;
}

interface DownloadHistoryContextType {
  history: DownloadItem[];
  addToHistory: (item: Omit<DownloadItem, 'id' | 'timestamp'>) => void;
  removeFromHistory: (id: string) => void;
  clearHistory: () => void;
}

const DownloadHistoryContext = createContext<DownloadHistoryContextType | null>(null);

const STORAGE_KEY = 'yt-mp3-download-history';

export const DownloadHistoryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [history, setHistory] = useState<DownloadItem[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.map((item: DownloadItem) => ({
          ...item,
          timestamp: new Date(item.timestamp),
        }));
      }
    } catch (e) {
      console.error('Failed to load history:', e);
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  const addToHistory = (item: Omit<DownloadItem, 'id' | 'timestamp'>) => {
    const newItem: DownloadItem = {
      ...item,
      id: crypto.randomUUID(),
      timestamp: new Date(),
    };
    setHistory((prev) => [newItem, ...prev].slice(0, 50)); // Keep last 50 items
  };

  const removeFromHistory = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <DownloadHistoryContext.Provider value={{ history, addToHistory, removeFromHistory, clearHistory }}>
      {children}
    </DownloadHistoryContext.Provider>
  );
};

export const useDownloadHistory = () => {
  const context = useContext(DownloadHistoryContext);
  if (!context) {
    throw new Error('useDownloadHistory must be used within a DownloadHistoryProvider');
  }
  return context;
};
