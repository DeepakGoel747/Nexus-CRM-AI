import { createContext } from 'react';

export const NexusAuthContext = createContext<{
  mode: 'register' | 'login';
} | null>(null);