
"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { getAuth, onAuthStateChanged, User, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { app } from '@/lib/firebase';
import { useRouter, usePathname } from 'next/navigation';
import { Loader2 } from 'lucide-react';

const auth = getAuth(app);

interface AuthContextType {
  currentUser: User | null;
  isAdmin: boolean;
  setAdminMode?: (isAdmin: boolean) => void;
}

const AuthContext = createContext<AuthContextType>({ currentUser: null, isAdmin: false });

export const useAuth = () => useContext(AuthContext);

const publicRoutes = ['/login', '/signup'];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  const setAdminMode = useCallback((isAdmin: boolean) => {
    setIsAdmin(isAdmin);
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('isAdmin', String(isAdmin));
    }
  }, []);
  
  // Create a mock admin user if it doesn't exist.
  useEffect(() => {
    const setupAdmin = async () => {
        try {
            await signInWithEmailAndPassword(auth, "ksrce-admin-mock@ksrce.ac.in", "password123");
            await auth.signOut();
        } catch (error: any) {
            if (error.code === 'auth/user-not-found') {
                await createUserWithEmailAndPassword(auth, "ksrce-admin-mock@ksrce.ac.in", "password123");
                await auth.signOut();
            }
        }
    };
    setupAdmin();
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const adminStatus = window.sessionStorage.getItem('isAdmin') === 'true';
      setIsAdmin(adminStatus);
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!loading) {
      const isPublicRoute = publicRoutes.includes(pathname);
      const isProtectedRoute = !isPublicRoute;
      const isAdminRoute = pathname.startsWith('/admin');

      if (!currentUser && isProtectedRoute) {
        router.push('/login');
      } else if (currentUser) {
        if (isAdmin && !isAdminRoute) {
          router.push('/admin');
        } else if (!isAdmin && isAdminRoute) {
          router.push('/dashboard');
        } else if (isPublicRoute) {
           router.push(isAdmin ? '/admin' : '/dashboard');
        }
      }
    }
  }, [currentUser, loading, router, pathname, isAdmin]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ currentUser, isAdmin, setAdminMode }}>
      {children}
    </AuthContext.Provider>
  );
};
