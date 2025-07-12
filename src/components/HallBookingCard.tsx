"use client";

import Image from "next/image";
import type { Hall } from "@/lib/data";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Users, MapPin, Calendar, Clock, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { db } from "@/lib/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

type HallBookingCardProps = {
  hall: Hall;
  selectedDate: Date;
};

export function HallBookingCard({ hall, selectedDate }: HallBookingCardProps) {
  const { toast } = useToast();
  const { currentUser } = useAuth();
  const [timeSlot, setTimeSlot] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleBookNow = async () => {
    if (!currentUser) {
       toast({
        variant: "destructive",
        title: "Not Logged In",
        description: "You must be logged in to book a hall.",
      });
      return;
    }

    if (!timeSlot) {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "Please select a time slot before booking.",
      });
      return;
    }

    setIsLoading(true);

    try {
      await addDoc(collection(db, "bookings"), {
        userId: currentUser.uid,
        userName: currentUser.displayName,
        hallId: hall.id,
        hallName: hall.name,
        hallImage: hall.images[0],
        date: selectedDate.toISOString().split('T')[0], // Store date as YYYY-MM-DD
        timeSlot,
        status: "Pending",
        requestedAt: serverTimestamp(),
      });

      toast({
        title: "Booking Submitted!",
        description: `Your request for ${hall.name} on ${selectedDate.toLocaleDateString()} (${timeSlot}) has been submitted for approval.`,
      });
      setTimeSlot(null); // Reset selection
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Booking Failed",
        description: "Could not submit your booking. Please try again.",
      });
       console.error("Error adding document: ", error);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <Card className="overflow-hidden flex flex-col group hover:shadow-xl transition-all duration-300">
      <CardHeader className="p-0 relative">
         <div className="aspect-video relative">
            <Image
                src={hall.images[0]}
                alt={`${hall.name} image`}
                fill
                className="object-cover"
                data-ai-hint="hall interior"
            />
        </div>
      </CardHeader>
      <CardContent className="p-6 flex-1">
        <CardTitle className="font-headline text-xl mb-2">{hall.name}</CardTitle>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span>Capacity: {hall.capacity}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{hall.location}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="bg-muted/50 p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
        <div className="flex-1">
           <Select onValueChange={setTimeSlot} disabled={isLoading}>
            <SelectTrigger aria-label="Select time slot">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <SelectValue placeholder="Select Time Slot" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Full Day">Full Day (FD)</SelectItem>
              <SelectItem value="Forenoon">Forenoon (FN)</SelectItem>
              <SelectItem value="Afternoon">Afternoon (AN)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={handleBookNow} className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold" disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Calendar className="mr-2 h-4 w-4" />
          )}
           {isLoading ? "Booking..." : "Book Now"}
        </Button>
      </CardFooter>
    </Card>
  );
}
