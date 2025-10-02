export default function ContactPage() {
  return (
    <main className="container mx-auto px-6 py-20">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Get In Touch</h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Interested in working together or just want to say hi?  
          Fill out the form below and I’ll get back to you as soon as possible.
        </p>
      </section>

      {/* Contact Form */}
      <form className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg space-y-6">
        <div>
          <label className="block text-left font-medium mb-2">Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-left font-medium mb-2">Your Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-left font-medium mb-2">Message</label>
          <textarea
            placeholder="Write your message..."
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            rows={5}
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>

      {/* Contact Info */}
      <div className="mt-12 text-center space-y-2">
        <p className="text-gray-600">📧 Email: <span className="font-medium">hashimali@example.com</span></p>
        <p className="text-gray-600">📞 Phone: <span className="font-medium">+92 322 654245</span></p>
      </div>
    </main>
  );
}
