
"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, doc, updateDoc, query, orderBy } from "firebase/firestore";
import Image from "next/image";

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Calendar, Clock, User, CheckCircle, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Booking {
  id: string;
  hallName: string;
  hallImage: string;
  date: string;
  timeSlot: string;
  status: "Pending" | "Approved" | "Rejected";
  userName: string;
  requestedAt: any;
}

export function AdminBookingManager() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const q = query(collection(db, "bookings"), orderBy("requestedAt", "desc"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const allBookings: Booking[] = [];
      querySnapshot.forEach((doc) => {
        allBookings.push({ id: doc.id, ...doc.data() } as Booking);
      });
      setBookings(allBookings);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching bookings for admin:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not fetch bookings. The required index might be missing."
      })
      setLoading(false);
    });

    return () => unsubscribe();
  }, [toast]);

  const handleUpdateStatus = async (bookingId: string, newStatus: "Approved" | "Rejected") => {
    const bookingRef = doc(db, "bookings", bookingId);
    try {
      await updateDoc(bookingRef, { status: newStatus });
      toast({
        title: "Status Updated",
        description: `Booking has been ${newStatus.toLowerCase()}.`,
      });
    } catch (error) {
      console.error("Error updating status:", error);
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: "Could not update the booking status.",
      });
    }
  };

  const getStatusVariant = (status: Booking['status']) => {
    switch (status) {
      case "Approved": return "default";
      case "Rejected": return "destructive";
      case "Pending": default: return "secondary";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Booking Requests</CardTitle>
      </CardHeader>
      <CardContent>
        {bookings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookings.map((booking) => (
              <Card key={booking.id} className="overflow-hidden group flex flex-col">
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
                <CardContent className="space-y-3 flex-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="h-4 w-4" />
                        <span>Booked by: <strong>{booking.userName || 'N/A'}</strong></span>
                    </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(booking.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{booking.timeSlot}</span>
                  </div>
                   <div className="flex items-center gap-2 pt-2">
                      <Badge variant={getStatusVariant(booking.status)}>{booking.status}</Badge>
                  </div>
                </CardContent>
                {booking.status === 'Pending' && (
                    <CardFooter className="flex gap-2">
                        <Button size="sm" className="flex-1" onClick={() => handleUpdateStatus(booking.id, 'Approved')}>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Approve
                        </Button>
                        <Button size="sm" variant="destructive" className="flex-1" onClick={() => handleUpdateStatus(booking.id, 'Rejected')}>
                            <XCircle className="mr-2 h-4 w-4" />
                            Decline
                        </Button>
                    </CardFooter>
                )}
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <p>No booking requests found.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
