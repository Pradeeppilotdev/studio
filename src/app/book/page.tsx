
"use client";

import { useState, useEffect } from 'react';
import { Header } from "@/components/Header";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { halls, Hall } from '@/lib/data';
import { HallBookingCard } from '@/components/HallBookingCard';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, onSnapshot } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';

export interface Booking {
  id: string;
  hallId: string;
  date: string;
  timeSlot: string;
  status: "Pending" | "Approved" | "Rejected";
}

export default function BookPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [bookingsForDate, setBookingsForDate] = useState<Booking[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(true);

  useEffect(() => {
    if (!date) return;

    setLoadingBookings(true);
    const selectedDateString = date.toISOString().split('T')[0];

    const q = query(
      collection(db, "bookings"),
      where("date", "==", selectedDateString),
      where("status", "==", "Approved")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const bookings: Booking[] = [];
      snapshot.forEach(doc => {
        bookings.push({ id: doc.id, ...doc.data() } as Booking);
      });
      setBookingsForDate(bookings);
      setLoadingBookings(false);
    }, (error) => {
      console.error("Error fetching bookings: ", error);
      setLoadingBookings(false);
    });

    return () => unsubscribe();
  }, [date]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground">
            Book a Hall
          </h1>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Select a Date</CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md border"
                    disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
                  />
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-2xl font-semibold">
                Available Halls for {date ? date.toLocaleDateString() : '...'}
              </h2>
              {loadingBookings ? (
                <div className="flex justify-center items-center py-20">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                </div>
              ) : date ? (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {halls.map(hall => (
                    <HallBookingCard 
                      key={hall.id} 
                      hall={hall} 
                      selectedDate={date} 
                      bookingsForDate={bookingsForDate.filter(b => b.hallId === String(hall.id))}
                    />
                  ))}
                </div>
              ) : (
                 <p>Please select a date to see available halls.</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
