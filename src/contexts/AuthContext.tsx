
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
  signInAdmin?: () => Promise<void>;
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

  const signInAdmin = useCallback(async () => {
    try {
      if (auth.currentUser) await auth.signOut();
      await signInWithEmailAndPassword(auth, "ksrce-admin-mock@ksrce.ac.in", "password123");
    } catch (error: any) {
      if (error.code === 'auth/user-not-found') {
        try {
          await createUserWithEmailAndPassword(auth, "ksrce-admin-mock@ksrce.ac.in", "password123");
        } catch (creationError) {
          console.error("Failed to create admin user:", creationError);
          throw new Error("Could not create admin user.");
        }
      } else {
        console.error("Admin sign in error:", error);
        throw new Error("Could not sign in admin user.");
      }
    }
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
    <AuthContext.Provider value={{ currentUser, isAdmin, setAdminMode, signInAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};
