import Image from "next/image";
import type { Hall } from "@/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Users, MapPin, UserCircle, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type HallCardProps = {
  hall: Hall;
};

export function HallCard({ hall }: HallCardProps) {
  return (
    <Card className="overflow-hidden flex flex-col group hover:shadow-xl transition-all duration-300">
      <CardHeader className="p-0">
        <Carousel className="w-full">
          <CarouselContent>
            {hall.images.map((image, index) => (
              <CarouselItem key={index}>
                <div className="aspect-video relative">
                  <Image
                    src={image}
                    alt={`${hall.name} image ${index + 1}`}
                    fill
                    className="object-cover"
                    data-ai-hint="hall interior"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>
      </CardHeader>
      <CardContent className="p-6 flex-1">
        <CardTitle className="font-headline text-2xl mb-2">{hall.name}</CardTitle>
        <div className="space-y-3 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span>Capacity: {hall.capacity}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{hall.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <UserCircle className="h-4 w-4" />
            <span>In-charge: {hall.incharge}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="bg-muted/50 p-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
        <div className="flex-1">
           <Select>
            <SelectTrigger id={`timeslot-${hall.id}`} aria-label="Select time slot">
              <SelectValue placeholder="Select Time Slot" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fd">Full Day (FD)</SelectItem>
              <SelectItem value="fn">Forenoon (FN)</SelectItem>
              <SelectItem value="an">Afternoon (AN)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
          <Calendar className="mr-2 h-4 w-4" /> Book Now
        </Button>
      </CardFooter>
    </Card>
  );
}
