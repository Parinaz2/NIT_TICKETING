import { createContext, useContext, useMemo, useState } from 'react';
import { setAccessToken } from '../services/api';

const AuthContext = createContext(null);
const previewEnabled = import.meta.env.VITE_UI_PREVIEW === 'true';
const params = new URLSearchParams(window.location.search);
const previewRole = params.get('preview');
const validPreviewRole = ['STUDENT', 'EXPERT', 'ADMIN'].includes(previewRole) ? previewRole : null;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    if (!previewEnabled || !validPreviewRole) return null;
    return { id: 'preview-user', fullName: 'کاربر پیش نمایش', role: validPreviewRole };
  });

  const signIn = (nextUser, token) => {
    setAccessToken(token);
    setUser(nextUser);
  };
  const signOut = () => {
    setAccessToken(null);
    setUser(null);
    window.history.replaceState({}, '', '/login');
  };

  const value = useMemo(() => ({ user, signIn, signOut, previewEnabled }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth باید داخل AuthProvider استفاده شود.');
  return context;
}
