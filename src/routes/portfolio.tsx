import { createFileRoute } from "@tanstack/react-router";
import { RudraApp } from "@/components/RudraApp.jsx";
import { createPageMeta } from "@/lib/page-meta.js";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: createPageMeta(
      "Portfolio | Rudra Arts And Handicrafts",
      "Explore handcrafted Chhatrapati Shivaji Maharaj statues, historical replicas, Maratha weaponry, mural frames, and heritage sculptures from Kolhapur.",
    ),
  }),
  component: RudraApp,
});
