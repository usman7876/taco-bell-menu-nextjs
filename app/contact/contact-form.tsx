"use client";

import { useState } from "react";

type FormErrors = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
};

const SUBJECTS = [
  "Price correction",
  "Nutrition or allergen correction",
  "Missing or discontinued item",
  "Broken link",
  "Suggestion",
  "Other",
];

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!SUBJECTS.includes(subject)) {
      next.subject = "Please choose a subject.";
    }
    if (message.trim().length < 10) {
      next.message = "Please write at least 10 characters so we can understand the issue.";
    }
    return next;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    // Demo/informational site: nothing is posted anywhere. We only show the
    // notice below; the form data stays in the browser and is discarded.
    setSubmitted(true);
  }

  function handleReset() {
    setName("");
    setEmail("");
    setSubject(SUBJECTS[0]);
    setMessage("");
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="mt-6 rounded-lg border border-amber-300 bg-amber-50 p-5 text-neutral-800"
      >
        <p className="font-bold text-neutral-900">Thanks — but please note: your message was not sent.</p>
        <p className="mt-2 leading-relaxed">
          This is a demonstration / informational website. The form does not send your message anywhere, and no one
          here receives it. Nothing you typed has been stored or emailed.
        </p>
        <p className="mt-2 leading-relaxed">
          This is also not a way to place an order — we are not Taco Bell and cannot take, change or track orders.
          For anything about a real order, please contact your local Taco Bell restaurant directly.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-4 inline-flex min-h-11 items-center rounded-md bg-[#5E2B97] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4c2280]"
        >
          Write another message
        </button>
      </div>
    );
  }

  const inputClass =
    "mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-neutral-900 focus:border-[#5E2B97] focus:outline-none focus:ring-2 focus:ring-[#5E2B97]/30";

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
      <div>
        <label htmlFor="contact-name" className="text-sm font-semibold text-neutral-900">
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={inputClass}
          autoComplete="name"
        />
        {errors.name && <p className="mt-1 text-sm text-red-700">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="contact-email" className="text-sm font-semibold text-neutral-900">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={inputClass}
          autoComplete="email"
        />
        {errors.email && <p className="mt-1 text-sm text-red-700">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="contact-subject" className="text-sm font-semibold text-neutral-900">
          Subject
        </label>
        <select
          id="contact-subject"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          className={inputClass}
        >
          {SUBJECTS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.subject && <p className="mt-1 text-sm text-red-700">{errors.subject}</p>}
      </div>

      <div>
        <label htmlFor="contact-message" className="text-sm font-semibold text-neutral-900">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={6}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={inputClass}
          placeholder="Tell us what is wrong or what you would like to suggest…"
        />
        {errors.message && <p className="mt-1 text-sm text-red-700">{errors.message}</p>}
      </div>

      <p className="text-sm leading-relaxed text-neutral-600">
        This form is a demonstration on an informational site. Submitting it does not send your message anywhere and
        does not place an order.
      </p>

      <button
        type="submit"
        className="inline-flex min-h-11 items-center rounded-md bg-[#5E2B97] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4c2280]"
      >
        Submit message
      </button>
    </form>
  );
}
