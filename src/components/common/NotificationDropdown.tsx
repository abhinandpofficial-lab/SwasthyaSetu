import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { notificationService } from '../../services/notificationService';
import { Notification } from '../../types';
import { Bell, CheckCheck, Calendar, FileText, AlertTriangle, Info } from 'lucide-react';

export const NotificationDropdown: React.FC = () => {
  const { currentUser } = useAuth();
  const { dataVersion, triggerDataRefresh } = useApp();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    if (!currentUser) return;
    notificationService.getNotifications(currentUser.patientId || currentUser.id, currentUser.role)
      .then(setNotifications);
  }, [currentUser, dataVersion]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAllRead = async () => {
    if (!currentUser) return;
    await notificationService.markAllAsRead(currentUser.patientId || currentUser.id);
    triggerDataRefresh();
  };

  const handleMarkItemRead = async (id: string) => {
    await notificationService.markAsRead(id);
    triggerDataRefresh();
  };

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'appointment':
        return <Calendar className="w-4 h-4 text-teal-600" />;
      case 'prescription':
        return <FileText className="w-4 h-4 text-emerald-600" />;
      case 'ai_alert':
        return <AlertTriangle className="w-4 h-4 text-amber-600" />;
      default:
        return <Info className="w-4 h-4 text-cyan-600" />;
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
        aria-label="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-30"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 z-40 overflow-hidden animate-slide-down">
            <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-teal-600" />
                <h3 className="font-semibold text-slate-800 text-sm">Notification Center</h3>
              </div>
              {unreadCount > 0 && (
                <button
                  onClick={handleMarkAllRead}
                  className="text-xs text-teal-600 hover:text-teal-700 font-medium flex items-center gap-1 hover:underline"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  Mark all read
                </button>
              )}
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
              {notifications.length === 0 ? (
                <div className="p-6 text-center text-slate-400 text-xs">
                  No notifications yet.
                </div>
              ) : (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => handleMarkItemRead(n.id)}
                    className={`p-3.5 flex items-start gap-3 transition-colors cursor-pointer text-xs ${
                      !n.read ? 'bg-teal-50/40 hover:bg-teal-50/70 font-normal' : 'hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <div className="shrink-0 p-2 bg-white rounded-xl border border-slate-100 shadow-2xs mt-0.5">
                      {getIcon(n.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-semibold text-slate-800 truncate">{n.title}</span>
                        <span className="text-[10px] text-slate-400 shrink-0">{n.date}</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed text-[11px] line-clamp-2">{n.message}</p>
                    </div>
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-teal-500 shrink-0 mt-1.5" />
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
