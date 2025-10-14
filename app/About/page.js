export default function AboutPage() {
  return (
    <section className="p-10 bg-gray-900 min-h-screen">
      <h2 className="text-4xl font-extrabold text-center mb-12 text-white">
        Contact Us
      </h2>

      <div className="max-w-xl mx-auto bg-gray-800 p-8 rounded-xl">
        <form className="space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded bg-gray-900 border border-gray-700 text-white"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded bg-gray-900 border border-gray-700 text-white"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 rounded bg-gray-900 border border-gray-700 text-white"
            rows="4"
          ></textarea>
          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
