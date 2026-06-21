import React from "react";

const ContactUs = () => {
  return (
    <section className="w-full bg-gray-50 py-16 px-4" id="contact">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

       
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Contact Us
          </h2>
          <p className="mt-4 text-gray-600">
            Have any questions or need help? Feel free to reach out to us. We
            are always here to support you.
          </p>

          <div className="mt-6 space-y-3 text-gray-700">
            <p>📍 Address: Ahmedabad, Gujarat, India</p>
            <p>📞 Phone: +91 98765 43210</p>
            <p>📧 Email: support@example.com</p>
          </div>
        </div>

       
        <div className="bg-white shadow-lg rounded-2xl p-6 md:p-8">
          <form className="space-y-4">
            <div>
              <label className="text-sm text-gray-600">Name</label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Email</label>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Message</label>
              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactUs;