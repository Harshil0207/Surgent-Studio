import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Here you would typically send the form data to your backend or email service
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white px-4 py-16">
      <h1 className="text-5xl font-black mb-6 tracking-tight">Contact Us</h1>
      <p className="max-w-2xl text-center text-lg mb-10 text-white/80">
        Have a question or want to work with us? Fill out the form below and we'll get back to you soon.
      </p>
      <form onSubmit={handleSubmit} className="w-full max-w-lg bg-white/5 rounded-2xl p-8 shadow-lg backdrop-blur-md flex flex-col gap-6">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          className="px-4 py-3 rounded-lg bg-black/40 text-white placeholder-white/60 border border-white/10 focus:outline-none focus:ring-2 focus:ring-pink-500"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          className="px-4 py-3 rounded-lg bg-black/40 text-white placeholder-white/60 border border-white/10 focus:outline-none focus:ring-2 focus:ring-pink-500"
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          className="px-4 py-3 rounded-lg bg-black/40 text-white placeholder-white/60 border border-white/10 focus:outline-none focus:ring-2 focus:ring-pink-500 min-h-[120px]"
          required
        />
        <button
          type="submit"
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
        >
          Send Message
        </button>
        {submitted && (
          <div className="text-green-400 text-center mt-2">Thank you! Your message has been sent.</div>
        )}
      </form>
    </div>
  );
};

export default Contact; 