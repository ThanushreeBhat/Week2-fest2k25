export default function SchedulePage() {
  const schedule = [
    { time: "10:00 AM", name: "Inauguration", day: "Oct 25" },
    { time: "2:00 PM", name: "Coding Marathon", day: "Oct 25" },
    { time: "6:00 PM", name: "DJ Night", day: "Oct 25" },
  ];

  return (
    <section className="p-10 bg-gray-900 min-h-screen">
      <h2 className="text-4xl font-extrabold text-center mb-12 text-white">
        Event Schedule
      </h2>
      <div className="max-w-3xl mx-auto space-y-6">
        {schedule.map((s, i) => (
          <div key={i} className="bg-gray-800 p-4 rounded-lg flex justify-between">
            <span className="text-indigo-400 font-semibold">{s.time}</span>
            <span className="text-white">{s.name}</span>
            <span className="text-gray-400">{s.day}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
