
'use client';

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { Header } from "@/components/Header";
import { AdminStats } from "@/components/AdminStats";
import { HallList } from "@/components/HallList";
import { Chatbot } from "@/components/Chatbot";
import { Loader2 } from "lucide-react";

export interface Booking {
  id: string;
  hallId: string;
  date: string;
  timeSlot: string;
  status: "Pending" | "Approved" | "Rejected";
}

export default function DashboardPage() {
  const [bookedHallIds, setBookedHallIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTodaysBookings = async () => {
      const today = new Date();
      const todayString = today.toISOString().split('T')[0];

      const q = query(
        collection(db, "bookings"),
        where("status", "==", "Approved"),
        where("date", "==", todayString)
      );

      try {
        const querySnapshot = await getDocs(q);
        const todaysBookings: Booking[] = [];
        querySnapshot.forEach((doc) => {
          todaysBookings.push({ id: doc.id, ...doc.data() } as Booking);
        });

        const hallIds = todaysBookings.map(booking => booking.hallId);
        setBookedHallIds(hallIds);
      } catch (error) {
        console.error("Error fetching today's bookings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTodaysBookings();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground">
            Dashboard
          </h1>
          <AdminStats />
          <div>
            <h2 className="text-2xl md:text-3xl font-headline font-semibold mb-6 text-foreground">
              Available Halls
            </h2>
            {loading ? (
               <div className="flex justify-center items-center py-20">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
              </div>
            ) : (
              <HallList bookedHallIds={bookedHallIds} />
            )}
          </div>
        </div>
      </main>
      <Chatbot />
    </div>
  );
}
