import Link from "next/link";

export default async function EventDetailsPage({ searchParams }) { 
  const { id, name, date, location, description } = await searchParams;

  return (
    <section className="p-10 bg-gray-900 min-h-screen text-center text-white">
      <h1 className="text-4xl font-extrabold mb-4">
        {name ? name : "Event Details"}
      </h1>
      {id && <p className="text-gray-400 mb-2">Event ID: {id}</p>}
      {date && <p className="text-gray-400 mb-2">Date: {date}</p>}
      {location && <p className="text-gray-400 mb-4">Location: {location}</p>}
      {description && (
        <p className="text-gray-300 mb-8">{description}</p>
      )}

      <Link
        href="/Event/main"
        className="inline-block px-6 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-700 text-white"
      >
        ← Back to Events
      </Link>
    </section>
  );
}
