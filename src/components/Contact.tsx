"use client";

import React, { useState } from 'react';
import { Mail, User, Send, AlertCircle, CheckCircle } from 'lucide-react';

const MESSAGE_MAX_LENGTH = 1000;

interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

interface ContactProps {
  t: {
    contactTitle: string;
    contactSubtitle: string;
    contactName: string;
    contactEmail: string;
    contactMessage: string;
    contactNamePlaceholder: string;
    contactEmailPlaceholder: string;
    contactMessagePlaceholder: string;
    contactSend: string;
  };
}

export default function Contact({ t }: ContactProps) {
  const [form, setForm] = useState<ContactFormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string>('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target as HTMLInputElement & { name: string };
    setForm((prev) => ({ ...prev, [name]: value }));
    setServerError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    // Basic client-side validation (supplements HTML5 attributes).
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setServerError('Please fill in all fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setServerError('Please enter a valid email address.');
      return;
    }
    if (form.message.trim().length < 10) {
      setServerError('Your message must be at least 10 characters long.');
      return;
    }

    setStatus('loading');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message.');
      }

      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus('error');
      setServerError(
        error instanceof Error ? error.message : 'Something went wrong.',
      );
    }
  };

  return (
    <section className="w-full max-w-xl mt-16 mb-14 px-4">
      <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-[0_0_40px_rgba(0,0,0,0.6)] relative overflow-hidden group">
        {/* Decorative glow */}
        <div
          className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-purple-500/10 to-pink-500/10 blur-[60px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none"
        />
        <div className="relative z-10 flex flex-col items-center gap-4 text-center mb-8">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.5)]">
            <Mail className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-widest font-[family-name:var(--font-orbitron)] uppercase">
            {t.contactTitle}
          </h2>
          <p className="text-gray-400 text-sm max-w-xs mx-auto">
            {t.contactSubtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          {/* Name */}
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
              <User className="w-4 h-4 text-purple-400" />
              <span className="text-white">{t.contactName}</span>
            </label>
            <input
              name="name"
              id="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder={t.contactNamePlaceholder}
              required
              minLength={2}
              maxLength={100}
              autoComplete="name"
              className="w-full px-4 py-3 bg-[#0a0a0a]/60 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
              <Mail className="w-4 h-4 text-cyan-400" />
              <span className="text-white">{t.contactEmail}</span>
            </label>
            <input
              name="email"
              id="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder={t.contactEmailPlaceholder}
              required
              autoComplete="email"
              className="w-full px-4 py-3 bg-[#0a0a0a]/60 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
              <Send className="w-4 h-4 text-pink-400" />
              <span className="text-white">{t.contactMessage}</span>
            </label>
            <textarea
              name="message"
              id="message"
              value={form.message}
              onChange={handleChange}
              placeholder={t.contactMessagePlaceholder}
              required
              minLength={10}
              maxLength={MESSAGE_MAX_LENGTH}
              rows={5}
              className="w-full px-4 py-3 bg-[#0a0a0a]/60 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all resize-none"
            />
            <p className="text-xs text-gray-500">
              {form.message.length}/{MESSAGE_MAX_LENGTH}
            </p>
          </div>

          {serverError && (
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-pulse">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{serverError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full py-4 rounded-xl font-semibold text-white transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 group/button shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]"
            style={{
              background:
                'linear-gradient(to right, #a855f7, #ec4899)',
            }}
          >
            {status === 'loading' ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Sending…
              </>
            ) : (
              <>
                <Send className="w-4 h-4 group-hover/button:translate-y-[-2px] transition-transform" />
                {t.contactSend}
              </>
            )}
          </button>
        </form>

        {status === 'success' && (
          <div className="mt-6 flex items-center gap-3 px-4 py-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <div className="text-sm">
              <p className="font-medium">Message sent!</p>
              <p className="text-green-300/80 text-xs mt-1">
                I&apos;ll get back to you as soon as possible.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
