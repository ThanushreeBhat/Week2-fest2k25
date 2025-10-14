import Link from "next/link";

const EVENTS = [
  {
    id: 1,
    name: "HackorMake",
    category: "Technical",
    date: "Oct 25",
    location: "Auditorium A",
    description: "A 6-hour intense coding sprint.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRpSMb05umGTzAjNiDRy10KNaN797PPpc_rQ&s",
  },
  {
    id: 2,
    name: "Concert:Battle of Bands",
    category: "Cultural",
    date: "Oct 26",
    location: "Main Stage",
    description: "The ultimate music showdown.",
    image: "https://engage4more.com/blog/wp-content/uploads/2022/08/WhatsApp-Image-2022-08-12-at-1.16.59-PM-1.jpeg",
  },
];

export default function EventMain() {
  return (
    <section className="p-10 bg-gray-900 min-h-screen text-white">
      <h1 className="text-4xl font-bold mb-8 text-center">Events</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {EVENTS.map((event) => (
          <div
            key={event.id}
            className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition"
          >
            <img
              src={event.image}
              alt={event.name}
              className="w-full h-48 object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold text-white">{event.name}</h3>
              <p className="text-gray-400 mt-2">{event.description}</p>
              <p className="text-gray-500 mt-1">
                <strong>Date:</strong> {event.date} |{" "}
                <strong>Location:</strong> {event.location}
              </p>

              <Link
                href={{
                  pathname: "/Event/details",
                  query: {
                    id: event.id,
                    name: event.name,
                    date: event.date,
                    location: event.location,
                    description: event.description,
                    image: event.image,
                  },
                }}
                className="inline-block mt-4 px-4 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-700 text-white"
              >
                View Details →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
