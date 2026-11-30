import { createFileRoute } from "@tanstack/react-router";
import { RudraApp } from "@/components/RudraApp.jsx";
import { createPageMeta } from "@/lib/page-meta.js";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: createPageMeta(
      "Testimonials | Rudra Arts And Handicrafts",
      "Reflections from collectors, families, architects, and cultural institutions across India on Rudra Arts heritage creations.",
    ),
  }),
  component: RudraApp,
});
