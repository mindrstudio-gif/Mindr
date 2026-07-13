"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  Clapperboard,
  Coins,
  Download,
  Image as ImageIcon,
  LifeBuoy,
  Palette,
  Receipt,
  Search,
  Store,
  User,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { helpFaqs, helpTopics, howVideosArticle } from "@/lib/config/help";
import FaqAccordion from "@/components/ui/FaqAccordion";
import EmptyState from "@/components/ui/EmptyState";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import MindRMascot from "@/components/mascot/MindRMascot";

const iconMap: Record<string, LucideIcon> = {
  clapperboard: Clapperboard,
  palette: Palette,
  image: ImageIcon,
  coins: Coins,
  download: Download,
  wrench: Wrench,
  store: Store,
  user: User,
  receipt: Receipt,
  lifebuoy: LifeBuoy,
};

export default function HelpContent() {
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return helpTopics;
    return helpTopics.filter(
      (t) => t.title.toLowerCase().includes(q) || t.summary.toLowerCase().includes(q)
    );
  }, [query]);

  const openForm = () => {
    setSubmitted(false);
    setFormOpen(true);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mt-10">
      {/* Search */}
      <div className="mx-auto max-w-2xl">
        <label htmlFor="help-search" className="mb-2 block text-lg font-semibold text-snow">
          Search help topics
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-fog"
            aria-hidden="true"
          />
          <input
            id="help-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “credits” or “photo”"
            className="min-h-[56px] w-full rounded-2xl border border-seam bg-surface pl-12 pr-4 text-lg text-snow placeholder:text-fog/70 focus:border-pulse/60"
          />
        </div>
        <p aria-live="polite" className="mt-2 text-sm text-fog">
          {filteredTopics.length} topic{filteredTopics.length === 1 ? "" : "s"} found
        </p>
      </div>

      {/* Topic cards */}
      {filteredTopics.length === 0 ? (
        <div className="mx-auto mt-10 max-w-2xl">
          <EmptyState
            title="No topics match that search."
            description="Try a shorter word, or send us your question directly — a real answer beats a perfect search."
            message="I couldn't find that one."
            action={<Button onClick={openForm}>Ask Us Instead</Button>}
          />
        </div>
      ) : (
        <ul className="mt-10 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTopics.map((topic) => {
            const Icon = iconMap[topic.icon] ?? LifeBuoy;
            return (
              <li key={topic.id}>
                <button
                  type="button"
                  onClick={topic.id === "contact" ? openForm : undefined}
                  className="flex min-h-[140px] w-full flex-col items-start gap-2 rounded-2xl border border-seam bg-surface p-5 text-left transition-all hover:-translate-y-0.5 hover:border-pulse/40 motion-reduce:hover:translate-y-0"
                >
                  <Icon className="h-6 w-6 text-pulse" aria-hidden="true" />
                  <span className="font-display text-lg font-bold text-snow">{topic.title}</span>
                  <span className="text-sm leading-relaxed text-fog">{topic.summary}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {/* Featured article */}
      <article
        aria-labelledby="how-videos-heading"
        className="mx-auto mt-16 max-w-3xl rounded-2xl border border-seam bg-charcoal p-7 sm:p-9"
      >
        <div className="mb-4 flex items-center gap-4">
          <MindRMascot state="listening" size={64} />
          <h2 id="how-videos-heading" className="font-display text-2xl font-bold text-snow">
            {howVideosArticle.title}
          </h2>
        </div>
        <div className="space-y-4">
          {howVideosArticle.body.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-snow/85">
              {paragraph}
            </p>
          ))}
        </div>
      </article>

      {/* FAQ */}
      <section aria-labelledby="help-faq-heading" className="mx-auto mt-16 max-w-3xl">
        <h2 id="help-faq-heading" className="text-center font-display text-3xl font-bold text-snow">
          Frequently Asked Questions
        </h2>
        <div className="mt-8">
          <FaqAccordion items={helpFaqs} />
        </div>
      </section>

      {/* Persistent help button */}
      <div className="fixed bottom-5 right-5 z-40">
        <Button onClick={openForm} className="shadow-lift">
          <LifeBuoy className="h-5 w-5" aria-hidden="true" />
          Need More Help?
        </Button>
      </div>

      {/* Support form modal (demonstration only) */}
      <Modal open={formOpen} onClose={() => setFormOpen(false)} title="Contact Support">
        {submitted ? (
          <div className="flex flex-col items-center gap-4 text-center">
            <MindRMascot state="success" size={88} message="Message received — thank you." />
            <p className="leading-relaxed text-fog">
              This is a demonstration form, so no message was actually sent yet. Live
              support arrives when accounts are connected in the next build phase.
            </p>
            <Button onClick={() => setFormOpen(false)}>Close</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-fog">
              Tell us what you need. In this demonstration, submissions are not yet sent
              to a live support team.
            </p>
            <div>
              <label htmlFor="support-name" className="mb-1.5 block font-semibold text-snow">
                Your name
              </label>
              <input
                id="support-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                className="min-h-[52px] w-full rounded-xl border border-seam bg-surface px-4 text-snow"
              />
            </div>
            <div>
              <label htmlFor="support-email" className="mb-1.5 block font-semibold text-snow">
                Email address
              </label>
              <input
                id="support-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="min-h-[52px] w-full rounded-xl border border-seam bg-surface px-4 text-snow"
              />
            </div>
            <div>
              <label htmlFor="support-message" className="mb-1.5 block font-semibold text-snow">
                How can we help?
              </label>
              <textarea
                id="support-message"
                name="message"
                required
                rows={4}
                className="w-full rounded-xl border border-seam bg-surface p-4 text-snow"
              />
            </div>
            <Button type="submit" className="w-full">
              Send Message
            </Button>
          </form>
        )}
      </Modal>
    </div>
  );
}
