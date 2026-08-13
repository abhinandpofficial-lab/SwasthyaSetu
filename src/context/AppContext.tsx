import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { ToastMessage, CacheStats, SystemSettings } from '../types';
import { cacheService } from '../services/cacheService';

interface AppContextType {
  toasts: ToastMessage[];
  showToast: (message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
  cacheStats: CacheStats;
  settings: SystemSettings;
  updateSettings: (newSettings: Partial<SystemSettings>) => void;
  refreshCacheStats: () => void;
  resetDemoData: () => void;
  isDevModalOpen: boolean;
  setDevModalOpen: (open: boolean) => void;
  activeView: string;
  setActiveView: (view: string) => void;
  dataVersion: number;
  triggerDataRefresh: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [cacheStats, setCacheStats] = useState<CacheStats>(cacheService.getStats());
  const [settings, setSettings] = useState<SystemSettings>(cacheService.getSettings());
  const [isDevModalOpen, setDevModalOpen] = useState<boolean>(false);
  const [activeView, setActiveView] = useState<string>('dashboard');
  const [dataVersion, setDataVersion] = useState<number>(0);

  const refreshCacheStats = useCallback(() => {
    setCacheStats(cacheService.getStats());
  }, []);

  const triggerDataRefresh = useCallback(() => {
    setDataVersion((v) => v + 1);
    refreshCacheStats();
  }, [refreshCacheStats]);

  const showToast = useCallback((message: string, type: ToastMessage['type'] = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto dismiss after 4s
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const updateSettings = useCallback((newSettings: Partial<SystemSettings>) => {
    const updated = cacheService.updateSettings(newSettings);
    setSettings(updated);
    showToast('System settings updated', 'success');
  }, [showToast]);

  const resetDemoData = useCallback(() => {
    cacheService.resetDemoData();
    setSettings(cacheService.getSettings());
    triggerDataRefresh();
    showToast('Demo dataset restored to initial seed state', 'success');
  }, [triggerDataRefresh, showToast]);

  useEffect(() => {
    refreshCacheStats();
  }, [dataVersion, refreshCacheStats]);

  return (
    <AppContext.Provider
      value={{
        toasts,
        showToast,
        removeToast,
        cacheStats,
        settings,
        updateSettings,
        refreshCacheStats,
        resetDemoData,
        isDevModalOpen,
        setDevModalOpen,
        activeView,
        setActiveView,
        dataVersion,
        triggerDataRefresh,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
