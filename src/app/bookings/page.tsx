
"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { db } from "@/lib/firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import Image from "next/image";

import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Calendar, Clock, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

// Define the structure of a booking object
interface Booking {
  id: string;
  hallName: string;
  hallImage: string;
  date: string;
  timeSlot: string;
  status: "Pending" | "Approved" | "Rejected";
}

export default function BookingsPage() {
  const { currentUser } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser) {
      const q = query(
        collection(db, "bookings"),
        where("userId", "==", currentUser.uid)
        // Note: Ordering by 'requestedAt' was removed to prevent a crash.
        // To re-enable sorting, a composite index must be created in Firestore.
        // The original line was: orderBy("requestedAt", "desc")
      );

      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const userBookings: Booking[] = [];
        querySnapshot.forEach((doc) => {
          userBookings.push({ id: doc.id, ...doc.data() } as Booking);
        });
        setBookings(userBookings);
        setLoading(false);
      }, (error) => {
        console.error("Error fetching bookings:", error);
        setLoading(false);
      });

      // Cleanup subscription on unmount
      return () => unsubscribe();
    } else {
      setLoading(false);
    }
  }, [currentUser]);

  const getStatusVariant = (status: Booking['status']) => {
    switch (status) {
      case "Approved":
        return "default";
      case "Rejected":
        return "destructive";
      case "Pending":
      default:
        return "secondary";
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground">
            My Booking Status
          </h1>
          
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
          ) : bookings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookings.map((booking) => (
                <Card key={booking.id} className="overflow-hidden group">
                  <div className="aspect-video relative">
                    <Image
                      src={booking.hallImage}
                      alt={booking.hallName}
                      fill
                      className="object-cover"
                      data-ai-hint="hall interior"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="font-headline text-xl">
                      {booking.hallName}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(booking.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{booking.timeSlot}</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Badge variant={getStatusVariant(booking.status)}>{booking.status}</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="flex flex-col items-center justify-center p-12 text-center">
                <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold text-foreground">No Bookings Found</h3>
                <p className="text-muted-foreground mt-2">You haven't booked any halls yet. Head over to the "Book a Hall" page to make your first booking.</p>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
