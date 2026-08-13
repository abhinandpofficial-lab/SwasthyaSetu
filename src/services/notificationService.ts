import { cacheService } from './cacheService';
import { delay } from './mockApi';
import { Notification } from '../types';

export const notificationService = {
  async getNotifications(userId?: string, roleTarget?: string): Promise<Notification[]> {
    await delay(200);
    const all = cacheService.getNotifications();
    if (!userId && !roleTarget) return all;

    return all.filter((n) => {
      if (userId && n.userId === userId) return true;
      if (roleTarget && (n.roleTarget === roleTarget || n.roleTarget === 'all')) return true;
      return false;
    });
  },

  async markAsRead(id: string): Promise<void> {
    const notifications = cacheService.getNotifications();
    const item = notifications.find((n) => n.id === id);
    if (item) {
      item.read = true;
      cacheService.saveNotifications(notifications);
    }
  },

  async markAllAsRead(userId?: string): Promise<void> {
    const notifications = cacheService.getNotifications();
    notifications.forEach((n) => {
      if (!userId || n.userId === userId || n.roleTarget === 'all') {
        n.read = true;
      }
    });
    cacheService.saveNotifications(notifications);
  },

  async sendNotification(data: Omit<Notification, 'id' | 'read' | 'date'>): Promise<Notification> {
    await delay(300);
    const notifications = cacheService.getNotifications();
    const newNotif: Notification = {
      ...data,
      id: `notif-${Date.now()}`,
      date: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }),
      read: false,
    };
    notifications.unshift(newNotif);
    cacheService.saveNotifications(notifications);
    return newNotif;
  },
};
