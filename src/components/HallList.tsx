import { halls } from "@/lib/data";
import { HallCard } from "./HallCard";

export function HallList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {halls.map((hall) => (
        <HallCard key={hall.id} hall={hall} />
      ))}
    </div>
  );
}
