"use client";

import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  async function submitForm(formData: FormData) {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      formRef.current?.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <Section id="contact">
      <h2 className="text-2xl font-semibold tracking-tight">Contact</h2>
      <p className="mt-2 text-foreground/70">Have a project in mind? Let’s talk.</p>

      <form
        ref={formRef}
        onSubmit={async (e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          await submitForm(fd);
        }}
        className="mt-6 grid grid-cols-1 gap-4 max-w-xl"
      >
        <div>
          <label htmlFor="name" className="text-sm text-foreground/70">Name</label>
          <input
            id="name"
            name="name"
            required
            className="mt-1 w-full rounded-md border border-foreground/15 bg-transparent px-3 py-2 outline-none ring-offset-background focus:ring-2 focus:ring-foreground/20"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm text-foreground/70">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-md border border-foreground/15 bg-transparent px-3 py-2 outline-none ring-offset-background focus:ring-2 focus:ring-foreground/20"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="message" className="text-sm text-foreground/70">Message</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="mt-1 w-full rounded-md border border-foreground/15 bg-transparent px-3 py-2 outline-none ring-offset-background focus:ring-2 focus:ring-foreground/20"
            placeholder="Tell me a bit about your project..."
          />
        </div>
        <div className="flex items-center gap-3">
          <Button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Sending..." : "Send message"}
          </Button>
          {status === "success" && (
            <span className="text-sm text-green-600">Sent! I’ll get back soon.</span>
          )}
          {status === "error" && (
            <span className="text-sm text-red-600">Something went wrong. Try again.</span>
          )}
        </div>
      </form>
    </Section>
  );
}
