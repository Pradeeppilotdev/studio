import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CalendarDays, Clock, Building, PieChart } from "lucide-react";

const stats = [
  {
    title: "Total Bookings",
    value: "1,204",
    icon: CalendarDays,
    change: "+12.5%",
  },
  {
    title: "Pending Requests",
    value: "18",
    icon: Clock,
    change: "+2.1%",
  },
  {
    title: "Available Halls",
    value: "5",
    icon: Building,
    change: "-1",
  },
  {
    title: "Occupancy Rate",
    value: "78%",
    icon: PieChart,
    change: "+5.3%",
  },
];

export function AdminStats() {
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
            <p className="text-xs text-muted-foreground">{stat.change} from last month</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
