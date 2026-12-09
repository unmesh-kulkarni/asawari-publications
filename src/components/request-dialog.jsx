"use client";
import React, { useEffect, useRef, useState } from "react";
import Dialog from "@/components/ui/dialog";
import Button from "@/components/ui/button";

const inputBase =
  "w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-saffron focus:outline-none focus:ring-2 focus:ring-saffron/20";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RequestDialog({ open, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | sent
  const [serverError, setServerError] = useState(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    if (open) {
      setErrors({});
      setStatus("idle");
      setServerError(null);
      setTimeout(() => nameRef.current?.focus(), 50);
    } else {
      setName("");
      setEmail("");
      setPhone("");
      setTitle("");
      setAuthor("");
      setNotes("");
      setErrors({});
    }
  }, [open]);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Name is required.";
    if (!title.trim()) e.title = "Book title is required.";
    if (!email.trim() && !phone.trim()) {
      e.contact = "Please provide email or phone number.";
    } else if (email.trim() && !emailRegex.test(email.trim())) {
      e.email = "Please enter a valid email address.";
    }
    setErrors(e);
    if (e.name) {
      nameRef.current?.focus();
    } else if (e.title) {
      titleRef.current?.focus();
    } else if (e.email) {
      emailRef.current?.focus();
    } else if (e.contact) {
      // prefer focusing phone if email empty else email
      if (!email.trim()) phoneRef.current?.focus();
      else emailRef.current?.focus();
    }
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    setServerError(null);
    setStatus("submitting");

    const payload = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      title: title.trim(),
      author: author.trim(),
      notes: notes.trim(),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Request failed");

      setStatus("sent");
    } catch (e) {
      console.error(e);
      setStatus("idle");
      setServerError(
        "We couldn't send your request. Please try again, or message us on WhatsApp."
      );
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Request a Book"
      widthClass="max-w-md"
    >
      {status === "sent" ? (
        <div className="flex flex-col items-center gap-4 py-6 text-center" role="status">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sand text-saffron">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>
          <p className="font-display text-2xl font-semibold">Request received</p>
          <p className="text-sm leading-relaxed text-ink-soft">
            Thank you. We&apos;ll contact you when the book is available.
          </p>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </div>
      ) : (
      <form onSubmit={handleSubmit} className="space-y-4">
        <p className="text-sm leading-relaxed text-ink-soft">
          Fill out this form to request a book. We'll contact you when it's
          available.
        </p>

        <div>
          <label className="mb-1 block text-sm font-semibold">Name</label>
          <input
            ref={nameRef}
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className={`${inputBase} ${
              errors.name ? "border-red-600" : "border-line-strong"
            }`}
            placeholder="Your name"
          />
          {errors.name && (
            <p className="text-xs text-red-700 mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold">Email</label>
          <input
            ref={emailRef}
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`${inputBase} ${
              errors.email || errors.contact ? "border-red-600" : "border-line-strong"
            }`}
            placeholder="your.email@example.com"
          />
          {errors.email && (
            <p className="text-xs text-red-700 mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold">Phone Number</label>
          <input
            ref={phoneRef}
            name="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={`${inputBase} ${
              errors.contact ? "border-red-600" : "border-line-strong"
            }`}
            placeholder="Your phone number"
          />
          <p className="text-xs text-muted mt-1">
            We'll use this to contact you via WhatsApp
          </p>
        </div>

        {errors.contact && (
          <p className="text-xs text-red-700">{errors.contact}</p>
        )}

        <div>
          <label className="mb-1 block text-sm font-semibold">Book Title</label>
          <input
            ref={titleRef}
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className={`${inputBase} ${
              errors.title ? "border-red-600" : "border-line-strong"
            }`}
            placeholder="Title of the book you're looking for"
          />
          {errors.title && (
            <p className="text-xs text-red-700 mt-1">{errors.title}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold">Author (if known)</label>
          <input
            name="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className={`${inputBase} border-line-strong`}
            placeholder="Author name"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold">Additional Information</label>
          <textarea
            name="notes"
            rows="4"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={`${inputBase} border-line-strong`}
            placeholder="Any additional details about the book or your request"
          />
        </div>

        <div>
          {serverError && (
            <p className="mb-3 text-sm text-red-700" role="alert">
              {serverError}
            </p>
          )}
          <Button
            type="submit"
            className="w-full"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Sending…" : "Submit Request"}
          </Button>
        </div>
      </form>
      )}
    </Dialog>
  );
}
