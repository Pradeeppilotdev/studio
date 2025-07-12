
"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { halls } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, Clock, Building, PieChart, Loader2 } from "lucide-react";

interface Stat {
  title: string;
  value: string;
  icon: React.ElementType;
  change?: string;
}

export function AdminStats() {
  const [stats, setStats] = useState<Stat[]>([]);
  const [loading, setLoading] = useState(true);
  const totalHalls = halls.length;

  useEffect(() => {
    const bookingsQuery = query(collection(db, "bookings"));

    const unsubscribe = onSnapshot(bookingsQuery, (snapshot) => {
      const allBookings = snapshot.docs.map(doc => doc.data());

      const totalBookings = allBookings.length;
      const pendingRequests = allBookings.filter(b => b.status === 'Pending').length;

      const todayString = new Date().toISOString().split('T')[0];
      const todaysBookedHalls = new Set(
        allBookings
          .filter(b => b.date === todayString && b.status === 'Approved')
          .map(b => b.hallId)
      );
      
      const availableHalls = totalHalls - todaysBookedHalls.size;
      const occupancyRate = totalHalls > 0 
        ? Math.round((todaysBookedHalls.size / totalHalls) * 100) 
        : 0;

      const newStats: Stat[] = [
        {
          title: "Total Bookings",
          value: String(totalBookings),
          icon: CalendarDays,
        },
        {
          title: "Pending Requests",
          value: String(pendingRequests),
          icon: Clock,
        },
        {
          title: "Available Halls Today",
          value: String(availableHalls),
          icon: Building,
        },
        {
          title: "Today's Occupancy",
          value: `${occupancyRate}%`,
          icon: PieChart,
        },
      ];

      setStats(newStats);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching stats:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [totalHalls]);

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin"/>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold"><Loader2 className="h-6 w-6 animate-spin"/></div>
              <p className="text-xs text-muted-foreground">Loading...</p>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            {/* The change from last month is dynamic and requires historical data, so it's removed for now */}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
