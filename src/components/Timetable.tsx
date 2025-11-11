import { Card } from "@/components/ui/card";

interface ClassEvent {
  id: string;
  subject: string;
  code: string;
  day: number;
  startTime: string;
  endTime: string;
  color: "blue" | "green" | "orange" | "purple";
}

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const timeSlots = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "17:30"
];

const events: ClassEvent[] = [
  { id: "1", subject: "Introduction to English Literature", code: "ENG 101", day: 1, startTime: "09:30", endTime: "10:30", color: "blue" },
  { id: "2", subject: "Social Problems and Institutions", code: "SOC 202", day: 1, startTime: "11:30", endTime: "12:30", color: "orange" },
  { id: "3", subject: "Introduction to Civil Engineering", code: "CIV 101", day: 1, startTime: "13:30", endTime: "15:00", color: "green" },
  { id: "4", subject: "Introduction to Civil Engineering", code: "CIV 101", day: 2, startTime: "09:00", endTime: "10:30", color: "green" },
  { id: "5", subject: "Introduction to Law", code: "LAW 101", day: 3, startTime: "14:00", endTime: "15:00", color: "orange" },
  { id: "6", subject: "Principles of Agriculture", code: "AGR 101", day: 3, startTime: "15:00", endTime: "16:00", color: "orange" },
  { id: "7", subject: "Environmental Management Systems", code: "ENV 201", day: 4, startTime: "10:30", endTime: "11:30", color: "purple" },
  { id: "8", subject: "Physiology II", code: "MED 202", day: 5, startTime: "10:00", endTime: "11:30", color: "green" },
  { id: "9", subject: "General Pharmacology", code: "PHA 101", day: 5, startTime: "13:00", endTime: "14:00", color: "orange" },
];

const subjects = [
  "ENG 101 – Introduction to English Literature",
  "SOC 202 – Social Problems and Institutions",
  "CIV 101 – Introduction to Civil Engineering",
  "LAW 101 – Introduction to Law",
  "AGR 101 – Principles of Agriculture",
  "ENV 201 – Environmental Management Systems",
  "MED 202 – Physiology II",
  "PHA 101 – General Pharmacology",
];

const colorClasses = {
  blue: "bg-event-blue text-event-blue-foreground",
  green: "bg-event-green text-event-green-foreground",
  orange: "bg-event-orange text-event-orange-foreground",
  purple: "bg-event-purple text-event-purple-foreground",
};

function getRowSpan(startTime: string, endTime: string): number {
  const startIndex = timeSlots.indexOf(startTime);
  const endIndex = timeSlots.indexOf(endTime);
  return endIndex - startIndex;
}

export function Timetable() {
  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full">
            <div className="grid grid-cols-8 border-b border-border bg-muted/30">
              <div className="px-2 py-3 text-xs font-medium text-muted-foreground border-r border-border"></div>
              {days.map((day) => (
                <div
                  key={day}
                  className="px-4 py-3 text-sm font-semibold text-foreground border-r border-border last:border-r-0"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="relative">
              {timeSlots.map((time, idx) => (
                <div key={time} className="grid grid-cols-8 border-b border-border last:border-b-0">
                  <div className="px-2 py-2 text-xs text-muted-foreground border-r border-border bg-muted/10">
                    {time}
                  </div>
                  {days.map((_, dayIdx) => (
                    <div
                      key={`${dayIdx}-${time}`}
                      className="relative min-h-[40px] border-r border-border last:border-r-0 bg-card"
                    >
                      {events
                        .filter((event) => event.day === dayIdx && event.startTime === time)
                        .map((event) => {
                          const rowSpan = getRowSpan(event.startTime, event.endTime);
                          return (
                            <div
                              key={event.id}
                              className={`absolute inset-x-1 top-1 rounded-md p-2 ${colorClasses[event.color]} font-medium text-xs transition-shadow hover:shadow-md cursor-pointer`}
                              style={{
                                height: `calc(${rowSpan * 40}px - 8px)`,
                                zIndex: 1,
                              }}
                            >
                              <div className="font-semibold">{event.code}</div>
                            </div>
                          );
                        })}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Subjects Available for Week 1</h2>
        <div className="space-y-2">
          {subjects.map((subject, idx) => (
            <div
              key={idx}
              className="px-4 py-3 bg-card border border-border rounded-md text-sm text-foreground hover:bg-muted/30 transition-colors"
            >
              {subject}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
