
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { AppLogo } from '@/components/icons';
import { Loader2 } from 'lucide-react';

const facultyLoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type FacultyLoginValues = z.infer<typeof facultyLoginSchema>;

const adminLoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

type AdminLoginValues = z.infer<typeof adminLoginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { setAdminMode } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const facultyForm = useForm<FacultyLoginValues>({
    resolver: zodResolver(facultyLoginSchema),
  });

  const adminForm = useForm<AdminLoginValues>({
    resolver: zodResolver(adminLoginSchema),
  });

  const onFacultySubmit = async (data: FacultyLoginValues) => {
    setIsLoading(true);
    try {
      if (auth.currentUser) await auth.signOut();
      await signInWithEmailAndPassword(auth, data.email, data.password);
      if (setAdminMode) setAdminMode(false);
      toast({
        title: 'Login Successful',
        description: 'Welcome back!',
      });
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: error.message || 'An unexpected error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const onAdminSubmit = async (data: AdminLoginValues) => {
    setIsLoading(true);
    if (data.email !== 'adminhall@ksrce.ac.in' || data.password !== 'Admin@123') {
      toast({
        variant: 'destructive',
        title: 'Admin Login Failed',
        description: 'Invalid admin credentials.',
      });
      setIsLoading(false);
      return;
    }

    try {
      if (auth.currentUser) await auth.signOut();
      
      // Attempt to sign in the mock admin user
      await signInWithEmailAndPassword(auth, "ksrce-admin-mock@ksrce.ac.in", "password123");
    } catch (error: any) {
      // If the mock admin user doesn't exist, create it
      if (error.code === 'auth/user-not-found') {
        try {
            await createUserWithEmailAndPassword(auth, "ksrce-admin-mock@ksrce.ac.in", "password123");
        } catch (creationError: any) {
             toast({
                variant: 'destructive',
                title: 'Admin Setup Error',
                description: 'Could not create the admin user session.',
            });
            setIsLoading(false);
            return;
        }
      } else {
        // Handle other sign-in errors
        toast({
          variant: 'destructive',
          title: 'Admin Login Error',
          description: 'Could not sign in admin user.',
        });
        setIsLoading(false);
        return;
      }
    }

    // If sign-in or creation was successful
    if (setAdminMode) setAdminMode(true);
    toast({
      title: 'Admin Login Successful',
      description: 'Redirecting to Admin Dashboard.',
    });
    router.push('/admin');
    setIsLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader className="items-center text-center">
          <AppLogo className="h-12 w-12 text-primary mb-2" />
          <CardTitle className="text-2xl font-headline">KSRCE Hall Booker</CardTitle>
          <CardDescription>Sign in to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="faculty" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="faculty">Faculty</TabsTrigger>
              <TabsTrigger value="admin">Admin</TabsTrigger>
            </TabsList>
            <TabsContent value="faculty">
              <form onSubmit={facultyForm.handleSubmit(onFacultySubmit)} className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="faculty-email">Email</Label>
                  <Input
                    id="faculty-email"
                    type="email"
                    placeholder="m@example.com"
                    {...facultyForm.register('email')}
                    disabled={isLoading}
                  />
                  {facultyForm.formState.errors.email && (
                    <p className="text-sm text-destructive">{facultyForm.formState.errors.email.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="faculty-password">Password</Label>
                  <Input id="faculty-password" type="password" {...facultyForm.register('password')} disabled={isLoading} />
                  {facultyForm.formState.errors.password && (
                    <p className="text-sm text-destructive">{facultyForm.formState.errors.password.message}</p>
                  )}
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Login
                </Button>
              </form>
            </TabsContent>
            <TabsContent value="admin">
              <form onSubmit={adminForm.handleSubmit(onAdminSubmit)} className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="admin-email">Admin Email</Label>
                  <Input
                    id="admin-email"
                    type="email"
                    placeholder="admin@ksrce.ac.in"
                    {...adminForm.register('email')}
                    disabled={isLoading}
                  />
                  {adminForm.formState.errors.email && (
                    <p className="text-sm text-destructive">{adminForm.formState.errors.email.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-password">Admin Password</Label>
                  <Input id="admin-password" type="password" {...adminForm.register('password')} disabled={isLoading} />
                   {adminForm.formState.errors.password && (
                    <p className="text-sm text-destructive">{adminForm.formState.errors.password.message}</p>
                  )}
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Login as Admin
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex justify-center">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Link href="/signup" className="text-primary hover:underline">
              Sign up
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
