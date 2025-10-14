import Link from "next/link";

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Events", href: "/Event/main" },
    { name: "Schedule", href: "/Schedule" },
    { name: "Gallery", href: "/Gallery" },
    { name: "Contact", href: "/Contact" },
  ];

  return (
    <footer className="bg-gray-950 text-gray-300 py-10 mt-auto">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center md:text-left">
        
        <div>
          <h3 className="text-xl font-bold text-indigo-400 mb-3">Fest2K25</h3>
          <p className="text-gray-400">
            A 3-day celebration of innovation, creativity, and talent.
            Experience the best of culture and technology!
          </p>
        </div>

        
        <div>
          <h3 className="text-xl font-bold text-indigo-400 mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="hover:text-indigo-400 transition"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        
        <div>
          <h3 className="text-xl font-bold text-indigo-400 mb-3">Contact</h3>
          <p>Email: fest2k25@college.edu</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Campus Auditorium, City</p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500 text-sm">
        © 2025 Fest2K25. All Rights Reserved.
      </div>
    </footer>
  );
}