
"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { db } from "@/lib/firebase";
import { collection, addDoc, onSnapshot, doc, deleteDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { halls as initialHalls, Hall } from "@/lib/data";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Trash2, PlusCircle, Users, MapPin, Building } from "lucide-react";

const hallSchema = z.object({
  name: z.string().min(3, "Hall name must be at least 3 characters"),
  capacity: z.coerce.number().min(1, "Capacity must be at least 1"),
  location: z.string().min(3, "Location is required"),
  incharge: z.string().min(3, "In-charge name is required"),
  imageUrl: z.string().url("Please enter a valid image URL"),
});

type HallFormValues = z.infer<typeof hallSchema>;

export function AdminHallManager() {
  const [halls, setHalls] = useState<Hall[]>(initialHalls);
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<HallFormValues>({
    resolver: zodResolver(hallSchema),
    defaultValues: { name: "", capacity: 0, location: "", incharge: "", imageUrl: "" },
  });

  // Note: For a real app, you'd fetch halls from Firestore.
  // We're using the local `data.ts` for now and simulating add/remove.
  
  const onSubmit = async (data: HallFormValues) => {
    setIsLoading(true);
    // This is a simulation. In a real app, you would add this to Firestore.
    const newHall: Hall = {
        id: halls.length + 1,
        name: data.name,
        capacity: data.capacity,
        location: data.location,
        incharge: data.incharge,
        images: [data.imageUrl, "https://placehold.co/600x400.png"], // Add a placeholder secondary image
    };

    setHalls(prev => [...prev, newHall]);
    
    toast({
      title: "Hall Added",
      description: `${data.name} has been added successfully. (Simulation)`,
    });
    
    setIsLoading(false);
    form.reset();
    setIsDialogOpen(false);
  };
  
  const handleDeleteHall = (hallId: number) => {
    // This is a simulation. In a real app, you'd delete from Firestore.
    setHalls(prev => prev.filter(hall => hall.id !== hallId));
     toast({
      title: "Hall Removed",
      description: `The hall has been removed. (Simulation)`,
    });
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Halls</CardTitle>
          <CardDescription>Add, view, or remove halls.</CardDescription>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2"/>
              Add Hall
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add a New Hall</DialogTitle>
            </DialogHeader>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
              {/* Form fields */}
              <div className="space-y-2">
                <Label htmlFor="name">Hall Name</Label>
                <Input id="name" {...form.register("name")} disabled={isLoading} />
                {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="capacity">Capacity</Label>
                <Input id="capacity" type="number" {...form.register("capacity")} disabled={isLoading} />
                 {form.formState.errors.capacity && <p className="text-sm text-destructive">{form.formState.errors.capacity.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" {...form.register("location")} disabled={isLoading} />
                 {form.formState.errors.location && <p className="text-sm text-destructive">{form.formState.errors.location.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="incharge">In-charge</Label>
                <Input id="incharge" {...form.register("incharge")} disabled={isLoading} />
                 {form.formState.errors.incharge && <p className="text-sm text-destructive">{form.formState.errors.incharge.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="imageUrl">Image URL</Label>
                <Input id="imageUrl" {...form.register("imageUrl")} disabled={isLoading} />
                 {form.formState.errors.imageUrl && <p className="text-sm text-destructive">{form.formState.errors.imageUrl.message}</p>}
              </div>
              <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline" disabled={isLoading}>Cancel</Button>
                </DialogClose>
                <Button type="submit" disabled={isLoading}>
                   {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Add Hall
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {halls.map(hall => (
                <Card key={hall.id} className="flex flex-col">
                    <div className="relative aspect-video">
                        <Image src={hall.images[0]} alt={hall.name} fill className="object-cover rounded-t-lg"/>
                    </div>
                    <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                            {hall.name}
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDeleteHall(hall.id)}>
                                <Trash2 className="h-4 w-4 text-destructive"/>
                            </Button>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <Users className="h-4 w-4" />
                            <span>Capacity: {hall.capacity}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            <span>{hall.location}</span>
                        </div>
                         <div className="flex items-center gap-2">
                            <Building className="h-4 w-4" />
                            <span>In-charge: {hall.incharge}</span>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
