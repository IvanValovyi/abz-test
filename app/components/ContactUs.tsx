"use client";

import { useState } from "react";

enum FormStatus {
  Idle = "idle",
  Loading = "loading",
  Success = "success",
  Error = "error",
}

export default function ContactUs() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>(FormStatus.Idle);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(FormStatus.Loading);

    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, message }),
      });

      if (!res.ok) throw new Error("Failed to send");

      setStatus(FormStatus.Success);
      setEmail("");
      setMessage("");

      console.log(await res.json());
    } catch (err) {
      setStatus(FormStatus.Error);
    }
  };

  return (
    <div className="flex flex-col">
      <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center text-gray-100">
        Have Questions?
      </h2>
      <section className="w-full max-w-5xl mx-auto p-8 bg-gray-900 shadow-lg md:rounded-2xl">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left text block */}
          <div className="flex flex-col justify-center text-gray-200">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Get in Touch
            </h3>
            <p className="text-gray-400">
              If you have any questions, feedback, or need assistance, please
              fill out the form on the right. Provide your email and a short
              message describing your inquiry. Once you submit the form, your
              message will be sent securely using a POST request. You will
              receive a confirmation on the page, and we’ll get back to you as
              soon as possible. Feel free to ask anything regarding this test
              assignment or the technologies used.
            </p>
          </div>

          {/* Right form block */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-300 mb-1"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-700 bg-gray-800 text-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="you@example.com"
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-300 mb-1"
              >
                Message
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={4}
                className="w-full rounded-lg border border-gray-700 bg-gray-800 text-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Your message..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === "loading"}
              className="cursor-pointer w-full bg-blue-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "Sending..." : "Send"}
            </button>
          </form>
        </div>
        {/* Status Messages */}
        {status === FormStatus.Success && (
          <p className="text-green-400 text-sm mt-4 text-center">
            ✅ Message sent successfully! Check the console to view the
            response.
          </p>
        )}
        {status === FormStatus.Error && (
          <p className="text-red-400 text-sm mt-4 text-center">
            ❌ Failed to send message. Try again.
          </p>
        )}
      </section>
    </div>
  );
}
