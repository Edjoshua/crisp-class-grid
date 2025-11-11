import { DashboardHeader } from "@/components/DashboardHeader";
import { Timetable as TimetableComponent } from "@/components/Timetable";

const Timetable = () => {
  return (
    <div className="flex flex-col h-screen">
      <DashboardHeader />
      <main className="flex-1 overflow-auto p-6">
        <TimetableComponent />
      </main>
    </div>
  );
};

export default Timetable;
