"use client";

import { useAuth } from "@/contexts/AuthContext";
import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return null; // Or a loading spinner, handled by AuthProvider
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="max-w-2xl mx-auto space-y-8">
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground">
            User Profile
          </h1>
          <Card>
            <CardHeader className="flex flex-col items-center text-center space-y-4">
               <Avatar className="h-24 w-24">
                  <AvatarImage src={currentUser.photoURL || `https://placehold.co/150x150.png`} alt="User avatar" data-ai-hint="3d avatar" />
                  <AvatarFallback className="text-4xl">{currentUser.displayName?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
              <div className="space-y-1">
                <CardTitle className="text-2xl">{currentUser.displayName}</CardTitle>
                <CardDescription>{currentUser.email}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Details</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div className="space-y-1">
                            <p className="text-muted-foreground">Role</p>
                            <p className="font-medium">Faculty</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-muted-foreground">Faculty Code</p>
                            <p className="font-medium">KSRCE123</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-muted-foreground">Department</p>
                            <p className="font-medium">Computer Science</p>
                        </div>
                         <div className="space-y-1">
                            <p className="text-muted-foreground">Email Verified</p>
                            <p className="font-medium">{currentUser.emailVerified ? "Yes" : "No"}</p>
                        </div>
                    </div>
                </div>
                <Button className="w-full">Edit Profile</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
