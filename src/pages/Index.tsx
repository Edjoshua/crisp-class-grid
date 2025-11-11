import { DashboardHeader } from "@/components/DashboardHeader";
import { Card } from "@/components/ui/card";

const Index = () => {
  return (
    <div className="flex flex-col h-screen">
      <DashboardHeader />
      <main className="flex-1 overflow-auto p-6">
        <Card className="p-8 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">
            Welcome to School Dashboard
          </h1>
          <p className="text-muted-foreground text-lg mb-6">
            Navigate to Time Table to view your weekly schedule
          </p>
        </Card>
      </main>
    </div>
  );
};

export default Index;
