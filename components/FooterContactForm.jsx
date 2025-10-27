'use client';

import { useState } from 'react';

export default function FooterContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Footer contact submission:', formData);
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className='bg-white p-6 rounded-xl'>
      <h3 className="font-semibold mb-4">Contact Us</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label htmlFor="footer-name" className="block text-sm font-medium text-foreground mb-1">
            Full Name
          </label>
          <input
            id="footer-name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label htmlFor="footer-email" className="block text-sm font-medium text-foreground mb-1">
            Email
          </label>
          <input
            id="footer-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label htmlFor="footer-message" className="block text-sm font-medium text-foreground mb-1">
            Message
          </label>
          <textarea
            id="footer-message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="How can we help?"
            rows={3}
            className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
            required
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium w-full"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}