import { cacheService } from './cacheService';
import { delay } from './mockApi';
import { User, UserRole } from '../types';

export const authService = {
  async login(email: string, role: UserRole): Promise<User> {
    await delay(500);
    const users = cacheService.getUsers();
    let found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() || u.role === role);
    if (!found) {
      found = users.find((u) => u.role === role) || users[0];
    }
    cacheService.setCurrentUser(found);
    return found;
  },

  async getCurrentUser(): Promise<User | null> {
    return cacheService.getCurrentUser();
  },

  async logout(): Promise<void> {
    await delay(300);
    // Switch to guest or stay on null
  },

  async switchDemoRole(role: UserRole): Promise<User> {
    await delay(300);
    const users = cacheService.getUsers();
    let target = users.find((u) => u.role === role);
    if (!target) {
      target = {
        id: `u-${role}-demo`,
        email: `${role}@demo.com`,
        name: role === 'patient' ? 'Ananya Nair' : role === 'doctor' ? 'Dr. Anjali Menon' : 'Administrator',
        role,
        patientId: role === 'patient' ? 'SS-P-1002' : undefined,
        doctorId: role === 'doctor' ? 'SS-D-001' : undefined,
        mobile: '+91 98765 43210',
      };
    }
    cacheService.setCurrentUser(target);
    return target;
  },
};
