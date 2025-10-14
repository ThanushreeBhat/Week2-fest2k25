"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function HomePage() {
  
  const eventDate = new Date("2025-10-20T00:00:00").getTime(); 
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    mins: 0,
    secs: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = eventDate - now;

      if (diff <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 });
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, mins, secs });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);


  
  const highlights = [
    {
      title: "Hackathon",
      desc: "Show off your coding skills in a 24-hour challenge.",
    },
    {
      title: "Cultural Night",
      desc: "Dance, music, and performances from across the campus.",
    },
    {
      title: "Tech Expo",
      desc: "Explore futuristic innovations and student projects.",
    },
  ];

  return (
    <main className="bg-gray-900 text-white min-h-screen flex flex-col items-center">
      
      <section className="flex flex-col items-center justify-center h-[80vh] text-center px-4">
        <h1 className="text-6xl font-extrabold text-white">
          Welcome to <span className="text-indigo-400">Fest2K25</span>
        </h1>
        <p className="text-gray-300 text-2xl mt-4 italic">
          Three Days of Tech, Culture & Innovation
        </p>

        <div className="mt-8 space-x-4">
          <Link
            href="/Event/main"
            className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition"
          >
            Explore Events
          </Link>
          <Link
            href="/Schedule"
            className="px-8 py-3 border border-indigo-500 text-indigo-300 rounded-lg hover:bg-indigo-900/50 transition"
          >
            View Schedule
          </Link>
        </div>
      </section>

      <section className="bg-gray-800 w-full max-w-3xl p-6 rounded-xl shadow-lg text-center mb-12">
        <h2 className="text-3xl font-bold text-indigo-400 mb-4">
          Countdown to Fest2K25
        </h2>
        <div className="flex justify-center gap-6 text-2xl">
          <div>
            <span className="font-bold">{timeLeft.days}</span>
            <p className="text-gray-400 text-sm">Days</p>
          </div>
          <div>
            <span className="font-bold">{timeLeft.hours}</span>
            <p className="text-gray-400 text-sm">Hours</p>
          </div>
          <div>
            <span className="font-bold">{timeLeft.mins}</span>
            <p className="text-gray-400 text-sm">Minutes</p>
          </div>
          <div>
            <span className="font-bold">{timeLeft.secs}</span>
            <p className="text-gray-400 text-sm">Seconds</p>
          </div>
        </div>
      </section>
      <section className="w-full max-w-5xl mb-12 px-4">
        <h2 className="text-3xl font-bold text-indigo-400 text-center mb-8">
          Event Highlights
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((h, index) => (
            <div
              key={index}
              className="bg-gray-800 p-6 rounded-xl shadow-md hover:scale-105 transition"
            >
              <h3 className="text-2xl font-semibold mb-2">{h.title}</h3>
              <p className="text-gray-400">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
