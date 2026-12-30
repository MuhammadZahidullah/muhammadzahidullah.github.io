"use client";

import { type FormEvent, useState } from "react";
import { Icon } from "./icon";

const subjects = ["Job opportunity", "Freelance project", "Question", "Something else"];

/** Writes the email for the visitor and opens it in their own email app. Nothing is stored. */
export function ContactForm({ email }: { email: string }) {
  const [opened, setOpened] = useState(false);

  function openEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "").trim();
    const subject = `${value("subject")}, from ${value("name")}`;
    const body = `${value("message")}\n\n${value("name")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={openEmail} className="grid gap-5">
      <div>
        <label htmlFor="name" className="mb-1.5 block font-semibold">
          Your name
        </label>
        <input id="name" name="name" required autoComplete="name" maxLength={80} className="field" />
      </div>
      <div>
        <label htmlFor="subject" className="mb-1.5 block font-semibold">
          Subject
        </label>
        <select id="subject" name="subject" className="field">
          {subjects.map((subject) => (
            <option key={subject}>{subject}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block font-semibold">
          Your message
        </label>
        <textarea id="message" name="message" required rows={6} maxLength={1500} className="field" />
      </div>
      <div>
        <button
          type="submit"
          className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-linear-to-b from-violet to-violet-deep px-7 font-semibold hover:from-violet-deep"
        >
          <Icon name="send" /> Write Email
        </button>
        <p role="status" className="mt-3 text-base text-soft">
          {opened
            ? `Your email app should now be open with the message ready to send. If it isn't, write to ${email}.`
            : "This opens your own email app with the message filled in, so you can check it and send."}
        </p>
      </div>
    </form>
  );
}
