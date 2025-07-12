"use client";

import { useState } from 'react';
import { Header } from "@/components/Header";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { halls, Hall } from '@/lib/data';
import { HallBookingCard } from '@/components/HallBookingCard';

export default function BookPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedHall, setSelectedHall] = useState<Hall | null>(null);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground">
            Book a Hall
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Select a Date</CardTitle>
                </CardHeader>
                <CardContent>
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
            <div className="md:col-span-2 space-y-6">
              <h2 className="text-2xl font-semibold">
                Available Halls for {date ? date.toLocaleDateString() : '...'}
              </h2>
              {date ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {halls.map(hall => (
                    <HallBookingCard key={hall.id} hall={hall} selectedDate={date} />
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
