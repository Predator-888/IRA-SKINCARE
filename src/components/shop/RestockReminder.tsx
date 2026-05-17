"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Bell } from "lucide-react";

export function RestockReminder() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-ira-sage/10 border border-ira-sage/20 p-4 rounded-md flex items-center gap-3 text-ira-deep">
        <Bell size={20} className="text-ira-sage" />
        <span className="text-sm font-sans">You&apos;re on the list! We&apos;ll notify you when it&apos;s back.</span>
      </div>
    );
  }

  return (
    <div className="bg-ira-beige/30 p-5 rounded-md border border-ira-deep/5">
      <h4 className="font-display text-lg text-ira-deep mb-2 flex items-center gap-2">
        <Bell size={18} /> Out of Stock
      </h4>
      <p className="text-sm font-sans text-ira-deep/70 mb-4">
        Don&apos;t miss out. Enter your email to be notified the moment this item is restocked.
      </p>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          required
          placeholder="Enter your email"
          className="flex-1 bg-white border border-ira-deep/10 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-ira-deep"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button type="submit" variant="primary" className="text-xs px-4">Notify Me</Button>
      </form>
    </div>
  );
}
