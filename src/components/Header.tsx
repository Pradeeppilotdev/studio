
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, Settings, User, LayoutDashboard, GanttChartSquare, Calendar, Shield } from "lucide-react";
import { AppLogo } from "./icons";
import { useAuth } from "@/contexts/AuthContext";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

export function Header() {
  const { currentUser, isAdmin, setAdminMode } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      if (setAdminMode) setAdminMode(false);
      if (typeof window !== 'undefined') {
        window.sessionStorage.removeItem('isAdmin');
      }
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
      });
      router.push('/login');
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Logout Failed",
        description: "Could not log you out. Please try again.",
      });
    }
  };
  
  const dashboardPath = isAdmin ? "/admin" : "/dashboard";

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
           <Link href={dashboardPath} className="flex items-center gap-2">
            <AppLogo className="h-8 w-8 text-primary" />
            <span className="font-headline text-xl font-bold tracking-tight">
                KSRCE Hall Booker
            </span>
            </Link>
        </div>
        
        <div className="flex items-center gap-4">
          {!isAdmin && (
            <nav className="hidden md:flex items-center gap-2">
                <Button variant="ghost" asChild>
                        <Link href="/dashboard">
                            <LayoutDashboard className="mr-2 h-4 w-4" />
                            Dashboard
                        </Link>
                    </Button>
                    <Button variant="ghost" asChild>
                        <Link href="/book">
                            <Calendar className="mr-2 h-4 w-4" />
                            Book a Hall
                        </Link>
                    </Button>
                    <Button variant="ghost" asChild>
                        <Link href="/bookings">
                           <GanttChartSquare className="mr-2 h-4 w-4" />
                            Booking Status
                        </Link>
                    </Button>
            </nav>
          )}

          {isAdmin && (
              <nav className="hidden md:flex items-center gap-2">
                <Button variant="ghost" asChild>
                    <Link href="/admin">
                        <Shield className="mr-2 h-4 w-4" />
                        Admin Dashboard
                    </Link>
                </Button>
              </nav>
          )}

            {currentUser ? (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="text-xl">{isAdmin ? 'A' : '🧑'}</AvatarFallback>
                    </Avatar>
                </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{isAdmin ? "Admin" : currentUser.displayName}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                        {isAdmin ? "adminhall@ksrce.ac.in" : currentUser.email}
                    </p>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {!isAdmin && (
                    <>
                        <DropdownMenuItem asChild>
                            <Link href="/profile">
                            <User className="mr-2 h-4 w-4" />
                            <span>Profile</span>
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                            <Link href="/settings">
                            <Settings className="mr-2 h-4 w-4" />
                            <span>Settings</span>
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                    </>
                )}
                <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            ) : (
            <Button asChild>
                <Link href="/login">Login</Link>
            </Button>
            )}
        </div>
      </div>
    </header>
  );
}
