
"use client";
import { Header } from "@/components/Header";
import { AdminBookingManager } from "@/components/admin/AdminBookingManager";
import { AdminUserManager } from "@/components/admin/AdminUserManager";
import { AdminHallManager } from "@/components/admin/AdminHallManager";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, CalendarCheck, Users, Building } from "lucide-react";

export default function AdminPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex items-center gap-4">
            <Shield className="h-10 w-10 text-primary" />
            <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground">
              Admin Dashboard
            </h1>
          </div>
          
          <Tabs defaultValue="bookings" className="w-full">
            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 h-auto sm:h-12">
              <TabsTrigger value="bookings" className="py-2">
                <CalendarCheck className="mr-2" />
                Manage Bookings
              </TabsTrigger>
              <TabsTrigger value="users" className="py-2">
                <Users className="mr-2" />
                Manage Users
              </TabsTrigger>
              <TabsTrigger value="halls" className="py-2">
                <Building className="mr-2" />
                Manage Halls
              </TabsTrigger>
            </TabsList>

            <TabsContent value="bookings" className="mt-6">
              <AdminBookingManager />
            </TabsContent>
            <TabsContent value="users" className="mt-6">
              <AdminUserManager />
            </TabsContent>
            <TabsContent value="halls" className="mt-6">
              <AdminHallManager />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
