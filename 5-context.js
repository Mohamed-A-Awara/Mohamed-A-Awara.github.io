import React from 'https://esm.sh/react@18.3.1';

// Shared app state: language and theme. Every section reads it from here.
export const AppCtx = React.createContext(null);

export function useApp() {
  const ctx = React.useContext(AppCtx);
  if (!ctx) throw new Error('AppCtx is missing');
  return ctx;
}
