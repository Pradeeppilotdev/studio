import { Header } from "@/components/Header";
import { AdminStats } from "@/components/AdminStats";
import { HallList } from "@/components/HallList";
import { Chatbot } from "@/components/Chatbot";

export default function DashboardPage() {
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
            <HallList />
          </div>
        </div>
      </main>
      <Chatbot />
    </div>
  );
}
